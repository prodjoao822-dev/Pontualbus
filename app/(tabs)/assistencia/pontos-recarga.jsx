import React from 'react';
import { View, FlatList, StyleSheet, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../src/hooks/useTheme';
import { Header } from '../../../src/components/ui/Header';
import { Typography } from '../../../src/components/ui/Typography';
import { Card } from '../../../src/components/ui/Card';

const PONTOS = [
  { id: '1', nome: 'Terminal Laranjeiras', endereco: 'Av. Talma Rodrigues Ferreira, Serra', horario: '05h às 23h' },
  { id: '2', nome: 'Terminal Carapina', endereco: 'Rod. Governador José Sette, Serra', horario: '05h às 23h' },
  { id: '3', nome: 'Terminal Jardim Camburi', endereco: 'Av. Adalberto Simão Nader, Vitória', horario: '05h às 22h' },
  { id: '4', nome: 'Shopping Vitória', endereco: 'Av. Américo Buaiz, Enseada do Suá, Vitória', horario: '10h às 22h' },
  { id: '5', nome: 'Terminal Vila Velha', endereco: 'Av. Luciano das Neves, Vila Velha', horario: '05h às 23h' },
];

export default function PontosRecargaScreen() {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header showBack title="Pontos de Recarga" border={false} />

      <FlatList
        data={PONTOS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <View style={styles.iconContainer}>
              <Ionicons name="location" size={20} color={theme.colors.warning} />
            </View>
            <View style={styles.info}>
              <Typography variant="body" weight="bold">{item.nome}</Typography>
              <Typography variant="caption" color="textSecondary" style={styles.endereco}>
                {item.endereco}
              </Typography>
              <Typography variant="caption" color="primary" weight="semibold">
                Funciona: {item.horario}
              </Typography>
            </View>
          </Card>
        )}
      />
    </SafeAreaView>
  );
}

function getStyles(theme) {
  return StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    lista: {
      paddingHorizontal: theme.spacing.md,
      paddingTop: theme.spacing.sm,
      paddingBottom: theme.spacing.xl,
      gap: theme.spacing.sm,
    },
    card: {
      flexDirection: 'row',
      gap: theme.spacing.md,
    },
    iconContainer: {
      width: 40,
      height: 40,
      borderRadius: theme.borderRadius.md,
      backgroundColor: theme.colors.warningLight,
      alignItems: 'center',
      justifyContent: 'center',
    },
    info: {
      flex: 1,
      gap: 2,
    },
    endereco: {
      marginBottom: 2,
    },
  });
}
