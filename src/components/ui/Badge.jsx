import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Typography } from './Typography';
import { useTheme } from '../../hooks/useTheme';

export function Badge({ label, variant = 'primary', style }) {
  const { theme } = useTheme();

  const getBackgroundColor = () => {
    switch (variant) {
      case 'success': return theme.colors.successLight;
      case 'error': return theme.colors.errorLight;
      case 'warning': return theme.colors.warningLight;
      case 'primary':
      default: return theme.colors.primaryLight;
    }
  };

  const getTextColor = () => {
    switch (variant) {
      case 'success': return theme.colors.success;
      case 'error': return theme.colors.error;
      case 'warning': return theme.colors.warning;
      case 'primary':
      default: return theme.colors.primaryDark;
    }
  };

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: getBackgroundColor(), paddingHorizontal: theme.spacing.sm, borderRadius: theme.borderRadius.full },
        style,
      ]}
    >
      <Typography variant="caption" weight="bold" style={{ color: getTextColor() }}>
        {label}
      </Typography>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingVertical: 2,
    alignSelf: 'flex-start',
  },
});
