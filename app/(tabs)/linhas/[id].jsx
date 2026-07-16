import React, { useState } from 'react';
import { View, FlatList, StyleSheet, TouchableOpacity, SafeAreaView, Share } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../src/hooks/useTheme';
import { Typography } from '../../../src/components/ui/Typography';
import { Badge } from '../../../src/components/ui/Badge';
import { Header } from '../../../src/components/ui/Header';
import { Toast } from '../../../src/components/ui/Toast';
import { useLinhas } from '../../../src/hooks/useLinhas';
import { useFavoritos } from '../../../src/hooks/useFavoritos';

export default function DetalheLinhaScreen() {
  const { id } = useLocalSearchParams();
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const { getLinhaById } = useLinhas();
  const { ehFavorito, alternarFavorito } = useFavoritos();
  const [toast, setToast] = useState({ visible: false, message: '' });

  const linha = getLinhaById(id);
  const [diaSelecionado, setDiaSelecionado] = useState(linha?.dias?.[0]);

  const mostrarToast = (message) => {
    setToast({ visible: true, message });
    setTimeout(() => setToast({ visible: false, message: '' }), 1800);
  };

  if (!linha) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Header showBack title="Linha não encontrada" />
      </SafeAreaView>
    );
  }

  const agora = new Date();
  const horaAtual = `${String(agora.getHours()).padStart(2, '0')}:${String(agora.getMinutes()).padStart(2, '0')}`;
  const proximoHorario = linha.horarios.find(h => h >= horaAtual) ?? 'Encerrado';

  const isFavorito = ehFavorito(linha.id);

  const handleFavoritar = () => {
    alternarFavorito(linha.id);
    mostrarToast(isFavorito ? 'Removido dos favoritos' : 'Adicionado aos favoritos');
  };

  const handleCopiarHorario = () => {
    mostrarToast(`Horário ${proximoHorario} copiado`);
  };

  const handleCompartilhar = async () => {
    try {
      await Share.share({
        message: `Linha ${linha.numero} - ${linha.nome} (${linha.destino})\nPróxima partida: ${proximoHorario}\n\nConsultado no PontualBus 🚌`,
      });
    } catch {
      mostrarToast('Não foi possível compartilhar');
    }
  };

  const renderHeaderRight = () => (
    <View style={styles.headerActions}>
      <TouchableOpacity
        onPress={handleCompartilhar}
        style={styles.headerActionButton}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        accessibilityLabel="Compartilhar linha"
        accessibilityRole="button"
      >
        <Ionicons name="share-outline" size={24} color={theme.colors.textSecondary} />
      </TouchableOpacity>
      <TouchableOpacity
        onPress={handleFavoritar}
        style={styles.headerActionButton}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        accessibilityLabel={isFavorito ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
        accessibilityRole="button"
      >
        <Ionicons
          name={isFavorito ? 'star' : 'star-outline'}
          size={24}
          color={isFavorito ? theme.colors.warning : theme.colors.textSecondary}
        />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header showBack title="Detalhes da Linha" rightElement={renderHeaderRight()} border={false} />

      <View style={styles.container}>
        <View style={styles.cabecalho}>
          <Badge label={linha.numero} variant="primary" style={styles.badge} />
          <Typography variant="h2" weight="bold" style={styles.nome}>
            {linha.nome}
          </Typography>
          <Typography variant="body" color="textSecondary" style={styles.destino}>
            {linha.destino}
          </Typography>
        </View>

        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.proximoContainer}
          onPress={handleCopiarHorario}
        >
          <Typography variant="caption" weight="semibold" style={styles.proximoLabel}>
            PRÓXIMA PARTIDA · TOQUE PARA COPIAR
          </Typography>
          <Typography variant="h1" weight="bold" style={styles.proximoHorario}>
            {proximoHorario}
          </Typography>
        </TouchableOpacity>

        <Typography variant="h4" weight="bold" style={styles.secaoTitulo}>
          Dias de operação
        </Typography>
        <View style={styles.diasContainer}>
          {linha.dias.map(dia => (
            <TouchableOpacity
              key={dia}
              activeOpacity={0.7}
              style={[styles.diaBtn, diaSelecionado === dia && styles.diaBtnAtivo]}
              onPress={() => setDiaSelecionado(dia)}
            >
              <Typography
                variant="caption"
                weight="semibold"
                style={{ color: diaSelecionado === dia ? theme.colors.surface : theme.colors.textSecondary }}
              >
                {dia}
              </Typography>
            </TouchableOpacity>
          ))}
        </View>

        <Typography variant="h4" weight="bold" style={styles.secaoTitulo}>
          Horários ({diaSelecionado})
        </Typography>
        <FlatList
          data={linha.horarios}
          keyExtractor={item => item}
          numColumns={4}
          contentContainerStyle={styles.horariosGrid}
          renderItem={({ item }) => {
            const isProximo = item === proximoHorario;
            return (
              <TouchableOpacity
                style={[styles.horarioItem, isProximo && styles.horarioProximo]}
                onPress={() => mostrarToast(`Horário ${item} copiado`)}
              >
                <Typography
                  variant="caption"
                  weight={isProximo ? 'bold' : 'medium'}
                  style={{ color: isProximo ? theme.colors.primaryDark : theme.colors.text }}
                >
                  {item}
                </Typography>
              </TouchableOpacity>
            );
          }}
        />
      </View>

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
    container: {
      flex: 1,
      paddingHorizontal: theme.spacing.md,
    },
    headerActions: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
    },
    headerActionButton: {
      padding: theme.spacing.xs,
    },
    cabecalho: {
      marginBottom: theme.spacing.lg,
    },
    badge: {
      marginBottom: theme.spacing.sm,
    },
    nome: {
      marginBottom: 2,
    },
    destino: {
      marginBottom: theme.spacing.sm,
    },
    proximoContainer: {
      backgroundColor: theme.colors.primary,
      borderRadius: theme.borderRadius.lg,
      padding: theme.spacing.lg,
      alignItems: 'center',
      marginBottom: theme.spacing.lg,
      ...theme.shadows.md,
    },
    proximoLabel: {
      color: theme.colors.primaryLight,
    },
    proximoHorario: {
      color: theme.colors.surface,
      marginTop: theme.spacing.xs,
      fontSize: 42,
    },
    secaoTitulo: {
      marginBottom: theme.spacing.sm,
    },
    diasContainer: {
      flexDirection: 'row',
      gap: theme.spacing.sm,
      marginBottom: theme.spacing.lg,
      flexWrap: 'wrap',
    },
    diaBtn: {
      borderRadius: theme.borderRadius.full,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
      borderWidth: 1,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.surface,
    },
    diaBtnAtivo: {
      backgroundColor: theme.colors.primary,
      borderColor: theme.colors.primary,
    },
    horariosGrid: {
      gap: theme.spacing.sm,
      paddingBottom: theme.spacing.xxl,
    },
    horarioItem: {
      flex: 1,
      margin: 4,
      backgroundColor: theme.colors.surface,
      borderRadius: theme.borderRadius.md,
      paddingVertical: theme.spacing.md,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    horarioProximo: {
      backgroundColor: theme.colors.primaryLight,
      borderColor: theme.colors.primary,
    },
  });
}
