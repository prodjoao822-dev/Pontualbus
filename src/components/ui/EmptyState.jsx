import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from './Typography';
import { Button } from './Button';
import { useTheme } from '../../hooks/useTheme';

export function EmptyState({
  icon = 'folder-open-outline',
  title = 'Nenhum item encontrado',
  description = 'Não há nada para mostrar aqui no momento.',
  actionTitle,
  onAction,
  style,
}) {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, { padding: theme.spacing.xl }, style]}>
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: theme.colors.primaryLight, marginBottom: theme.spacing.lg },
        ]}
      >
        <Ionicons name={icon} size={48} color={theme.colors.textSecondary} />
      </View>
      <Typography variant="h3" weight="bold" align="center" style={{ marginBottom: theme.spacing.sm }}>
        {title}
      </Typography>
      <Typography
        variant="body"
        color="textSecondary"
        align="center"
        style={{ marginBottom: theme.spacing.lg, maxWidth: 280 }}
      >
        {description}
      </Typography>
      {actionTitle && onAction && (
        <Button title={actionTitle} onPress={onAction} variant="outline" style={styles.button} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    minWidth: 160,
  },
});
