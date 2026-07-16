import React, { useState, useEffect } from 'react';
import { View, ScrollView, TouchableOpacity, StyleSheet, ActivityIndicator, SafeAreaView } from 'react-native';
import MapView, { Marker, Polyline, PROVIDER_DEFAULT } from 'react-native-maps';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../src/hooks/useTheme';
import { useEncontros } from '../../../src/hooks/useEncontros';
import { useAmigos } from '../../../src/hooks/useAmigos';
import { useLinhas } from '../../../src/hooks/useLinhas';
import { buscarRota, TERMINAIS } from '../../../src/services/mapaService';
import { Header } from '../../../src/components/ui/Header';
import { Typography } from '../../../src/components/ui/Typography';
import { Card } from '../../../src/components/ui/Card';
import { Button } from '../../../src/components/ui/Button';
import { Input } from '../../../src/components/ui/Input';
import { EmptyState } from '../../../src/components/ui/EmptyState';
import { Toast } from '../../../src/components/ui/Toast';
import { AuthGate } from '../../../src/components/AuthGate';

function EncontroCard({ encontro, linha, terminal, participantes, theme, styles, onRemover }) {
  const [expandido, setExpandido] = useState(false);
  const [rota, setRota] = useState(null);
  const [carregandoRota, setCarregandoRota] = useState(false);

  useEffect(() => {
    if (!expandido || rota) return;
    let cancelado = false;
    setCarregandoRota(true);

    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        if (!cancelado) setCarregandoRota(false);
        return;
      }
      const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      const origem = { latitude: pos.coords.latitude, longitude: pos.coords.longitude };
      const resultado = await buscarRota(origem, terminal).catch(() => null);
      if (!cancelado) {
        setRota(resultado);
        setCarregandoRota(false);
      }
    })();

    return () => { cancelado = true; };
  }, [expandido]);

  return (
    <Card style={styles.encontroCard}>
      <TouchableOpacity onPress={() => setExpandido(!expandido)} style={styles.encontroHeader}>
        <View style={styles.textContainer}>
          <Typography variant="body" weight="bold">{encontro.titulo}</Typography>
          <Typography variant="caption" color="textSecondary">
            {linha ? `${linha.numero} · ${linha.nome}` : 'Linha removida'} · Encontro em {terminal.nome}
          </Typography>
          <Typography variant="caption" color="textSecondary">{encontro.dataHora}</Typography>
        </View>
        <TouchableOpacity onPress={onRemover} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Ionicons name="trash-outline" size={18} color={theme.colors.error} />
        </TouchableOpacity>
      </TouchableOpacity>

      <View style={styles.participantes}>
        {participantes.map((p) => (
          <View key={p.id} style={[styles.avatarPequeno, { backgroundColor: p.corAvatar }]}>
            <Typography variant="caption" weight="bold" style={{ color: '#fff' }}>
              {p.nome.charAt(0).toUpperCase()}
            </Typography>
          </View>
        ))}
        <Typography variant="caption" color="textSecondary" style={styles.participantesLabel}>
          {participantes.length} {participantes.length === 1 ? 'amigo' : 'amigos'} no rolê
        </Typography>
      </View>

      {expandido && (
        <View style={styles.rotaWrapper}>
          {carregandoRota ? (
            <ActivityIndicator color={theme.colors.primary} style={styles.rotaLoader} />
          ) : rota ? (
            <>
              <View style={styles.mapaContainer}>
                <MapView
                  provider={PROVIDER_DEFAULT}
                  style={styles.mapa}
                  initialRegion={{
                    latitude: terminal.latitude,
                    longitude: terminal.longitude,
                    latitudeDelta: 0.08,
                    longitudeDelta: 0.08,
                  }}
                >
                  <Marker coordinate={terminal} title={terminal.nome} />
                  <Polyline coordinates={rota.coordenadas} strokeColor={theme.colors.primary} strokeWidth={4} />
                </MapView>
              </View>
              <Typography variant="caption" color="textSecondary" style={styles.rotaInfo}>
                Trajeto do grupo: {rota.distanciaKm} km · ~{rota.duracaoMin} min até {terminal.nome}
              </Typography>
            </>
          ) : (
            <Typography variant="caption" color="textSecondary">
              Não foi possível calcular o trajeto até o ponto de encontro.
            </Typography>
          )}
        </View>
      )}
    </Card>
  );
}

