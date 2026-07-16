import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ActivityIndicator, SafeAreaView } from 'react-native';
import MapView, { Marker, Callout, PROVIDER_DEFAULT } from 'react-native-maps';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../src/hooks/useTheme';
import { useAmigos } from '../../../src/hooks/useAmigos';
import { Header } from '../../../src/components/ui/Header';
import { Typography } from '../../../src/components/ui/Typography';
import { Card } from '../../../src/components/ui/Card';
import { AuthGate } from '../../../src/components/AuthGate';

const MAPA_H = 420;

export default function AmigosProximosScreen() {
  return (
    <AuthGate titulo="Amigos próximos" descricao="Entre com sua conta para ver seus amigos no mapa.">
      <AmigosProximosConteudo />
    </AuthGate>
  );
}

function AmigosProximosConteudo() {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const { amigos } = useAmigos();
  const [localizacao, setLocalizacao] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erroPermissao, setErroPermissao] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErroPermissao(true);
        setCarregando(false);
        return;
      }
      const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      setLocalizacao({ latitude: pos.coords.latitude, longitude: pos.coords.longitude });
      setCarregando(false);
    })();
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header showBack title="Amigos próximos" border={false} />

      <View style={styles.content}>
        <Card style={styles.avisoCard} shadow="none">
          <Ionicons name="information-circle-outline" size={18} color={theme.colors.textSecondary} />
          <Typography variant="caption" color="textSecondary" style={styles.avisoTexto}>
            Posições simuladas para demonstração — não representam localização real de outras pessoas.
          </Typography>
        </Card>

        {carregando ? (
          <ActivityIndicator color={theme.colors.primary} style={styles.loader} />
        ) : erroPermissao ? (
          <Typography variant="body" color="error" style={styles.erro}>
            Permissão de localização negada. Ative a localização para ver amigos próximos.
          </Typography>
        ) : amigos.length === 0 ? (
          <Typography variant="body" color="textSecondary" style={styles.erro}>
            Nenhum amigo adicionado ainda. Volte e adicione um amigo primeiro.
          </Typography>
        ) : (
          <View style={styles.mapaContainer}>
            <MapView
              provider={PROVIDER_DEFAULT}
              style={styles.mapa}
              showsUserLocation
              initialRegion={{
                latitude: localizacao.latitude,
                longitude: localizacao.longitude,
                latitudeDelta: 0.06,
                longitudeDelta: 0.06,
              }}
            >
              {amigos.map((amigo) => (
                <Marker
                  key={amigo.id}
                  coordinate={amigo.coordenadaSimulada}
                  pinColor={amigo.corAvatar}
                >
                  <Callout>
                    <Typography weight="bold">{amigo.nome}</Typography>
                    <Typography variant="caption" color="textSecondary">
                      ~{amigo.distanciaKm} km (simulado)
                    </Typography>
                  </Callout>
                </Marker>
              ))}
            </MapView>
          </View>
        )}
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
    content: {
      flex: 1,
      paddingHorizontal: theme.spacing.md,
      paddingTop: theme.spacing.sm,
    },
    avisoCard: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: theme.spacing.sm,
      backgroundColor: theme.colors.divider,
      marginBottom: theme.spacing.md,
    },
    avisoTexto: {
      flex: 1,
      lineHeight: 18,
    },
    loader: {
      marginTop: theme.spacing.xl,
    },
    erro: {
      marginTop: theme.spacing.xl,
      textAlign: 'center',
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
  });
}
