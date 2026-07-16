import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { Typography } from './Typography';
import { useTheme } from '../../hooks/useTheme';

export function LoadingState({ message = 'Carregando...', fullScreen = true, style }) {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.container,
        { padding: theme.spacing.xl },
        fullScreen && { flex: 1, backgroundColor: theme.colors.background },
        style,
      ]}
    >
      <ActivityIndicator size="large" color={theme.colors.primary} />
      {message && (
        <Typography
          variant="body"
          color="textSecondary"
          align="center"
          style={{ marginTop: theme.spacing.md }}
        >
          {message}
        </Typography>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
