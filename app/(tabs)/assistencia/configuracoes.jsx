import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, SafeAreaView, TouchableOpacity, Switch, Share } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../src/hooks/useTheme';
import { useHistorico } from '../../../src/hooks/useHistorico';
import { useFavoritos } from '../../../src/hooks/useFavoritos';
import { useTrajetos } from '../../../src/hooks/useTrajetos';
import { useLinhas } from '../../../src/hooks/useLinhas';
import { Header } from '../../../src/components/ui/Header';
import { Typography } from '../../../src/components/ui/Typography';
import { Card } from '../../../src/components/ui/Card';
import { Button } from '../../../src/components/ui/Button';
import { Divider } from '../../../src/components/ui/Divider';
import { Toast } from '../../../src/components/ui/Toast';

const OPCOES_ANTECEDENCIA = [5, 10, 15, 20];

export default function ConfiguracoesScreen() {
  const { theme, mode, toggleTheme } = useTheme();
  const styles = getStyles(theme);
  const { limparHistorico } = useHistorico();
  const { limparFavoritos } = useFavoritos();
  const { trajetos, adicionarTrajeto, alternarAlerta, removerTrajeto } = useTrajetos();
  const { todasAsLinhas, getLinhaById } = useLinhas();
  const [toast, setToast] = useState({ visible: false, message: '' });

  const [formAberto, setFormAberto] = useState(false);
  const [linhaSelecionada, setLinhaSelecionada] = useState(null);
  const [horarioSelecionado, setHorarioSelecionado] = useState(null);
  const [minutosAntes, setMinutosAntes] = useState(10);

  const mostrarToast = (message) => {
    setToast({ visible: true, message });
    setTimeout(() => setToast({ visible: false, message: '' }), 1800);
  };

  const abrirForm = () => {
    setFormAberto(true);
    setLinhaSelecionada(null);
    setHorarioSelecionado(null);
    setMinutosAntes(10);
  };

  const handleSelecionarLinha = (linha) => {
    setLinhaSelecionada(linha);
    setHorarioSelecionado(null);
  };

  const handleSalvarTrajeto = async () => {
    if (!linhaSelecionada || !horarioSelecionado) {
      mostrarToast('Escolha uma linha e um horário');
      return;
    }
    await adicionarTrajeto({
      linha: linhaSelecionada,
      horario: horarioSelecionado,
      diasSemana: linhaSelecionada.dias,
      minutosAntes,
    });
    setFormAberto(false);
    mostrarToast('Trajeto frequente adicionado');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header showBack title="Configurações" border={false} />

      <ScrollView contentContainerStyle={styles.content}>
        <Typography variant="caption" weight="semibold" color="textSecondary" style={styles.secaoTitulo}>
          APARÊNCIA
        </Typography>
        <Card noPadding style={styles.card}>
          <View style={styles.linha}>
            <View style={styles.linhaEsquerda}>
              <Ionicons name="moon-outline" size={20} color={theme.colors.text} />
              <Typography variant="body">Modo escuro</Typography>
            </View>
            <Switch
              value={mode === 'dark'}
              onValueChange={toggleTheme}
              trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
              thumbColor={theme.colors.surface}
            />
          </View>
        </Card>

        <View style={styles.secaoHeader}>
          <Typography variant="caption" weight="semibold" color="textSecondary" style={styles.secaoTituloInline}>
            MEUS TRAJETOS
          </Typography>
        </View>
        <Typography variant="caption" color="textSecondary" style={styles.subtexto}>
          Escolha uma linha e um horário habitual para receber um alerta antes da saída.
          O alerta é calculado pela tabela de horários — não é rastreamento em tempo real do ônibus.
        </Typography>

        {trajetos.length === 0 && !formAberto && (
          <Typography variant="body" color="textSecondary" style={styles.vazio}>
            Nenhum trajeto frequente ainda.
          </Typography>
        )}

        {trajetos.map((trajeto) => {
          const linha = getLinhaById(trajeto.linhaId);
          if (!linha) return null;
          return (
            <Card key={trajeto.id} noPadding style={styles.card}>
              <View style={styles.linha}>
                <View style={styles.linhaEsquerda}>
                  <Ionicons name="bus-outline" size={20} color={theme.colors.text} />
                  <View>
                    <Typography variant="body" weight="semibold">
                      {linha.numero} · {linha.nome}
                    </Typography>
                    <Typography variant="caption" color="textSecondary">
                      Saída {trajeto.horario} · aviso {trajeto.minutosAntes} min antes
                    </Typography>
                  </View>
                </View>
                <View style={styles.linhaAcoes}>
                  <Switch
                    value={trajeto.alertaAtivo}
                    onValueChange={() => alternarAlerta(trajeto.id, linha)}
                    trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                    thumbColor={theme.colors.surface}
                  />
                  <TouchableOpacity
                    onPress={() => removerTrajeto(trajeto.id)}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                    style={styles.removerBtn}
                  >
                    <Ionicons name="trash-outline" size={18} color={theme.colors.error} />
                  </TouchableOpacity>
                </View>
              </View>
            </Card>
          );
        })}

        {!formAberto ? (
          <Button
            title="Adicionar trajeto frequente"
            variant="outline"
            onPress={abrirForm}
            icon={<Ionicons name="add" size={18} color={theme.colors.primary} />}
            style={styles.addBtn}
          />
        ) : (
          <Card style={styles.formCard}>
            <Typography variant="caption" weight="medium" color="textSecondary" style={styles.formLabel}>
              LINHA
            </Typography>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsScroll}>
              {todasAsLinhas.map((linha) => (
                <TouchableOpacity
                  key={linha.id}
                  activeOpacity={0.7}
                  style={[styles.chip, linhaSelecionada?.id === linha.id && styles.chipAtivo]}
                  onPress={() => handleSelecionarLinha(linha)}
                >
                  <Typography
                    variant="caption"
                    weight={linhaSelecionada?.id === linha.id ? 'bold' : 'medium'}
                    style={{ color: linhaSelecionada?.id === linha.id ? theme.colors.surface : theme.colors.textSecondary }}
                  >
                    {linha.numero} · {linha.nome}
                  </Typography>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {linhaSelecionada && (
              <>
                <Typography variant="caption" weight="medium" color="textSecondary" style={styles.formLabel}>
                  HORÁRIO DE SAÍDA
                </Typography>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsScroll}>
                  {linhaSelecionada.horarios.map((horario) => (
                    <TouchableOpacity
                      key={horario}
                      activeOpacity={0.7}
                      style={[styles.chip, horarioSelecionado === horario && styles.chipAtivo]}
                      onPress={() => setHorarioSelecionado(horario)}
                    >
                      <Typography
                        variant="caption"
                        weight={horarioSelecionado === horario ? 'bold' : 'medium'}
                        style={{ color: horarioSelecionado === horario ? theme.colors.surface : theme.colors.textSecondary }}
                      >
                        {horario}
                      </Typography>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </>
            )}

            <Typography variant="caption" weight="medium" color="textSecondary" style={styles.formLabel}>
              AVISAR COM ANTECEDÊNCIA DE
            </Typography>
            <View style={styles.antecedenciaRow}>
              {OPCOES_ANTECEDENCIA.map((min) => (
                <TouchableOpacity
                  key={min}
                  activeOpacity={0.7}
                  style={[styles.chip, minutosAntes === min && styles.chipAtivo]}
                  onPress={() => setMinutosAntes(min)}
                >
                  <Typography
                    variant="caption"
                    weight={minutosAntes === min ? 'bold' : 'medium'}
                    style={{ color: minutosAntes === min ? theme.colors.surface : theme.colors.textSecondary }}
                  >
                    {min} min
                  </Typography>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.formBotoes}>
              <Button title="Cancelar" variant="ghost" onPress={() => setFormAberto(false)} style={styles.formBotao} />
              <Button title="Salvar trajeto" onPress={handleSalvarTrajeto} style={styles.formBotao} />
            </View>
          </Card>
        )}

        <Typography variant="caption" weight="semibold" color="textSecondary" style={styles.secaoTitulo}>
          DADOS LOCAIS
        </Typography>
        <Card noPadding style={styles.card}>
          <TouchableOpacity
            style={styles.linha}
            onPress={() => { limparHistorico(); mostrarToast('Histórico de buscas limpo'); }}
          >
            <View style={styles.linhaEsquerda}>
              <Ionicons name="time-outline" size={20} color={theme.colors.text} />
              <Typography variant="body">Limpar histórico de buscas</Typography>
            </View>
            <Ionicons name="chevron-forward" size={18} color={theme.colors.textSecondary} />
          </TouchableOpacity>
          <Divider />
          <TouchableOpacity
            style={styles.linha}
            onPress={() => { limparFavoritos(); mostrarToast('Favoritos removidos'); }}
          >
            <View style={styles.linhaEsquerda}>
              <Ionicons name="star-outline" size={20} color={theme.colors.text} />
              <Typography variant="body">Limpar favoritos</Typography>
            </View>
            <Ionicons name="chevron-forward" size={18} color={theme.colors.textSecondary} />
          </TouchableOpacity>
        </Card>

        <Typography variant="caption" weight="semibold" color="textSecondary" style={styles.secaoTitulo}>
          GERAL
        </Typography>
        <Card noPadding style={styles.card}>
          <TouchableOpacity
            style={styles.linha}
            onPress={async () => {
              try {
                await Share.share({
                  message: 'Baixe o PontualBus, o melhor aplicativo para acompanhar ônibus no Espírito Santo! 🚌',
                });
              } catch (error) {
                mostrarToast('Não foi possível compartilhar');
              }
            }}
          >
            <View style={styles.linhaEsquerda}>
              <Ionicons name="share-social-outline" size={20} color={theme.colors.text} />
              <Typography variant="body">Compartilhar aplicativo</Typography>
            </View>
            <Ionicons name="chevron-forward" size={18} color={theme.colors.textSecondary} />
          </TouchableOpacity>
        </Card>
      </ScrollView>

      <Toast visible={toast.visible} message={toast.message} />
    </SafeAreaView>
  );
}

function getStyles(theme) {
  return StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    content: {
      paddingHorizontal: theme.spacing.md,
      paddingTop: theme.spacing.sm,
      paddingBottom: theme.spacing.xl,
    },
    secaoTitulo: {
      marginTop: theme.spacing.lg,
      marginBottom: theme.spacing.sm,
      letterSpacing: 0.5,
    },
    secaoHeader: {
      marginTop: theme.spacing.lg,
    },
    secaoTituloInline: {
      letterSpacing: 0.5,
    },
    subtexto: {
      marginTop: theme.spacing.xs,
      marginBottom: theme.spacing.sm,
      lineHeight: 18,
    },
    vazio: {
      marginBottom: theme.spacing.sm,
    },
    card: {
      overflow: 'hidden',
      marginBottom: theme.spacing.sm,
    },
    linha: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.md,
    },
    linhaEsquerda: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
      flex: 1,
    },
    linhaAcoes: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.md,
    },
    removerBtn: {
      padding: 2,
    },
    addBtn: {
      marginBottom: theme.spacing.sm,
    },
    formCard: {
      marginBottom: theme.spacing.sm,
    },
    formLabel: {
      marginTop: theme.spacing.sm,
      marginBottom: theme.spacing.sm,
      textTransform: 'uppercase',
    },
    chipsScroll: {
      marginBottom: theme.spacing.xs,
    },
    antecedenciaRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: theme.spacing.sm,
    },
    chip: {
      borderRadius: theme.borderRadius.full,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
      marginRight: theme.spacing.sm,
      borderWidth: 1,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.background,
    },
    chipAtivo: {
      backgroundColor: theme.colors.primary,
      borderColor: theme.colors.primary,
    },
    formBotoes: {
      flexDirection: 'row',
      gap: theme.spacing.sm,
      marginTop: theme.spacing.md,
    },
    formBotao: {
      flex: 1,
    },
  });
}
