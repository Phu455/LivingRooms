// components/Hero.tsx
import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../constants/theme';

interface HeroProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function Hero({ eyebrow, title, description }: HeroProps) {
  return (
    <View style={styles.pageHero}>
      <Text style={styles.eyebrow}>{eyebrow}</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pageHero: {
    backgroundColor: COLORS.secondary,
    paddingHorizontal: 20,
    paddingTop: 48,
    paddingBottom: 44,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: COLORS.accent,
    marginBottom: 10,
  },
  title: {
    fontSize: 38,
    lineHeight: 42,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    lineHeight: 24,
    color: COLORS.muted,
    maxWidth: 620,
  },
});