export default function EncontrosScreen() {
  return (
    <AuthGate titulo="Encontros" descricao="Entre com sua conta para combinar rolês e compartilhar o trajeto com seus amigos.">
      <EncontrosConteudo />
    </AuthGate>
  );
}

function EncontrosConteudo() {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const { encontros, adicionarEncontro, removerEncontro } = useEncontros();
  const { amigos } = useAmigos();
  const { todasAsLinhas, getLinhaById } = useLinhas();
  const [toast, setToast] = useState({ visible: false, message: '' });

  const [formAberto, setFormAberto] = useState(false);
  const [titulo, setTitulo] = useState('');
  const [dataHora, setDataHora] = useState('');
  const [linhaSelecionada, setLinhaSelecionada] = useState(null);
  const [terminalSelecionado, setTerminalSelecionado] = useState(null);
  const [participantesIds, setParticipantesIds] = useState([]);

  const mostrarToast = (message) => {
    setToast({ visible: true, message });
    setTimeout(() => setToast({ visible: false, message: '' }), 1800);
  };

  const abrirForm = () => {
    setFormAberto(true);
    setTitulo('');
    setDataHora('');
    setLinhaSelecionada(null);
    setTerminalSelecionado(null);
    setParticipantesIds([]);
  };

  const alternarParticipante = (id) => {
    setParticipantesIds((atual) =>
      atual.includes(id) ? atual.filter((p) => p !== id) : [...atual, id]
    );
  };

  const handleCriarEncontro = async () => {
    if (!titulo.trim() || !linhaSelecionada || !terminalSelecionado || !dataHora.trim()) {
      mostrarToast('Preencha título, linha, ponto de encontro e data/hora');
      return;
    }
    await adicionarEncontro({
      titulo,
      linhaId: linhaSelecionada.id,
      terminalId: terminalSelecionado,
      dataHora,
      participantesIds,
    });
    setFormAberto(false);
    mostrarToast('Rolê criado');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header showBack title="Encontros" border={false} />

      <ScrollView contentContainerStyle={styles.content}>
        <Typography variant="caption" color="textSecondary" style={styles.subtexto}>
          Combine um rolê com seus amigos e compartilhe o trajeto até o ponto de encontro.
        </Typography>

        {encontros.length === 0 && !formAberto && (
          <EmptyState
            icon="calendar-outline"
            title="Nenhum rolê marcado"
            description="Crie um encontro com seus amigos e escolha juntos a linha e o ponto de partida."
          />
        )}

        {encontros.map((encontro) => (
          <EncontroCard
            key={encontro.id}
            encontro={encontro}
            linha={getLinhaById(encontro.linhaId)}
            terminal={TERMINAIS[encontro.terminalId]}
            participantes={amigos.filter((a) => encontro.participantesIds.includes(a.id))}
            theme={theme}
            styles={styles}
            onRemover={() => removerEncontro(encontro.id)}
          />
        ))}

        {!formAberto ? (
          <Button
            title="Criar rolê"
            variant="outline"
            onPress={abrirForm}
            icon={<Ionicons name="add" size={18} color={theme.colors.primary} />}
            style={styles.addBtn}
          />
        ) : (
          <Card style={styles.formCard}>
            <Input label="Título do rolê" value={titulo} onChangeText={setTitulo} placeholder="Ex.: Praia no sábado" />
            <Input label="Data e hora" value={dataHora} onChangeText={setDataHora} placeholder="Ex.: Sábado, 15h" />

            <Typography variant="caption" weight="medium" color="textSecondary" style={styles.formLabel}>
              LINHA
            </Typography>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsScroll}>
              {todasAsLinhas.map((linha) => (
                <TouchableOpacity
                  key={linha.id}
                  activeOpacity={0.7}
                  style={[styles.chip, linhaSelecionada?.id === linha.id && styles.chipAtivo]}
                  onPress={() => setLinhaSelecionada(linha)}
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

            <Typography variant="caption" weight="medium" color="textSecondary" style={styles.formLabel}>
              PONTO DE ENCONTRO
            </Typography>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsScroll}>
              {Object.entries(TERMINAIS).map(([chave, t]) => (
                <TouchableOpacity
                  key={chave}
                  activeOpacity={0.7}
                  style={[styles.chip, terminalSelecionado === chave && styles.chipAtivo]}
                  onPress={() => setTerminalSelecionado(chave)}
                >
                  <Typography
                    variant="caption"
                    weight={terminalSelecionado === chave ? 'bold' : 'medium'}
                    style={{ color: terminalSelecionado === chave ? theme.colors.surface : theme.colors.textSecondary }}
                  >
                    {t.nome}
                  </Typography>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Typography variant="caption" weight="medium" color="textSecondary" style={styles.formLabel}>
              AMIGOS NO ROLÊ
            </Typography>
            {amigos.length === 0 ? (
              <Typography variant="caption" color="textSecondary" style={styles.semAmigos}>
                Você ainda não tem amigos adicionados.
              </Typography>
            ) : (
              <View style={styles.chipsWrap}>
                {amigos.map((amigo) => (
                  <TouchableOpacity
                    key={amigo.id}
                    activeOpacity={0.7}
                    style={[styles.chip, participantesIds.includes(amigo.id) && styles.chipAtivo]}
                    onPress={() => alternarParticipante(amigo.id)}
                  >
                    <Typography
                      variant="caption"
                      weight={participantesIds.includes(amigo.id) ? 'bold' : 'medium'}
                      style={{ color: participantesIds.includes(amigo.id) ? theme.colors.surface : theme.colors.textSecondary }}
                    >
                      {amigo.nome}
                    </Typography>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            <View style={styles.formBotoes}>
              <Button title="Cancelar" variant="ghost" onPress={() => setFormAberto(false)} style={styles.formBotao} />
              <Button title="Criar rolê" onPress={handleCriarEncontro} style={styles.formBotao} />
            </View>
          </Card>
        )}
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
    subtexto: {
      marginBottom: theme.spacing.md,
      lineHeight: 18,
    },
    encontroCard: {
      marginBottom: theme.spacing.sm,
    },
    encontroHeader: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: theme.spacing.sm,
    },
    textContainer: {
      flex: 1,
      gap: 2,
    },
    participantes: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      marginTop: theme.spacing.sm,
    },
    avatarPequeno: {
      width: 24,
      height: 24,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: -6,
      borderWidth: 1.5,
      borderColor: theme.colors.surface,
    },
    participantesLabel: {
      marginLeft: theme.spacing.sm,
    },
    rotaWrapper: {
      marginTop: theme.spacing.md,
    },
    rotaLoader: {
      marginVertical: theme.spacing.md,
    },
    mapaContainer: {
      borderRadius: theme.borderRadius.md,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    mapa: {
      width: '100%',
      height: 180,
    },
    rotaInfo: {
      marginTop: theme.spacing.xs,
    },
    addBtn: {
      marginTop: theme.spacing.sm,
    },
    formCard: {
      marginTop: theme.spacing.sm,
    },
    formLabel: {
      marginTop: theme.spacing.sm,
      marginBottom: theme.spacing.sm,
      textTransform: 'uppercase',
    },
    chipsScroll: {
      marginBottom: theme.spacing.xs,
    },
    chipsWrap: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: theme.spacing.sm,
    },
    semAmigos: {
      marginBottom: theme.spacing.sm,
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
