import React from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';

export function SearchBar({
  value,
  onChangeText,
  placeholder = 'Pesquisar...',
  onClear,
  style,
}) {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.divider,
          borderRadius: theme.borderRadius.lg,
          paddingHorizontal: theme.spacing.md,
        },
        style,
      ]}
    >
      <Ionicons
        name="search"
        size={20}
        color={theme.colors.textSecondary}
        style={{ marginRight: theme.spacing.sm }}
      />
      <TextInput
        style={[styles.input, { fontSize: theme.typography.fontSizeBase, color: theme.colors.text }]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.textSecondary}
        autoCorrect={false}
      />
      {value ? (
        <TouchableOpacity onPress={onClear} style={{ padding: theme.spacing.xs }}>
          <Ionicons name="close-circle" size={20} color={theme.colors.textSecondary} />
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
  },
  input: {
    flex: 1,
    height: '100%',
  },
});
