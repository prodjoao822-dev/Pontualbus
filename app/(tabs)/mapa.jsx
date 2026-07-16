import React, { useState, useEffect } from 'react';
import { View, ScrollView, TouchableOpacity, StyleSheet, ActivityIndicator, SafeAreaView } from 'react-native';
import MapView, { Marker, Polyline, PROVIDER_DEFAULT } from 'react-native-maps';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../src/hooks/useTheme';
import { Typography } from '../../src/components/ui/Typography';
import { Card } from '../../src/components/ui/Card';
import { FloatingActionButton } from '../../src/components/ui/FloatingActionButton';
import { buscarEndereco, buscarRota, TERMINAIS } from '../../src/services/mapaService';

const MAPA_H = 340;

export default function MapaScreen() {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const [localizacao, setLocalizacao] = useState(null);
  const [enderecoAtual, setEnderecoAtual] = useState('Carregando...');
  const [terminalSelecionado, setTerminalSelecionado] = useState('LARANJEIRAS');
  const [carregando, setCarregando] = useState(true);
  const [erroPermissao, setErroPermissao] = useState(false);
  const [rota, setRota] = useState(null);
  const [carregandoRota, setCarregandoRota] = useState(false);

  const obterLocalizacao = async () => {
    setCarregando(true);
    setErroPermissao(false);

    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      setErroPermissao(true);
      setCarregando(false);
      return;
    }
    try {
      const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      const coords = { longitude: pos.coords.longitude, latitude: pos.coords.latitude };
      setLocalizacao(coords);

      const endereco = await buscarEndereco(coords.longitude, coords.latitude);
      setEnderecoAtual(endereco);
    } catch {
      setEnderecoAtual('Localização obtida');
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    obterLocalizacao();
  }, []);

  const terminal = TERMINAIS[terminalSelecionado];

  useEffect(() => {
    if (!localizacao) return;
    let cancelado = false;
    setCarregandoRota(true);
    setRota(null);

    buscarRota(localizacao, terminal)
      .then((resultado) => { if (!cancelado) setRota(resultado); })
      .catch(() => { if (!cancelado) setRota(null); })
      .finally(() => { if (!cancelado) setCarregandoRota(false); });

    return () => { cancelado = true; };
  }, [localizacao, terminalSelecionado]);

  const regiaoInicial = {
    latitude: terminal.latitude,
    longitude: terminal.longitude,
    latitudeDelta: 0.15,
    longitudeDelta: 0.15,
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Typography variant="h2" weight="bold">Mapa</Typography>
        </View>

        <ScrollView style={styles.scroll} contentContainerStyle={styles.conteudo}>

          <Card style={styles.localCard}>
            <View style={styles.localHeader}>
              <Ionicons name="location" size={16} color={theme.colors.primary} />
              <Typography variant="caption" weight="bold" color="primary" style={styles.localLabel}>
                Sua localização
              </Typography>
            </View>

            {carregando ? (
              <ActivityIndicator color={theme.colors.primary} size="small" style={styles.loader} />
            ) : erroPermissao ? (
              <Typography variant="body" color="error">Permissão de localização negada.</Typography>
            ) : (
              <Typography variant="body" numberOfLines={2}>{enderecoAtual}</Typography>
            )}
          </Card>

          <View style={styles.mapWrapper}>
            <View style={styles.mapaContainer}>
              <MapView
                provider={PROVIDER_DEFAULT}
                style={styles.mapa}
                initialRegion={regiaoInicial}
                showsUserLocation={!erroPermissao}
                showsMyLocationButton={false}
              >
                {Object.entries(TERMINAIS).map(([chave, t]) => (
                  <Marker
                    key={chave}
                    coordinate={{ latitude: t.latitude, longitude: t.longitude }}
                    title={t.nome}
                    pinColor={chave === terminalSelecionado ? theme.colors.primary : undefined}
                    onPress={() => setTerminalSelecionado(chave)}
                  />
                ))}

                {rota && (
                  <Polyline
                    coordinates={rota.coordenadas}
                    strokeColor={theme.colors.primary}
                    strokeWidth={4}
                  />
                )}
              </MapView>
            </View>
            <FloatingActionButton
              icon="locate"
              onPress={obterLocalizacao}
              style={styles.fab}
            />
          </View>

          {carregandoRota && (
            <ActivityIndicator color={theme.colors.primary} style={styles.rotaLoading} />
          )}
          {rota && !carregandoRota && (
            <Card style={styles.rotaCard} shadow="none">
              <Ionicons name="bus-outline" size={20} color={theme.colors.primaryDark} />
              <Typography variant="body" weight="semibold" style={{ color: theme.colors.primaryDark }}>
                {rota.distanciaKm} km · ~{rota.duracaoMin} min até {terminal.nome}
              </Typography>
            </Card>
          )}

          <Typography variant="h4" weight="bold" style={styles.secaoTitulo}>
            Terminais da Grande Vitória
          </Typography>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.terminaisScroll}>
            {Object.entries(TERMINAIS).map(([chave, t]) => (
              <TouchableOpacity
                key={chave}
                activeOpacity={0.7}
                style={[styles.terminalBtn, terminalSelecionado === chave && styles.terminalBtnAtivo]}
                onPress={() => setTerminalSelecionado(chave)}
              >
                <Typography
                  variant="body"
                  weight={terminalSelecionado === chave ? 'bold' : 'medium'}
                  style={{ color: terminalSelecionado === chave ? theme.colors.surface : theme.colors.textSecondary }}
                >
                  {t.nome}
                </Typography>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

function getStyles(theme) {
  return StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    container: {
      flex: 1,
    },
    header: {
      paddingHorizontal: theme.spacing.md,
      paddingTop: theme.spacing.lg,
      paddingBottom: theme.spacing.md,
      backgroundColor: theme.colors.background,
    },
    scroll: {
      flex: 1,
    },
    conteudo: {
      paddingHorizontal: theme.spacing.md,
      paddingBottom: 40,
    },
    localCard: {
      marginBottom: theme.spacing.md,
      paddingVertical: theme.spacing.md,
    },
    localHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 4,
      gap: 4,
    },
    localLabel: {
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    loader: {
      alignSelf: 'flex-start',
      marginTop: 4,
    },
    mapWrapper: {
      position: 'relative',
      marginBottom: theme.spacing.md,
    },
    mapaContainer: {
      borderRadius: theme.borderRadius.lg,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    mapa: {
      width: '100%',
      height: MAPA_H,
    },
    fab: {
      bottom: 16,
      right: 16,
      width: 48,
      height: 48,
      borderRadius: 24,
    },
    rotaLoading: {
      marginBottom: theme.spacing.md,
    },
    rotaCard: {
      backgroundColor: theme.colors.primaryLight,
      borderColor: theme.colors.primary,
      borderWidth: 1,
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
      marginBottom: theme.spacing.md,
    },
    secaoTitulo: {
      marginTop: theme.spacing.sm,
      marginBottom: theme.spacing.md,
    },
    terminaisScroll: {
      marginBottom: theme.spacing.xl,
    },
    terminalBtn: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.borderRadius.full,
      paddingHorizontal: 16,
      paddingVertical: 10,
      marginRight: 10,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    terminalBtnAtivo: {
      backgroundColor: theme.colors.primary,
      borderColor: theme.colors.primary,
    },
  });
}
