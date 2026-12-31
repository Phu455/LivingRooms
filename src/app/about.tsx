// app/about.tsx
import { router } from 'expo-router';
import {
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    useWindowDimensions,
    View,
} from 'react-native';
import { Footer } from '../components/Footer';
import { Hero } from '../components/Hero';
import { Navbar } from '../components/Navbar';
import { COLORS } from '../constants/theme';

const PRINCIPLES = [
  {
    number: '01',
    icon: '🍃',
    title: 'Material first',
    description:
      'Every piece begins with honest, durable materials chosen for warmth, grain and longevity.',
  },
  {
    number: '02',
    icon: '🤝',
    title: 'Made to last',
    description:
      'Thoughtful joinery and timeless proportions ensure furniture settles in for years to come.',
  },
  {
    number: '03',
    icon: '🏠',
    title: 'Liveable beauty',
    description:
      'Calm forms designed for real homes, daily routines and rooms meant to be lived in.',
  },
];

export default function AboutScreen() {
  const { width } = useWindowDimensions();
  const isWide = width >= 860;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Navbar cartCount={2} onSearchPress={() => router.push('/shop')} />

        <Hero
          eyebrow="The LivingRooms story"
          title="Furniture with a quieter point of view."
          description="We make useful, beautiful things for homes that are meant to be lived in."
        />

        {/* About / Story */}
        <View style={styles.section}>
          <View style={styles.inner}>
            <View style={[styles.storyRow, isWide && styles.storyRowWide]}>
              <View style={[styles.storyImageCol, isWide && styles.storyImageColWide]}>
                <Image
                  source={require('../../assets/images/story.jpg')}
                  style={styles.storyImage}
                  resizeMode="cover"
                />
              </View>

              <View style={[styles.storyCopyCol, isWide && styles.storyCopyColWide]}>
                <Text style={styles.eyebrow}>STARTED WITH A CHAIR</Text>
                <Text style={styles.heading}>Good rooms begin with good pieces.</Text>
                <Text style={styles.bodyText}>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce non neque
                  a nibh malesuada gravida ut a enim.
                </Text>
                <Text style={styles.bodyText}>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce non neque
                  a nibh malesuada gravida ut a enim. In et accumsan ante. Vestibulum
                  molestie imperdiet interdum.
                </Text>
                <Text style={styles.bodyText}>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce non neque
                  a nibh malesuada gravida ut a enim. In et accumsan ante. Vestibulum
                  molestie imperdiet interdum. In ut dolor eget lectus feugiat vehicula.
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Principles / Features */}
        <View style={[styles.section, styles.sectionSoft]}>
          <View style={styles.inner}>
            <View style={styles.centerHeading}>
              <Text style={styles.eyebrow}>WHAT GUIDES US</Text>
              <Text style={styles.heading}>Three simple principles.</Text>
            </View>

            <View style={[styles.principlesGrid, isWide && styles.principlesGridWide]}>
              {PRINCIPLES.map((item) => (
                <View
                  key={item.number}
                  style={[styles.principleCard, isWide && styles.principleCardWide]}
                >
                  <View style={styles.principleTop}>
                    <Text style={styles.principleNum}>{item.number}</Text>
                    <Text style={styles.principleIcon}>{item.icon}</Text>
                  </View>
                  <Text style={styles.principleTitle}>{item.title}</Text>
                  <Text style={styles.principleDesc}>{item.description}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* CTA / Craftsmanship */}
        <View style={styles.section}>
          <View style={styles.inner}>
            <View style={[styles.ctaRow, isWide && styles.ctaRowWide]}>
              <View style={[styles.ctaCopyCol, isWide && styles.ctaCopyColWide]}>
                <Text style={styles.eyebrow}>CRAFTSMANSHIP</Text>
                <Text style={styles.heading}>Details you notice slowly.</Text>
                <Text style={styles.leadText}>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce non neque
                  a nibh malesuada gravida ut a enim.
                </Text>
                <TouchableOpacity
                  style={styles.primaryBtn}
                  onPress={() => router.push('/shop')}
                  activeOpacity={0.85}
                >
                  <Text style={styles.primaryBtnText}>Explore the collection</Text>
                </TouchableOpacity>
              </View>

              <View style={[styles.ctaImageCol, isWide && styles.ctaImageColWide]}>
                <Image
                  source={require('../../assets/images/cta.jpg')}
                  style={styles.ctaImage}
                  resizeMode="cover"
                />
              </View>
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
  sectionSoft: {
    backgroundColor: COLORS.secondary,
  },
  inner: {
    width: '100%',
    maxWidth: 1160,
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
    marginBottom: 14,
  },
  bodyText: {
    fontSize: 14,
    lineHeight: 23,
    color: COLORS.muted,
    marginBottom: 12,
  },
  leadText: {
    fontSize: 15,
    lineHeight: 24,
    color: COLORS.muted,
    marginBottom: 20,
  },

  /* Story */
  storyRow: {
    flexDirection: 'column',
    gap: 28,
  },
  storyRowWide: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 52,
  },
  storyImageCol: {
    width: '100%',
  },
  storyImageColWide: {
    width: '48%',
  },
  storyImage: {
    width: '100%',
    aspectRatio: 4 / 3,
    borderRadius: 20,
    backgroundColor: COLORS.badgeBg,
  },
  storyCopyCol: {
    width: '100%',
  },
  storyCopyColWide: {
    width: '48%',
  },

  /* Principles */
  centerHeading: {
    alignItems: 'center',
    marginBottom: 32,
  },
  principlesGrid: {
    flexDirection: 'column',
    gap: 18,
  },
  principlesGridWide: {
    flexDirection: 'row',
    gap: 24,
  },
  principleCard: {
    flex: 1,
    backgroundColor: COLORS.bg,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 24,
    gap: 10,
  },
  principleCardWide: {
    padding: 28,
  },
  principleTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  principleNum: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
    color: COLORS.accent,
  },
  principleIcon: {
    fontSize: 20,
  },
  principleTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
  },
  principleDesc: {
    fontSize: 13.5,
    lineHeight: 22,
    color: COLORS.muted,
  },

  /* CTA */
  ctaRow: {
    flexDirection: 'column',
    gap: 28,
  },
  ctaRowWide: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 52,
  },
  ctaCopyCol: {
    width: '100%',
  },
  ctaCopyColWide: {
    width: '48%',
  },
  ctaImageCol: {
    width: '100%',
  },
  ctaImageColWide: {
    width: '48%',
  },
  ctaImage: {
    width: '100%',
    aspectRatio: 4 / 3,
    borderRadius: 20,
    backgroundColor: COLORS.badgeBg,
  },
  primaryBtn: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primary,
    borderRadius: 999,
    paddingHorizontal: 24,
    paddingVertical: 13,
  },
  primaryBtnText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '800',
  },
});