import React, { useMemo } from 'react';
import { View, SectionList, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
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
  const { favoritos, alternarFavorito, obterCategoria } = useFavoritos();
  const { getLinhaById } = useLinhas();

  const sections = useMemo(() => {
    const grouped = favoritos.reduce((acc, fav) => {
      const linha = getLinhaById(fav.id);
      if (!linha) return acc;
      
      const cat = fav.categoria || 'Geral';
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(linha);
      return acc;
    }, {});

    return Object.keys(grouped).map(key => ({
      title: key,
      data: grouped[key]
    })).sort((a, b) => a.title.localeCompare(b.title));
  }, [favoritos, getLinhaById]);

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
            Favoritos Inteligentes
          </Typography>
        </View>

        <SectionList
          sections={sections}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.lista}
          ListEmptyComponent={
            <EmptyState
              icon="star-outline"
              title="Nenhum favorito"
              description="Na aba Linhas, toque na estrela de uma linha para salvá-la."
              actionTitle="Buscar Linhas"
              onAction={() => router.push('/(tabs)/linhas')}
            />
          }
          renderSectionHeader={({ section: { title } }) => (
            <View style={styles.sectionHeader}>
              <Ionicons name={getIconForCategory(title)} size={18} color={theme.colors.primary} />
              <Typography variant="h4" weight="bold" color="primary">
                {title.toUpperCase()}
              </Typography>
            </View>
          )}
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

function getIconForCategory(cat) {
  switch (cat.toLowerCase()) {
    case 'casa': return 'home';
    case 'trabalho': return 'briefcase';
    case 'faculdade': return 'school';
    case 'igreja': return 'business';
    case 'academia': return 'barbell';
    default: return 'bookmark';
  }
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
    },
    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      paddingVertical: theme.spacing.md,
      backgroundColor: theme.colors.background,
    },
    card: {
      padding: theme.spacing.md,
      marginBottom: theme.spacing.md,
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

