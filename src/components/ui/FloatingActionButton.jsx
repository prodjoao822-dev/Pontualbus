import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';

export function FloatingActionButton({
  icon = 'add',
  onPress,
  style,
  position = 'bottom-right',
}) {
  const { theme } = useTheme();

  const getPositionStyles = () => {
    switch (position) {
      case 'bottom-left':
        return { bottom: 24, left: 24 };
      case 'bottom-right':
      default:
        return { bottom: 24, right: 24 };
    }
  };

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={[
        styles.fab,
        { backgroundColor: theme.colors.primary },
        theme.shadows.md,
        getPositionStyles(),
        style,
      ]}
      onPress={onPress}
    >
      <Ionicons name={icon} size={28} color={theme.colors.surface} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
});
