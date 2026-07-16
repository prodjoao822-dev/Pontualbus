import React, { useState } from 'react';
import { View, ScrollView, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../src/hooks/useTheme';
import { Header } from '../../../src/components/ui/Header';
import { Typography } from '../../../src/components/ui/Typography';
import { Card } from '../../../src/components/ui/Card';
import { Divider } from '../../../src/components/ui/Divider';

const FAQ = [
  {
    pergunta: 'O PontualBus mostra horários em tempo real?',
    resposta: 'Os horários exibidos são baseados nas tabelas oficiais das linhas. Estamos trabalhando para integrar dados de GPS em tempo real em versões futuras.',
  },
  {
    pergunta: 'Como faço para favoritar uma linha?',
    resposta: 'Na aba Linhas, toque no ícone de estrela ao lado da linha desejada. Ela aparecerá na aba Favoritos para acesso rápido.',
  },
  {
    pergunta: 'A recarga do cartão é real?',
    resposta: 'Não. Esta é uma demonstração acadêmica — o fluxo de recarga é simulado e não envolve pagamentos reais.',
  },
  {
    pergunta: 'Meus dados ficam salvos onde?',
    resposta: 'Favoritos e histórico de busca ficam salvos apenas no seu aparelho, usando armazenamento local do app.',
  },
];

function FaqItem({ item }) {
  const { theme } = useTheme();
  const [aberto, setAberto] = useState(false);

  return (
    <View>
      <TouchableOpacity
        style={[styles.faqHeader, { paddingVertical: theme.spacing.md }]}
        onPress={() => setAberto(!aberto)}
      >
        <Typography variant="body" weight="semibold" style={styles.faqPergunta}>
          {item.pergunta}
        </Typography>
        <Ionicons
          name={aberto ? 'chevron-up' : 'chevron-down'}
          size={18}
          color={theme.colors.textSecondary}
        />
      </TouchableOpacity>
      {aberto && (
        <Typography variant="body" color="textSecondary" style={{ paddingBottom: theme.spacing.md }}>
          {item.resposta}
        </Typography>
      )}
    </View>
  );
}

export default function SobreScreen() {
  const { theme } = useTheme();
  const dynamicStyles = getStyles(theme);

  return (
    <SafeAreaView style={dynamicStyles.safeArea}>
      <Header showBack title="Sobre" border={false} />

      <ScrollView contentContainerStyle={dynamicStyles.content}>
        <View style={dynamicStyles.logoContainer}>
          <View style={dynamicStyles.iconCircle}>
            <Ionicons name="bus" size={40} color={theme.colors.primary} />
          </View>
          <Typography variant="h3" weight="bold">PontualBus</Typography>
          <Typography variant="caption" color="textSecondary">Versão 1.0.0</Typography>
        </View>

        <Typography variant="caption" weight="semibold" color="textSecondary" style={dynamicStyles.secaoTitulo}>
          PERGUNTAS FREQUENTES
        </Typography>
        <Card noPadding style={dynamicStyles.faqCard}>
          {FAQ.map((item, index) => (
            <View key={item.pergunta}>
              <View style={{ paddingHorizontal: theme.spacing.md }}>
                <FaqItem item={item} />
              </View>
              {index < FAQ.length - 1 && <Divider />}
            </View>
          ))}
        </Card>

        <Typography variant="caption" color="textSecondary" align="center" style={dynamicStyles.rodape}>
          Desenvolvido por João Victor, Saymon e Nilton{'\n'}CEDTEC Serra — 2025
        </Typography>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  faqPergunta: {
    flex: 1,
  },
});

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
    logoContainer: {
      alignItems: 'center',
      gap: 4,
      marginBottom: theme.spacing.lg,
    },
    iconCircle: {
      width: 80,
      height: 80,
      borderRadius: 40,
      backgroundColor: theme.colors.primaryLight,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: theme.spacing.sm,
    },
    secaoTitulo: {
      marginBottom: theme.spacing.sm,
      letterSpacing: 0.5,
    },
    faqCard: {
      overflow: 'hidden',
    },
    rodape: {
      marginTop: theme.spacing.xl,
      lineHeight: 20,
    },
  });
}
