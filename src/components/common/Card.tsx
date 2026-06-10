import { View, StyleSheet, ViewProps } from 'react-native';
import { useTheme } from '@/hooks/use-theme';
import { Spacing, BorderRadius, Shadows } from '@/constants/theme';
import { ReactNode } from 'react';

interface CardProps extends Omit<ViewProps, 'style'> {
  children: ReactNode;
  style?: ViewProps['style'];
  padding?: boolean;
}

export function Card({ children, style, padding = true, ...props }: CardProps) {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.card,
          borderRadius: BorderRadius.md,
          borderColor: theme.border,
        },
        padding && styles.padding,
        Shadows.sm,
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
  },
  padding: {
    padding: Spacing.md,
  },
});
