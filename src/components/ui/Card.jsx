import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

export function Card({ children, style, onPress, noPadding = false, shadow = 'sm' }) {
  const { theme } = useTheme();
  const CardComponent = onPress ? TouchableOpacity : View;

  return (
    <CardComponent
      onPress={onPress}
      activeOpacity={0.8}
      style={[
        styles.card,
        { backgroundColor: theme.colors.surface, borderRadius: theme.borderRadius.lg },
        theme.shadows[shadow],
        !noPadding && { padding: theme.spacing.md },
        style,
      ]}
    >
      {children}
    </CardComponent>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden', // Ensures inner contents don't bleed out of rounded corners
  },
});
