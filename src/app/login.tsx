// app/login.tsx
import { router } from 'expo-router';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Footer } from '../components/Footer';
import { Hero } from '../components/Hero';
import { Navbar } from '../components/Navbar';
import { COLORS } from '../constants/theme';
import { getFirebaseAuth, isFirebaseConfigured } from '../services/firebase';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError('');
    setStatus('');

    if (!email.trim() || !password) {
      setError('Please enter both your email and password.');
      return;
    }

    const auth = getFirebaseAuth();
    if (!auth) {
      setError(
        'Firebase is not configured yet. Add EXPO_PUBLIC_FIREBASE_* env variables to enable sign-in.'
      );
      return;
    }

    try {
      setLoading(true);
      const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
      setStatus(`Signed in as ${cred.user.email ?? 'member'}.`);
      router.push('/shop');
    } catch (err: any) {
      setError(err?.message ?? 'Could not sign in. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Navbar cartCount={0} onSearchPress={() => router.push('/shop')} />

        <Hero
          eyebrow="Member access"
          title="Welcome back."
          description="Sign in to access your saved pieces and synced shopping bag."
        />

        <View style={styles.section}>
          <View style={styles.card}>
            <Text style={styles.eyebrow}>SIGN IN</Text>
            <Text style={styles.heading}>Account login</Text>

            {!isFirebaseConfigured ? (
              <View style={styles.noticeBox}>
                <Text style={styles.noticeText}>
                  UI ready — add your Firebase project env keys to test real login.
                </Text>
              </View>
            ) : null}

            <View style={styles.field}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="you@example.com"
                placeholderTextColor={COLORS.muted}
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Password</Text>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Enter your password"
                placeholderTextColor={COLORS.muted}
                secureTextEntry
                style={styles.input}
              />
            </View>

            {error ? <Text style={styles.errorText}>{error}</Text> : null}
            {status ? <Text style={styles.successText}>{status}</Text> : null}

            <TouchableOpacity
              style={[styles.primaryBtn, loading && styles.btnDisabled]}
              onPress={handleLogin}
              disabled={loading}
              activeOpacity={0.85}
            >
              <Text style={styles.primaryBtnText}>
                {loading ? 'Signing in...' : 'Sign in'}
              </Text>
            </TouchableOpacity>

            <View style={styles.footerRow}>
              <Text style={styles.footerHint}>New to LivingRooms?</Text>
              <TouchableOpacity onPress={() => router.push('/register' as never)}>
                <Text style={styles.linkText}>Create an account</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <Footer />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.bg },
  container: { flex: 1, backgroundColor: COLORS.bg },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 52,
    alignItems: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 460,
    backgroundColor: COLORS.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 28,
    gap: 16,
  },
  eyebrow: {
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 1.5,
    color: COLORS.accent,
  },
  heading: {
    fontSize: 28,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: -8,
  },
  noticeBox: {
    backgroundColor: COLORS.secondary,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 12,
  },
  noticeText: {
    fontSize: 12.5,
    color: COLORS.muted,
    lineHeight: 18,
  },
  field: {
    gap: 6,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.text,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 12,
    backgroundColor: COLORS.bg,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: COLORS.text,
  },
  errorText: {
    color: COLORS.accent,
    fontSize: 12.5,
    fontWeight: '700',
  },
  successText: {
    color: COLORS.primary,
    fontSize: 12.5,
    fontWeight: '700',
  },
  primaryBtn: {
    marginTop: 4,
    backgroundColor: COLORS.primary,
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: 'center',
  },
  btnDisabled: {
    opacity: 0.65,
  },
  primaryBtnText: {
    color: COLORS.white,
    fontSize: 13.5,
    fontWeight: '800',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginTop: 6,
  },
  footerHint: {
    fontSize: 13,
    color: COLORS.muted,
  },
  linkText: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.primary,
    textDecorationLine: 'underline',
  },
});