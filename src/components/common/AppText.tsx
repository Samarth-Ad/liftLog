import { Text, StyleSheet, TextProps } from 'react-native';
import { useTheme } from '@/hooks/use-theme';
import { Typography, Fonts } from '@/constants/theme';
import { ReactNode } from 'react';

type AppTextVariant = keyof typeof Typography;

interface AppTextProps extends Omit<TextProps, 'style'> {
  children: ReactNode;
  variant?: AppTextVariant;
  color?: 'text' | 'muted' | 'primary' | 'success';
  style?: TextProps['style'];
}

export function AppText({ children, variant = 'body', color = 'text', style, ...props }: AppTextProps) {
  const theme = useTheme();
  const typography = Typography[variant];

  let textColor: string;
  switch (color) {
    case 'primary':
      textColor = theme.primary;
      break;
    case 'success':
      textColor = theme.success;
      break;
    case 'muted':
      textColor = theme.muted;
      break;
    default:
      textColor = theme.text;
  }

  return (
    <Text
      style={[
        styles.base,
        typography,
        { color: textColor, fontFamily: Fonts?.sans },
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  base: {
    fontFamily: 'system',
  },
});
