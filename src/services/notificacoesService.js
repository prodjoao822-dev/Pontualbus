/**
 * notificacoesService.js
 *
 * Camada de serviço para alertas locais de chegada de ônibus, usando
 * expo-notifications. Como o app não tem rastreamento GPS real da frota
 * (só a tabela de horários mock), o alerta é sempre "X minutos antes do
 * horário programado" — não é um aviso de chegada em tempo real.
 */
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CANAL_ANDROID = 'alertas_onibus';
const CHAVE_CONTADOR = '@pontualbus:contador_alertas_disparados';

const DIA_PARA_WEEKDAY = {
  Dom: 1,
  Seg: 2,
  Ter: 3,
  Qua: 4,
  Qui: 5,
  Sex: 6,
  Sáb: 7,
};

let configurado = false;

// Registrado sob demanda (não no boot do app) para não travar a abertura
// do app caso o módulo nativo de notificações não esteja disponível.
export async function configurarNotificacoes() {
  if (configurado) return;

  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(CANAL_ANDROID, {
      name: 'Alertas de ônibus',
      importance: Notifications.AndroidImportance.HIGH,
    });
  }

  configurado = true;
}

export async function solicitarPermissao() {
  const { status: statusAtual } = await Notifications.getPermissionsAsync();
  if (statusAtual === 'granted') return true;

  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}

// Converte "dia da semana + horário - minutos de antecedência" no par
// { weekday, hour, minute } esperado pelo trigger semanal, tratando
// corretamente a virada de dia (ex.: 00:10 com 20min de antecedência).
function calcularGatilho(dia, horario, minutosAntes) {
  const weekday = DIA_PARA_WEEKDAY[dia];
  const [hora, minuto] = horario.split(':').map(Number);

  // 2023-01-01 é um domingo (weekday 1) — usado só como referência de cálculo.
  const base = new Date(2023, 0, 1 + (weekday - 1), hora, minuto, 0, 0);
  base.setMinutes(base.getMinutes() - minutosAntes);

  return {
    weekday: base.getDay() + 1, // Date.getDay(): 0=Dom..6=Sáb → soma 1 para bater com o trigger (1=Dom..7=Sáb)
    hour: base.getHours(),
    minute: base.getMinutes(),
  };
}

/**
 * Agenda um alerta semanal recorrente para cada dia de operação do trajeto.
 * Retorna os IDs das notificações agendadas (para permitir cancelamento).
 */
export async function agendarAlertasTrajeto(trajeto, linha) {
  try {
    await configurarNotificacoes();

    const permitido = await solicitarPermissao();
    if (!permitido) return [];

    const ids = await Promise.all(
      trajeto.diasSemana.map(async (dia) => {
        const { weekday, hour, minute } = calcularGatilho(dia, trajeto.horario, trajeto.minutosAntes);
        return Notifications.scheduleNotificationAsync({
          content: {
            title: `Linha ${linha.numero} saindo em ${trajeto.minutosAntes} min`,
            body: `${linha.nome} tem partida programada às ${trajeto.horario}.`,
            data: { tipo: 'alerta_trajeto' },
          },
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
            weekday,
            hour,
            minute,
            channelId: CANAL_ANDROID,
          },
        });
      })
    );

    return ids;
  } catch (erro) {
    console.warn('[notificacoesService] Não foi possível agendar o alerta:', erro);
    return [];
  }
}

export async function cancelarAlertasTrajeto(notificationIds = []) {
  try {
    await Promise.all(notificationIds.map((id) => Notifications.cancelScheduledNotificationAsync(id)));
  } catch (erro) {
    console.warn('[notificacoesService] Não foi possível cancelar o alerta:', erro);
  }
}

// ─── Contador "dias sem perder o ônibus" ──────────────────────────────────────
// Funcionalidade opcional e não crítica: incrementa a cada alerta de trajeto
// efetivamente entregue. Qualquer falha aqui é apenas registrada em log e
// nunca deve impedir o agendamento/cancelamento de alertas acima.

export async function obterContadorAlertas() {
  try {
    const valor = await AsyncStorage.getItem(CHAVE_CONTADOR);
    return valor ? parseInt(valor, 10) || 0 : 0;
  } catch (erro) {
    console.warn('[notificacoesService] Não foi possível ler o contador de alertas:', erro);
    return 0;
  }
}

async function registrarAlertaDisparado() {
  try {
    const atual = await obterContadorAlertas();
    await AsyncStorage.setItem(CHAVE_CONTADOR, String(atual + 1));
  } catch (erro) {
    console.warn('[notificacoesService] Não foi possível registrar o contador de alertas:', erro);
  }
}

/**
 * Escuta notificações de alerta entregues enquanto o app está aberto
 * (foreground ou background com JS ativo) e incrementa o contador.
 * Limitação conhecida de notificações locais: alertas entregues com o
 * app totalmente fechado não são contados. Retorna a subscription para
 * o chamador poder limpar no unmount, ou null se a escuta falhar ao
 * iniciar (nesse caso o resto do app segue funcionando normalmente).
 */
export function escutarAlertasDisparados() {
  try {
    return Notifications.addNotificationReceivedListener((evento) => {
      if (evento.request?.content?.data?.tipo === 'alerta_trajeto') {
        registrarAlertaDisparado();
      }
    });
  } catch (erro) {
    console.warn('[notificacoesService] Não foi possível escutar alertas disparados:', erro);
    return null;
  }
}
