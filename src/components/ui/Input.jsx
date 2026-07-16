import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { Typography } from './Typography';
import { useTheme } from '../../hooks/useTheme';

export function Input({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  secureTextEntry,
  keyboardType = 'default',
  style,
}) {
  const { theme } = useTheme();

  return (
    <View style={[{ marginBottom: theme.spacing.md }, style]}>
      {label && (
        <Typography
          variant="caption"
          weight="medium"
          color="textSecondary"
          style={{ marginBottom: theme.spacing.xs, textTransform: 'uppercase', letterSpacing: 0.5 }}
        >
          {label}
        </Typography>
      )}
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: theme.colors.surface,
            borderColor: error ? theme.colors.error : theme.colors.border,
            borderRadius: theme.borderRadius.md,
            paddingHorizontal: theme.spacing.md,
            fontSize: theme.typography.fontSizeBase,
            color: theme.colors.text,
          },
        ]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.textSecondary}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
      />
      {error && (
        <Typography variant="caption" color="error" style={{ marginTop: theme.spacing.xs }}>
          {error}
        </Typography>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    height: 48,
  },
});
