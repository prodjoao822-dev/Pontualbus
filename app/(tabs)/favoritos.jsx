import React from 'react';
import { View, FlatList, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../src/hooks/useTheme';
import { Typography } from '../../src/components/ui/Typography';
import { Card } from '../../src/components/ui/Card';
import { EmptyState } from '../../src/components/ui/EmptyState';
import { useFavoritos } from '../../src/hooks/useFavoritos';
import { useLinhas } from '../../src/hooks/useLinhas';
import { calcularProximo } from '../../src/components/VerificarHorario';
import { Badge } from '../../src/components/ui/Badge';

export default function FavoritosScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const { favoritos, alternarFavorito } = useFavoritos();
  const { todasAsLinhas } = useLinhas();

  const linhasFavoritas = todasAsLinhas.filter(l => favoritos.includes(l.id));

  const renderStatus = (numeroLinha) => {
    const { minutosParaChegar, jaPassou, proximoHorario, status } = calcularProximo(numeroLinha);

    if (jaPassou) {
      return <Badge variant="error" label={`Já passou • ${proximoHorario}`} />;
    }
    if (status === 'chegando') {
      return <Badge variant="success" label={`Chegando em ${minutosParaChegar} min!`} />;
    }
    if (minutosParaChegar !== null) {
      return <Badge variant="primary" label={`Chega em ${minutosParaChegar} min`} />;
    }
    return null;
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Typography variant="h2" weight="bold">
            Favoritos
          </Typography>
        </View>

        <FlatList
          data={linhasFavoritas}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.lista}
          ListEmptyComponent={
            <EmptyState
              icon="star-outline"
              title="Nenhum favorito"
              description="Na aba Linhas, toque na estrela de uma linha para salvá-la aqui e ter acesso rápido."
              actionTitle="Buscar Linhas"
              onAction={() => router.push('/(tabs)/linhas')}
            />
          }
          renderItem={({ item }) => (
            <Card
              style={styles.card}
              onPress={() => router.push(`/(tabs)/linhas/${item.id}`)}
            >
              <View style={styles.cardHeader}>
                <View style={styles.cardNumero}>
                  <Typography variant="body" weight="bold" style={styles.numero}>
                    {item.numero}
                  </Typography>
                </View>

                <TouchableOpacity
                  style={styles.estrelaBtn}
                  onPress={(e) => {
                    e.stopPropagation?.();
                    alternarFavorito(item.id);
                  }}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <Ionicons name="star" size={24} color={theme.colors.warning} />
                </TouchableOpacity>
              </View>

              <View style={styles.cardInfo}>
                <Typography variant="body" weight="semibold">
                  {item.nome}
                </Typography>
                <Typography variant="caption" color="textSecondary" style={styles.destino}>
                  {item.destino}
                </Typography>
              </View>

              <View style={styles.statusContainer}>
                {renderStatus(item.numero)}
              </View>
            </Card>
          )}
        />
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
    lista: {
      paddingHorizontal: theme.spacing.md,
      paddingBottom: theme.spacing.xl,
      flexGrow: 1,
      gap: theme.spacing.md,
    },
    card: {
      padding: theme.spacing.md,
    },
    cardHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: theme.spacing.sm,
    },
    cardNumero: {
      backgroundColor: theme.colors.primary,
      borderRadius: theme.borderRadius.sm,
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: theme.spacing.xs,
      minWidth: 52,
      alignItems: 'center',
    },
    numero: {
      color: theme.colors.surface,
    },
    cardInfo: {
      marginBottom: theme.spacing.md,
    },
    destino: {
      marginTop: 2,
    },
    statusContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    estrelaBtn: {
      padding: 4,
    },
  });
}
