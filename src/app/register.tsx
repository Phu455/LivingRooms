// app/register.tsx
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
import { router } from 'expo-router';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { Footer } from '../components/Footer';
import { COLORS } from '../constants/theme';
import {
  getFirebaseAuth,
  getFirebaseDb,
  isFirebaseConfigured,
} from '../services/firebase';

export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setError('');
    setStatus('');

    const normalizedPhone = phone.replace(/\s+/g, '').trim();

    if (
      !name.trim() ||
      !normalizedPhone ||
      !address.trim() ||
      !email.trim() ||
      !password
    ) {
      setError(
        'Please fill in your name, phone number, address, email, and password.'
      );
      return;
    }

    if (!/^\+?[0-9]{8,15}$/.test(normalizedPhone)) {
      setError('Please enter a valid phone number (8-15 digits).');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    const auth = getFirebaseAuth();
    const db = getFirebaseDb();
    if (!auth || !db) {
      setError(
        'Firebase is not configured yet. Add EXPO_PUBLIC_FIREBASE_* env variables to create an account.'
      );
      return;
    }

    try {
      setLoading(true);
      const trimmedName = name.trim();
      const trimmedAddress = address.trim();
      const trimmedEmail = email.trim();

      const cred = await createUserWithEmailAndPassword(
        auth,
        trimmedEmail,
        password
      );
      await updateProfile(cred.user, { displayName: trimmedName });

      await setDoc(doc(db, 'users', cred.user.uid), {
        uid: cred.user.uid,
        fullName: trimmedName,
        phone: normalizedPhone,
        email: trimmedEmail,
        address: trimmedAddress,
        createdAt: serverTimestamp(),
      });

      setStatus('Account created. Redirecting to shop...');
      router.push('/shop');
    } catch (err: any) {
      setError(err?.message ?? 'Could not create account.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Navbar cartCount={0} onSearchPress={() => router.push('/shop')} />

        <Hero
          eyebrow="Join LivingRooms"
          title="Create your account."
          description="Save pieces for later and keep your shopping bag across sessions."
        />

        <View style={styles.section}>
          <View style={styles.card}>
            <Text style={styles.eyebrow}>REGISTER</Text>
            <Text style={styles.heading}>New member</Text>

            {!isFirebaseConfigured ? (
              <View style={styles.noticeBox}>
                <Text style={styles.noticeText}>
                  UI ready — add your Firebase project env keys to enable registration.
                </Text>
              </View>
            ) : null}

            <View style={styles.field}>
              <Text style={styles.label}>Full name</Text>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Your name"
                placeholderTextColor={COLORS.muted}
                style={styles.input}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Phone number</Text>
              <TextInput
                value={phone}
                onChangeText={setPhone}
                placeholder="0901234567 or +84901234567"
                placeholderTextColor={COLORS.muted}
                keyboardType="phone-pad"
                autoComplete="tel"
                style={styles.input}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Shipping address</Text>
              <TextInput
                value={address}
                onChangeText={setAddress}
                placeholder="Street, ward/district, city"
                placeholderTextColor={COLORS.muted}
                multiline
                numberOfLines={2}
                textAlignVertical="top"
                style={[styles.input, styles.addressInput]}
              />
            </View>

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
                placeholder="At least 6 characters"
                placeholderTextColor={COLORS.muted}
                secureTextEntry
                style={styles.input}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Confirm password</Text>
              <TextInput
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                placeholder="Repeat your password"
                placeholderTextColor={COLORS.muted}
                secureTextEntry
                style={styles.input}
              />
            </View>

            {error ? <Text style={styles.errorText}>{error}</Text> : null}
            {status ? <Text style={styles.successText}>{status}</Text> : null}

            <TouchableOpacity
              style={[styles.primaryBtn, loading && styles.btnDisabled]}
              onPress={handleRegister}
              disabled={loading}
              activeOpacity={0.85}
            >
              <Text style={styles.primaryBtnText}>
                {loading ? 'Creating account...' : 'Create account'}
              </Text>
            </TouchableOpacity>

            <View style={styles.footerRow}>
              <Text style={styles.footerHint}>Already have an account?</Text>
              <TouchableOpacity onPress={() => router.push('/login' as never)}>
                <Text style={styles.linkText}>Sign in</Text>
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
  addressInput: {
    minHeight: 68,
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