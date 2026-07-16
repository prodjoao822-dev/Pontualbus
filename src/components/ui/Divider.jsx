import React from 'react';
import { View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

export function Divider({ style }) {
  const { theme } = useTheme();
  return (
    <View
      style={[{ height: 1, width: '100%', backgroundColor: theme.colors.divider }, style]}
    />
  );
}
