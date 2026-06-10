import { AppText } from '@/components/common/AppText';
import { PrimaryButton } from '@/components/common/PrimaryButton';
import { BorderRadius, Colors, Spacing } from '@/constants/theme';
import { AuthService } from '@/services/auth.service';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    TextInput,
    View
} from 'react-native';

export default function AuthScreen() {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [signupSuccess, setSignupSuccess] = useState(false);
  const theme = Colors.dark;

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);

    if (mode === 'login') {
      const result = await AuthService.signInWithPassword(email, password);
      if (!result.success) {
        setError(result.error || '');
        setLoading(false);
        return;
      }
      router.replace('/home');
    } else {
      const result = await AuthService.signUp(email, password);
      if (!result.success) {
        setError(result.error || '');
        setLoading(false);
        return;
      }
      setSignupSuccess(true);
    }
    
    setLoading(false);
  };

  if (signupSuccess) {
    return (
      <LinearGradient colors={['#0D0F14', '#1A1D26']} style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#1A1D26" />
        <View style={styles.successContainer}>
          <View style={styles.successIcon}>
            <Ionicons name="checkmark-circle-outline" size={64} color="#22C55E" />
          </View>
          <AppText variant="h3" style={styles.successTitle}>Check your email</AppText>
          <AppText variant="body" color="muted" style={styles.successText}>
            Check your email to verify your account.
          </AppText>
          <PrimaryButton onPress={() => {
            setSignupSuccess(false);
            setEmail('');
            setPassword('');
            setMode('login');
          }} style={{ marginTop: Spacing.xl }}>
            Back to Log In
          </PrimaryButton>
        </View>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={['#0D0F14', '#1A1D26']} style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1A1D26" />
      <KeyboardAvoidingView
        style={styles.keyboardAvoiding}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.content}>
            <View style={styles.header}>
              <View style={styles.logoContainer}>
                <MaterialCommunityIcons name="dumbbell" size={20} color="#3B82F6" />
              </View>
              <AppText variant="h2" style={styles.logoText}>LiftLog</AppText>
            </View>

            <View style={styles.titleSection}>
              <AppText variant="h3" style={styles.welcomeText}>
                {mode === 'login' ? 'Welcome back' : 'Create your account'}
              </AppText>
              <AppText variant="bodySm" color="muted">
                Track every rep. Build your strength.
              </AppText>
            </View>

            <View style={styles.modeToggle}>
              <Pressable
                style={[
                  styles.modeButton,
                  mode === 'login' && { backgroundColor: theme.primary }
                ]}
                onPress={() => setMode('login')}
                disabled={loading}
              >
                <AppText
                  variant="bodySm"
                  style={[
                    styles.modeButtonText,
                    mode === 'login' && { color: '#FFFFFF', fontWeight: '600' }
                  ]}
                >
                  Log In
                </AppText>
              </Pressable>
              <Pressable
                style={[
                  styles.modeButton,
                  mode === 'signup' && { backgroundColor: theme.primary }
                ]}
                onPress={() => setMode('signup')}
                disabled={loading}
              >
                <AppText
                  variant="bodySm"
                  style={[
                    styles.modeButtonText,
                    mode === 'signup' && { color: '#FFFFFF', fontWeight: '600' }
                  ]}
                >
                  Sign Up
                </AppText>
              </Pressable>
            </View>

            {error && (
              <View style={styles.errorContainer}>
                <AppText variant="caption" color="text" style={styles.errorText}>
                  {error}
                </AppText>
              </View>
            )}

            <View style={styles.formCard}>
              <View style={styles.inputGroup}>
                <AppText variant="caption" color="muted" style={styles.label}>
                  Email
                </AppText>
                <View style={styles.inputContainer}>
                  <Ionicons name="mail-outline" size={16} color="#64748B" />
                  <TextInput
                    style={styles.input}
                    placeholder="you@example.com"
                    placeholderTextColor="#64748B"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={email}
                    onChangeText={setEmail}
                    editable={!loading}
                  />
                </View>
              </View>

              <View style={styles.inputGroup}>
                <AppText variant="caption" color="muted" style={styles.label}>
                  Password
                </AppText>
                <View style={styles.inputContainer}>
                  <Ionicons name="lock-closed-outline" size={16} color="#64748B" />
                  <TextInput
                    style={styles.input}
                    placeholder="••••••••"
                    placeholderTextColor="#64748B"
                    secureTextEntry={!passwordVisible}
                    autoCapitalize="none"
                    value={password}
                    onChangeText={setPassword}
                    editable={!loading}
                  />
                  <Pressable onPress={() => setPasswordVisible(!passwordVisible)} disabled={loading}>
                    <Ionicons
                      name={passwordVisible ? 'eye-off-outline' : 'eye-outline'}
                      size={16}
                      color="#64748B"
                    />
                  </Pressable>
                </View>
              </View>

              <Pressable style={styles.forgotPassword} disabled={loading}>
                <AppText variant="caption" color="primary">
                  Forgot Password?
                </AppText>
              </Pressable>

              <PrimaryButton
                onPress={handleSubmit}
                disabled={loading}
                loading={loading}
              >
                {mode === 'login' ? 'Log In' : 'Sign Up'}
              </PrimaryButton>
            </View>

            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <AppText variant="caption" color="muted">or continue with</AppText>
              <View style={styles.dividerLine} />
            </View>

            <Pressable style={styles.googleButton} disabled={loading}>
              <View style={styles.googleIcon}>
                <MaterialCommunityIcons name="google" size={20} color="#FFFFFF" />
              </View>
              <AppText variant="bodySm" style={styles.googleButtonText}>
                Continue with Google
              </AppText>
            </Pressable>

            <View style={styles.termsContainer}>
              <AppText variant="caption" color="muted" style={styles.termsText}>
                By signing up you agree to our{' '}
                <AppText variant="caption" color="text" style={styles.termsLink}>
                  Terms
                </AppText>{' '}
                &{' '}
                <AppText variant="caption" color="text" style={styles.termsLink}>
                  Privacy Policy
                </AppText>
              </AppText>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardAvoiding: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  logoContainer: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.md,
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: -0.02,
  },
  titleSection: {
    gap: Spacing.xs,
    marginBottom: Spacing.xl,
  },
  welcomeText: {
    fontWeight: '700',
  },
  modeToggle: {
    flexDirection: 'row',
    backgroundColor: '#252836',
    borderRadius: BorderRadius.xl,
    padding: 4,
    gap: 4,
    marginBottom: Spacing.lg,
  },
  modeButton: {
    flex: 1,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modeButtonText: {
    color: '#64748B',
  },
  errorContainer: {
    backgroundColor: 'rgba(234, 67, 53, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(234, 67, 53, 0.3)',
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.lg,
  },
  errorText: {
    color: '#EA4335',
  },
  formCard: {
    backgroundColor: '#1F2230',
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: '#2A2D3A',
    padding: Spacing.lg,
    gap: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  inputGroup: {
    gap: Spacing.xs,
  },
  label: {
    marginLeft: Spacing.xs,
    fontWeight: '500',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#252836',
    borderWidth: 1,
    borderColor: '#2A2D3A',
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.md,
    height: 48,
    gap: Spacing.sm,
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '400',
  },
  forgotPassword: {
    alignSelf: 'flex-end',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#2A2D3A',
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#252836',
    borderWidth: 1,
    borderColor: '#2A2D3A',
    borderRadius: BorderRadius.lg,
    height: 48,
    gap: Spacing.sm,
    marginBottom: Spacing['2xl'],
  },
  googleIcon: {
    width: 20,
    height: 20,
  },
  googleButtonText: {
    fontWeight: '600',
  },
  termsContainer: {
    marginTop: 'auto',
  },
  termsText: {
    textAlign: 'center',
    lineHeight: 18,
  },
  termsLink: {
    color: '#CBD5E1',
  },
  successContainer: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing['2xl'],
    paddingBottom: Spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  successIcon: {
    marginBottom: Spacing.xl,
  },
  successTitle: {
    marginBottom: Spacing.sm,
    textAlign: 'center',
  },
  successText: {
    textAlign: 'center',
  },
});