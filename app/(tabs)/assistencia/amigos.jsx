import React, { useState, useEffect } from 'react';
import { View, ScrollView, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../src/hooks/useTheme';
import { useAmigos } from '../../../src/hooks/useAmigos';
import { Header } from '../../../src/components/ui/Header';
import { Typography } from '../../../src/components/ui/Typography';
import { Card } from '../../../src/components/ui/Card';
import { Button } from '../../../src/components/ui/Button';
import { Input } from '../../../src/components/ui/Input';
import { EmptyState } from '../../../src/components/ui/EmptyState';
import { Toast } from '../../../src/components/ui/Toast';
import { Badge } from '../../../src/components/ui/Badge';
import { AuthGate } from '../../../src/components/AuthGate';
import { verificarStatusBackend } from '../../../src/services/api/statusService';

const INTERVALO_VERIFICACAO_MS = 15000;

export default function AmigosScreen() {
  return (
    <AuthGate titulo="Amigos" descricao="Entre com sua conta para adicionar amigos e ver o círculo social.">
      <AmigosConteudo />
    </AuthGate>
  );
}

function AmigosConteudo() {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const router = useRouter();
  const { amigos, adicionarAmigo, removerAmigo } = useAmigos();
  const [nome, setNome] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '' });
  const [statusBackend, setStatusBackend] = useState('verificando');

  const mostrarToast = (message) => {
    setToast({ visible: true, message });
    setTimeout(() => setToast({ visible: false, message: '' }), 1800);
  };

  useEffect(() => {
    let ativo = true;

    const checar = async () => {
      const online = await verificarStatusBackend();
      if (ativo) {
        setStatusBackend(online ? 'online' : 'offline');
      }
    };

    checar();
    const intervalo = setInterval(checar, INTERVALO_VERIFICACAO_MS);

    return () => {
      ativo = false;
      clearInterval(intervalo);
    };
  }, []);

  const handleAdicionar = async () => {
    if (!nome.trim()) {
      mostrarToast('Digite o nome do amigo');
      return;
    }

    setCarregando(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        mostrarToast('Permissão de localização negada');
        return;
      }
      const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      await adicionarAmigo(nome, { latitude: pos.coords.latitude, longitude: pos.coords.longitude });
      setNome('');
      mostrarToast('Amigo adicionado');
    } catch {
      mostrarToast('Não foi possível obter sua localização');
    } finally {
      setCarregando(false);
    }
  };

  const badgeStatusBackend = {
    verificando: { label: 'Verificando...', variant: 'warning' },
    online: { label: 'Backend online', variant: 'success' },
    offline: { label: 'Backend offline', variant: 'error' },
  }[statusBackend];

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        showBack
        title="Amigos"
        border={false}
        rightElement={<Badge label={badgeStatusBackend.label} variant={badgeStatusBackend.variant} />}
      />

      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.avisoCard} shadow="none">
          <Ionicons name="information-circle-outline" size={18} color={theme.colors.textSecondary} />
          <Typography variant="caption" color="textSecondary" style={styles.avisoTexto}>
            Protótipo local: as posições dos amigos são simuladas para demonstração e não sincronizam entre aparelhos.
          </Typography>
        </Card>

        <View style={styles.formRow}>
          <Input
            value={nome}
            onChangeText={setNome}
            placeholder="Nome do amigo"
            style={styles.input}
          />
          <Button
            title={carregando ? '...' : 'Adicionar'}
            onPress={handleAdicionar}
            disabled={carregando}
            style={styles.addBtn}
          />
        </View>

        {amigos.length === 0 ? (
          <EmptyState
            icon="people-outline"
            title="Nenhum amigo ainda"
            description="Adicione amigos para vê-los no mapa e organizar um rolê em grupo."
          />
        ) : (
          <>
            {amigos.map((amigo) => (
              <Card key={amigo.id} style={styles.card}>
                <View style={[styles.avatar, { backgroundColor: amigo.corAvatar }]}>
                  <Typography weight="bold" style={{ color: '#fff' }}>
                    {amigo.nome.charAt(0).toUpperCase()}
                  </Typography>
                </View>
                <View style={styles.textContainer}>
                  <Typography variant="body" weight="bold">{amigo.nome}</Typography>
                  <Typography variant="caption" color="textSecondary">
                    ~{amigo.distanciaKm} km de você (simulado)
                  </Typography>
                </View>
                <TouchableOpacity
                  onPress={() => removerAmigo(amigo.id)}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <Ionicons name="trash-outline" size={18} color={theme.colors.error} />
                </TouchableOpacity>
              </Card>
            ))}

            <Button
              title="Ver amigos próximos no mapa"
              variant="outline"
              onPress={() => router.push('/(tabs)/assistencia/amigos-proximos')}
              icon={<Ionicons name="map-outline" size={18} color={theme.colors.primary} />}
              style={styles.mapaBtn}
            />
          </>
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
    formRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: theme.spacing.sm,
    },
    input: {
      flex: 1,
    },
    addBtn: {
      marginTop: 0,
    },
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.md,
      marginBottom: theme.spacing.sm,
    },
    avatar: {
      width: 44,
      height: 44,
      borderRadius: 22,
      alignItems: 'center',
      justifyContent: 'center',
    },
    textContainer: {
      flex: 1,
      gap: 2,
    },
    mapaBtn: {
      marginTop: theme.spacing.sm,
    },
  });
}
