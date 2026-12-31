// components/Footer.tsx
import { Link } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../constants/theme';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleJoin = () => {
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <View style={styles.footer}>
      <View style={styles.brandRow}>
        <View style={styles.brandMark}>
          <Text style={styles.brandMarkText}>L</Text>
        </View>
        <Text style={styles.brandName}>LivingRooms</Text>
      </View>

      <Text style={styles.intro}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce non neque a nibh malesuada.
      </Text>

      <View style={styles.columns}>
        <View style={styles.col}>
          <Text style={styles.heading}>SHOP</Text>
          <Link href="/" asChild>
            <TouchableOpacity><Text style={styles.link}>All furniture</Text></TouchableOpacity>
          </Link>
          <Link href="/" asChild>
            <TouchableOpacity><Text style={styles.link}>Living room</Text></TouchableOpacity>
          </Link>
          <Link href="/" asChild>
            <TouchableOpacity><Text style={styles.link}>Dining</Text></TouchableOpacity>
          </Link>
          <Link href="/" asChild>
            <TouchableOpacity><Text style={styles.link}>Bedroom</Text></TouchableOpacity>
          </Link>
        </View>

        <View style={styles.col}>
          <Text style={styles.heading}>ABOUT</Text>
          <Link href="/" asChild>
            <TouchableOpacity><Text style={styles.link}>Our story</Text></TouchableOpacity>
          </Link>
          <Link href="/" asChild>
            <TouchableOpacity><Text style={styles.link}>Craftsmanship</Text></TouchableOpacity>
          </Link>
          <Link href="/" asChild>
            <TouchableOpacity><Text style={styles.link}>Materials</Text></TouchableOpacity>
          </Link>
          <Link href="/" asChild>
            <TouchableOpacity><Text style={styles.link}>Journal</Text></TouchableOpacity>
          </Link>
        </View>
      </View>

      <View style={styles.newsletterBox}>
        <Text style={styles.heading}>NEWSLETTER</Text>
        <Text style={styles.newsletterSub}>New pieces and home ideas, occasionally.</Text>
        <View style={styles.formRow}>
          <TextInput
            style={styles.input}
            placeholder="Email address"
            placeholderTextColor="#d7ddd3"
            value={email}
            onChangeText={(val) => {
              setEmail(val);
              if (subscribed) setSubscribed(false);
            }}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <TouchableOpacity style={styles.joinBtn} onPress={handleJoin} activeOpacity={0.85}>
            <Text style={styles.joinBtnText}>{subscribed ? 'Joined' : 'Join'}</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.bottom}>
        <Text style={styles.bottomText}>© 2045 LivingRooms. All rights reserved.</Text>
        <Text style={styles.bottomText}>Designed By HTML Codex</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    backgroundColor: COLORS.footerBg,
    paddingHorizontal: 20,
    paddingTop: 48,
    paddingBottom: 24,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  brandMark: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandMarkText: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '700',
  },
  brandName: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.white,
  },
  intro: {
    color: COLORS.footerText,
    fontSize: 13,
    lineHeight: 22,
    marginTop: 14,
    marginBottom: 28,
  },
  columns: {
    flexDirection: 'row',
    gap: 36,
    marginBottom: 28,
  },
  col: {
    flex: 1,
    gap: 8,
  },
  heading: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.5,
    color: COLORS.footerHeading,
    marginBottom: 6,
  },
  link: {
    color: COLORS.footerText,
    fontSize: 13,
    paddingVertical: 2,
  },
  newsletterBox: {
    marginBottom: 32,
  },
  newsletterSub: {
    color: COLORS.footerText,
    fontSize: 13,
    marginBottom: 12,
  },
  formRow: {
    flexDirection: 'row',
    gap: 8,
  },
  input: {
    flex: 1,
    height: 46,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    backgroundColor: 'rgba(255,255,255,0.08)',
    paddingHorizontal: 18,
    color: COLORS.white,
    fontSize: 14,
  },
  joinBtn: {
    height: 46,
    paddingHorizontal: 20,
    borderRadius: 23,
    backgroundColor: COLORS.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  joinBtnText: {
    color: COLORS.primary,
    fontWeight: '800',
    fontSize: 13,
  },
  bottom: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
    paddingTop: 18,
    gap: 6,
  },
  bottomText: {
    color: COLORS.footerBottom,
    fontSize: 12,
  },
});