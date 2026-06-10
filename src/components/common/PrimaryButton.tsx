import { TouchableOpacity, StyleSheet, ViewStyle, ActivityIndicator } from 'react-native';
import { useTheme } from '@/hooks/use-theme';
import { Spacing, BorderRadius, Typography } from '@/constants/theme';
import { ReactNode } from 'react';
import { AppText } from './AppText';

interface PrimaryButtonProps {
  children: ReactNode;
  onPress: () => void;
  style?: ViewStyle;
  disabled?: boolean;
  loading?: boolean;
}

export function PrimaryButton({ children, onPress, style, disabled = false, loading = false }: PrimaryButtonProps) {
  const theme = useTheme();

  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor: theme.primary, borderRadius: BorderRadius.md },
        disabled && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color="#FFFFFF" />
      ) : (
        <AppText variant="body" color="text" style={{ color: '#FFFFFF', fontWeight: '600' }}>
          {children}
        </AppText>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: {
    opacity: 0.5,
  },
});
