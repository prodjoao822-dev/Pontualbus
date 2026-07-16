import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from './Typography';
import { useTheme } from '../../hooks/useTheme';

export function Toast({ visible, message, icon = 'checkmark-circle' }) {
  const { theme } = useTheme();
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: visible ? 1 : 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
  }, [visible, opacity]);

  return (
    <Animated.View
      pointerEvents="none"
      style={[styles.wrapper, { opacity, bottom: theme.spacing.xxl }]}
    >
      <Animated.View
        style={[
          styles.pill,
          {
            backgroundColor: theme.colors.text,
            borderRadius: theme.borderRadius.full,
            paddingHorizontal: theme.spacing.lg,
            paddingVertical: theme.spacing.sm,
          },
          theme.shadows.md,
        ]}
      >
        <Ionicons name={icon} size={18} color={theme.colors.background} />
        <Typography weight="semibold" style={{ color: theme.colors.background }}>
          {message}
        </Typography>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 999,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
});
