// app/contact.tsx
import { router } from 'expo-router';
import { useState } from 'react';
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    useWindowDimensions,
    View,
} from 'react-native';
import { Footer } from '../components/Footer';
import { Hero } from '../components/Hero';
import { Navbar } from '../components/Navbar';
import { COLORS } from '../constants/theme';

const CONTACT_DETAILS = [
  { icon: '📍', label: 'Studio', value: '123 Street, NY, USA' },
  { icon: '✉️', label: 'Email', value: 'info@example.com' },
  { icon: '📞', label: 'Phone', value: '+012 3456 7890' },
  { icon: '🕒', label: 'Hours', value: 'Mon–Sat, 10am–6pm' },
];

export default function ContactScreen() {
  const { width } = useWindowDimensions();
  const isWide = width >= 860;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setSubmitted(false);
      setError('Please fill in all fields before sending.');
      return;
    }

    if (!email.includes('@')) {
      setSubmitted(false);
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Navbar cartCount={2} onSearchPress={() => router.push('/shop')} />

        <Hero
          eyebrow="Come say hello"
          title="Let's make your space feel right."
          description="Questions about a piece, delivery or your next room? Our team is happy to help."
        />

        <View style={styles.section}>
          <View style={styles.inner}>
            <View style={[styles.row, isWide && styles.rowWide]}>
              <View style={[styles.infoCol, isWide && styles.infoColWide]}>
                <Text style={styles.eyebrow}>CONTACT DETAILS</Text>
                <Text style={styles.heading}>We&apos;re here for the details.</Text>
                <Text style={styles.lead}>
                  Tell us what you&apos;re working on and we&apos;ll get back to you within
                  one business day.
                </Text>

                <View style={styles.detailsList}>
                  {CONTACT_DETAILS.map((item) => (
                    <View key={item.label} style={styles.detailItem}>
                      <View style={styles.iconBadge}>
                        <Text style={styles.iconText}>{item.icon}</Text>
                      </View>
                      <View>
                        <Text style={styles.detailLabel}>{item.label}</Text>
                        <Text style={styles.detailValue}>{item.value}</Text>
                      </View>
                    </View>
                  ))}
                </View>
              </View>

              <View style={[styles.formCol, isWide && styles.formColWide]}>
                <View style={styles.card}>
                  <View style={[styles.formRow, isWide && styles.formRowWide]}>
                    <View style={styles.fieldHalf}>
                      <Text style={styles.label}>Name</Text>
                      <TextInput
                        value={name}
                        onChangeText={setName}
                        placeholder="Your name"
                        placeholderTextColor={COLORS.muted}
                        style={styles.input}
                      />
                    </View>
                    <View style={styles.fieldHalf}>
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
                  </View>

                  <View style={styles.field}>
                    <Text style={styles.label}>Subject</Text>
                    <TextInput
                      value={subject}
                      onChangeText={setSubject}
                      placeholder="How can we help?"
                      placeholderTextColor={COLORS.muted}
                      style={styles.input}
                    />
                  </View>

                  <View style={styles.field}>
                    <Text style={styles.label}>Message</Text>
                    <TextInput
                      value={message}
                      onChangeText={setMessage}
                      placeholder="Tell us about your room or order..."
                      placeholderTextColor={COLORS.muted}
                      multiline
                      numberOfLines={5}
                      textAlignVertical="top"
                      style={[styles.input, styles.textarea]}
                    />
                  </View>

                  {error ? <Text style={styles.errorText}>{error}</Text> : null}

                  <TouchableOpacity
                    style={styles.submitBtn}
                    onPress={handleSubmit}
                    activeOpacity={0.85}
                  >
                    <Text style={styles.submitText}>Send message  →</Text>
                  </TouchableOpacity>

                  {submitted ? (
                    <View style={styles.successBox}>
                      <Text style={styles.successText}>
                        Thanks — your message is ready to be sent. We’ll be in touch shortly.
                      </Text>
                    </View>
                  ) : null}
                </View>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.mapSection}>
          <View style={styles.inner}>
            <View style={styles.mapCard}>
              <Text style={styles.eyebrow}>STUDIO LOCATION</Text>
              <Text style={styles.mapTitle}>123 Street, New York, USA</Text>
              <Text style={styles.mapDesc}>
                Interactive map embed isn&apos;t needed without a backend/web frame, so this
                card stands in for the studio map section.
              </Text>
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
    paddingVertical: 48,
    alignItems: 'center',
  },
  inner: {
    width: '100%',
    maxWidth: 1160,
  },
  row: {
    flexDirection: 'column',
    gap: 32,
  },
  rowWide: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 44,
  },
  infoCol: {
    width: '100%',
  },
  infoColWide: {
    width: '40%',
  },
  formCol: {
    width: '100%',
  },
  formColWide: {
    width: '56%',
  },
  eyebrow: {
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 1.5,
    color: COLORS.accent,
    marginBottom: 8,
  },
  heading: {
    fontSize: 32,
    lineHeight: 38,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 10,
  },
  lead: {
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.muted,
    marginBottom: 24,
  },
  detailsList: {
    gap: 16,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  iconBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.badgeBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 15,
  },
  detailLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.text,
  },
  detailValue: {
    fontSize: 13.5,
    color: COLORS.muted,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 24,
    gap: 16,
  },
  formRow: {
    flexDirection: 'column',
    gap: 14,
  },
  formRowWide: {
    flexDirection: 'row',
  },
  fieldHalf: {
    flex: 1,
    gap: 6,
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
    paddingVertical: 11,
    fontSize: 14,
    color: COLORS.text,
  },
  textarea: {
    minHeight: 130,
  },
  errorText: {
    color: COLORS.accent,
    fontSize: 12.5,
    fontWeight: '700',
  },
  submitBtn: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primary,
    borderRadius: 999,
    paddingHorizontal: 22,
    paddingVertical: 13,
  },
  submitText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '800',
  },
  successBox: {
    backgroundColor: COLORS.badgeBg,
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
  },
  successText: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '600',
  },
  mapSection: {
    paddingHorizontal: 20,
    paddingBottom: 52,
    alignItems: 'center',
  },
  mapCard: {
    backgroundColor: COLORS.secondary,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 28,
    gap: 6,
  },
  mapTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.text,
  },
  mapDesc: {
    fontSize: 13.5,
    color: COLORS.muted,
    lineHeight: 20,
  },
});