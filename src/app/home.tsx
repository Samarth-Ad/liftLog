import { AppText } from '@/components/common/AppText';
import { PrimaryButton } from '@/components/common/PrimaryButton';
import { Screen } from '@/components/common/Screen';
import { Spacing } from '@/constants/theme';
import { useAuth } from '@/providers/AuthProvider';
import { AuthService } from '@/services/auth.service';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

export default function HomeScreen() {
  const { user } = useAuth();

  const handleLogout = async () => {
    await AuthService.signOut();
    router.replace('/auth');
  };

  return (
    <Screen>
      <View style={styles.content}>
      <AppText variant="h1" style={styles.title}>
        Home Screen
      </AppText>
      {user && (
        <AppText variant="body" color="muted" style={styles.email}>
          {user.email}
        </AppText>
      )}
      <PrimaryButton onPress={handleLogout} style={styles.logoutButton}>
        Log Out
      </PrimaryButton>
    </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.lg,
  },
  title: {
    marginBottom: Spacing.sm,
  },
  email: {
    marginBottom: Spacing.lg,
  },
  logoutButton: {
    width: '100%',
  },
});
