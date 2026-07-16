import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../src/hooks/useTheme';
import { Header } from '../../../src/components/ui/Header';
import { Typography } from '../../../src/components/ui/Typography';
import { Button } from '../../../src/components/ui/Button';
import { Card } from '../../../src/components/ui/Card';

const VALORES = [10, 20, 30, 50];

export default function RecargaScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const [valorSelecionado, setValorSelecionado] = useState(20);
  const [concluida, setConcluida] = useState(false);

  if (concluida) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Header title="Recarga" border={false} />
        <View style={styles.sucessoContainer}>
          <View style={styles.sucessoIcone}>
            <Ionicons name="checkmark-circle" size={72} color={theme.colors.success} />
          </View>
          <Typography variant="h2" weight="bold" align="center">
            Recarga concluída!
          </Typography>
          <Typography variant="body" color="textSecondary" align="center" style={styles.sucessoTexto}>
            R$ {valorSelecionado},00 foram adicionados ao seu cartão PontualBus.
          </Typography>
          <Button
            title="Voltar para Assistência"
            onPress={() => router.replace('/(tabs)/assistencia')}
            style={styles.sucessoBotao}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header showBack title="Recarga" border={false} />

      <View style={styles.container}>
        <Typography variant="body" color="textSecondary" style={styles.descricao}>
          Escolha o valor que deseja adicionar ao seu cartão de transporte.
        </Typography>

        <View style={styles.grid}>
          {VALORES.map((valor) => (
            <TouchableOpacity
              key={valor}
              activeOpacity={0.8}
              style={[styles.valorCard, valorSelecionado === valor && styles.valorCardAtivo]}
              onPress={() => setValorSelecionado(valor)}
            >
              <Typography
                variant="h3"
                weight="bold"
                style={{ color: valorSelecionado === valor ? theme.colors.surface : theme.colors.text }}
              >
                R$ {valor}
              </Typography>
            </TouchableOpacity>
          ))}
        </View>

        <Card style={styles.resumoCard} shadow="none">
          <Typography variant="caption" color="textSecondary">VALOR A RECARREGAR</Typography>
          <Typography variant="h1" weight="bold">R$ {valorSelecionado},00</Typography>
        </Card>

        <Button
          title="Confirmar Recarga"
          onPress={() => setConcluida(true)}
          size="lg"
          style={styles.confirmarBotao}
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
      paddingHorizontal: theme.spacing.md,
      paddingTop: theme.spacing.sm,
    },
    descricao: {
      marginBottom: theme.spacing.lg,
    },
    grid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: theme.spacing.sm,
      marginBottom: theme.spacing.lg,
    },
    valorCard: {
      flexBasis: '47%',
      flexGrow: 1,
      alignItems: 'center',
      paddingVertical: theme.spacing.lg,
      borderRadius: theme.borderRadius.lg,
      borderWidth: 1.5,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.surface,
    },
    valorCardAtivo: {
      backgroundColor: theme.colors.primary,
      borderColor: theme.colors.primary,
    },
    resumoCard: {
      alignItems: 'center',
      backgroundColor: theme.colors.primaryLight,
      marginBottom: theme.spacing.lg,
    },
    confirmarBotao: {
      marginBottom: theme.spacing.xl,
    },
    sucessoContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: theme.spacing.xl,
    },
    sucessoIcone: {
      marginBottom: theme.spacing.lg,
    },
    sucessoTexto: {
      marginTop: theme.spacing.sm,
      marginBottom: theme.spacing.xl,
    },
    sucessoBotao: {
      width: '100%',
    },
  });
}
