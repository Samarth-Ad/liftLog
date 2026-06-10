import { ActivityIndicator, View, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/use-theme';
import { ReactNode } from 'react';

interface LoadingSpinnerProps {
  size?: 'small' | 'large';
  color?: string;
  fullScreen?: boolean;
  children?: ReactNode;
}

export function LoadingSpinner({ size = 'large', color, fullScreen = false, children }: LoadingSpinnerProps) {
  const theme = useTheme();
  const spinnerColor = color || theme.primary;

  if (fullScreen) {
    return (
      <View style={[styles.fullScreen, { backgroundColor: theme.background }]}>
        <ActivityIndicator size={size} color={spinnerColor} />
        {children}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ActivityIndicator size={size} color={spinnerColor} />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullScreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
