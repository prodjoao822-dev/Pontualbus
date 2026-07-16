import React from 'react';
import { View, FlatList, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../src/hooks/useTheme';
import { SearchBar } from '../../../src/components/ui/SearchBar';
import { Typography } from '../../../src/components/ui/Typography';
import { Card } from '../../../src/components/ui/Card';
import { EmptyState } from '../../../src/components/ui/EmptyState';
import { useLinhas } from '../../../src/hooks/useLinhas';
import { useFavoritos } from '../../../src/hooks/useFavoritos';
import { useHistorico } from '../../../src/hooks/useHistorico';

export default function LinhasScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const { busca, setBusca, linhas } = useLinhas();
  const { ehFavorito, alternarFavorito } = useFavoritos();
  const { historico, adicionarBusca, limparHistorico } = useHistorico();

  const mostrarBuscasRecentes = !busca.trim() && historico.length > 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Typography variant="h2" weight="bold" style={styles.titulo}>
            Buscar Linhas
          </Typography>
          <SearchBar
            value={busca}
            onChangeText={setBusca}
            onClear={() => setBusca('')}
            placeholder="Digite o número ou destino..."
          />
        </View>

        {mostrarBuscasRecentes && (
          <View style={styles.historicoContainer}>
            <View style={styles.historicoHeader}>
              <Typography variant="caption" weight="semibold" color="textSecondary" style={styles.historicoTitulo}>
                BUSCAS RECENTES
              </Typography>
              <TouchableOpacity onPress={limparHistorico} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                <Typography variant="caption" weight="semibold" color="primary">
                  Limpar
                </Typography>
              </TouchableOpacity>
            </View>
            <View style={styles.historicoChips}>
              {historico.map((termo) => (
                <TouchableOpacity
                  key={termo}
                  style={styles.historicoChip}
                  onPress={() => setBusca(termo)}
                >
                  <Ionicons name="time-outline" size={14} color={theme.colors.textSecondary} />
                  <Typography variant="caption" style={styles.historicoChipTexto}>
                    {termo}
                  </Typography>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        <FlatList
          data={linhas}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.lista}
          ListEmptyComponent={
            <EmptyState
              icon="bus-outline"
              title="Nenhuma linha encontrada"
              description={`Não encontramos resultados para "${busca}".`}
              actionTitle="Limpar Busca"
              onAction={() => setBusca('')}
            />
          }
          renderItem={({ item }) => (
            <Card
              style={styles.card}
              onPress={() => {
                if (busca.trim()) adicionarBusca(busca);
                router.push(`/(tabs)/linhas/${item.id}`);
              }}
            >
              <View style={styles.cardNumero}>
                <Typography variant="body" weight="bold" style={styles.numero}>
                  {item.numero}
                </Typography>
              </View>

              <View style={styles.cardInfo}>
                <Typography variant="body" weight="semibold">
                  {item.nome}
                </Typography>
                <Typography variant="caption" color="textSecondary" style={styles.destino}>
                  {item.destino}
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
                <Ionicons
                  name={ehFavorito(item.id) ? 'star' : 'star-outline'}
                  size={24}
                  color={ehFavorito(item.id) ? theme.colors.warning : theme.colors.textSecondary}
                />
              </TouchableOpacity>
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
    titulo: {
      marginBottom: theme.spacing.md,
    },
    historicoContainer: {
      paddingHorizontal: theme.spacing.md,
      paddingBottom: theme.spacing.md,
    },
    historicoHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: theme.spacing.sm,
    },
    historicoTitulo: {
      letterSpacing: 0.5,
    },
    historicoChips: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: theme.spacing.sm,
    },
    historicoChip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      backgroundColor: theme.colors.divider,
      borderRadius: theme.borderRadius.full,
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: 6,
    },
    historicoChipTexto: {
      color: theme.colors.text,
    },
    lista: {
      paddingHorizontal: theme.spacing.md,
      paddingBottom: theme.spacing.xl,
      flexGrow: 1,
      gap: theme.spacing.sm,
    },
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: theme.spacing.md,
      gap: theme.spacing.md,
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
      flex: 1,
    },
    destino: {
      marginTop: 2,
    },
    estrelaBtn: {
      padding: theme.spacing.xs,
    },
  });
}
