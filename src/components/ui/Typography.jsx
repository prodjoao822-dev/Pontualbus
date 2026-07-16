import React from 'react';
import { Text } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

export function Typography({
  variant = 'body',
  color = 'text',
  weight = 'regular',
  align = 'left',
  numberOfLines,
  style,
  children,
}) {
  const { theme } = useTheme();

  const getFontSize = () => {
    switch (variant) {
      case 'h1': return theme.typography.fontSizeXXLarge;
      case 'h2': return theme.typography.fontSizeXLarge;
      case 'h3': return theme.typography.fontSizeLarge;
      case 'h4': return theme.typography.fontSizeMedium;
      case 'body': return theme.typography.fontSizeBase;
      case 'caption': return theme.typography.fontSizeSmall;
      default: return theme.typography.fontSizeBase;
    }
  };

  const getFontWeight = () => {
    switch (weight) {
      case 'bold': return theme.typography.fontWeightBold;
      case 'semibold': return theme.typography.fontWeightSemiBold;
      case 'medium': return theme.typography.fontWeightMedium;
      case 'regular': return theme.typography.fontWeightRegular;
      default: return theme.typography.fontWeightRegular;
    }
  };

  const getColor = () => {
    return theme.colors[color] || theme.colors.text;
  };

  return (
    <Text
      numberOfLines={numberOfLines}
      style={[
        {
          fontSize: getFontSize(),
          fontWeight: getFontWeight(),
          color: getColor(),
          textAlign: align,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}
