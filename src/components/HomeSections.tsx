// components/HomeSections.tsx
import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS } from '../constants/theme';
import { PRODUCTS } from '../data/products';
import { fetchProductsFromFirestore } from '../services/products';
import { Product } from '../types/product';

const TRUST_ITEMS = [
  { icon: '🌿', label: 'Natural materials' },
  { icon: '🚚', label: 'Free delivery over $500' },
  { icon: '🛡', label: '5-year craftsmanship' },
  { icon: '↩', label: '30-day easy returns' },
];

const CATEGORIES: {
  num: string;
  title: string;
  desc: string;
  swatch: string;
  image?: ImageSourcePropType;
}[] = [
  {
    num: '01',
    title: 'Living room',
    desc: 'Soft seating & relaxed forms',
    swatch: '#5f6758',
    image: require('../../assets/images/cat-1.jpg'),
  },
  {
    num: '02',
    title: 'Dining',
    desc: 'Gather around beautifully',
    swatch: '#7a6855',
    image: require('../../assets/images/cat-2.jpg'),
  },
  {
    num: '03',
    title: 'Bedroom',
    desc: 'Rest, reset, repeat',
    swatch: '#6d5d4f',
    image: require('../../assets/images/cat-3.jpg'),
  },
];

const STATS = [
  { value: '12', label: 'Years crafting' },
  { value: '48', label: 'Collections' },
  { value: '2000', label: 'Happy homes' },
  { value: '98%', label: 'Recommend us' },
];

const FAQS = [
  {
    q: 'How long does delivery take?',
    a: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce non neque a nibh malesuada gravida ut a enim. In et accumsan ante.',
  },
  {
    q: 'Can I return furniture?',
    a: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce non neque a nibh malesuada gravida ut a enim. In et accumsan ante.',
  },
  {
    q: 'What materials do you use?',
    a: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce non neque a nibh malesuada gravida ut a enim. In et accumsan ante.',
  },
];

export function HomeHero() {
  return (
    <View style={styles.heroSection}>
      <Text style={styles.eyebrow}>FURNITURE FOR SLOWER LIVING</Text>
      <Text style={styles.heroTitle}>
        Bring natural warmth <Text style={styles.heroAccent}>home.</Text>
      </Text>
      <Text style={styles.heroDesc}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce non neque a nibh malesuada gravida ut a enim.
      </Text>

      <View style={styles.heroActions}>
        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => router.push('/shop')}
          activeOpacity={0.85}
        >
          <Text style={styles.primaryBtnText}>Shop collection →</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push('/shop')}>
          <Text style={styles.textLink}>Our design story</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.heroCard}>
        <Text style={styles.smallLabel}>FEATURED PIECE</Text>
        <Text style={styles.featuredName}>Arlo Lounge Chair</Text>
        <Text style={styles.featuredPrice}>
          $349 <Text style={styles.delPrice}>$399</Text>
        </Text>
      </View>
    </View>
  );
}

export function TrustStrip() {
  return (
    <View style={styles.trustStrip}>
      <View style={styles.trustGrid}>
        {TRUST_ITEMS.map((item) => (
          <View key={item.label} style={styles.trustCell}>
            <Text style={styles.trustIcon}>{item.icon}</Text>
            <Text style={styles.trustText}>{item.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

export function HomeCategoriesAndArrivals() {
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [loadingArrivals, setLoadingArrivals] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const list = await fetchProductsFromFirestore();
        if (active && list.length) setProducts(list);
      } catch {
        // Giữ fallback PRODUCTS khi lỗi mạng hoặc chưa sẵn sàng
      } finally {
        if (active) setLoadingArrivals(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const newArrivals = useMemo(() => products.slice(0, 4), [products]);

  return (
    <>
      <View style={styles.sectionPad}>
        <View style={styles.headingRow}>
          <View>
            <Text style={styles.eyebrow}>EXPLORE THE HOME</Text>
            <Text style={styles.sectionTitle}>Pieces for every corner.</Text>
          </View>
          <TouchableOpacity onPress={() => router.push('/shop')}>
            <Text style={styles.textLink}>View all products →</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.catList}>
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat.num}
              style={[styles.catCard, { backgroundColor: cat.swatch }]}
              onPress={() => router.push('/shop')}
              activeOpacity={0.9}
            >
              {cat.image ? (
                <Image source={cat.image} style={styles.catImage} resizeMode="cover" />
              ) : null}
              <View style={styles.catOverlay} />
              <View style={styles.catContent}>
                <Text style={styles.catNum}>{cat.num}</Text>
                <Text style={styles.catTitle}>{cat.title}</Text>
                <Text style={styles.catDesc}>{cat.desc}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={[styles.sectionPad, styles.sectionSoft]}>
        <View style={styles.headingRow}>
          <View>
            <Text style={styles.eyebrow}>NEW ARRIVALS</Text>
            <Text style={styles.sectionTitle}>Made to stay.</Text>
          </View>
          <TouchableOpacity onPress={() => router.push('/shop')}>
            <Text style={styles.textLink}>Shop all →</Text>
          </TouchableOpacity>
        </View>

        {loadingArrivals ? (
          <View style={styles.loadingBox}>
            <ActivityIndicator color={COLORS.primary} />
          </View>
        ) : (
          <View style={styles.arrivalGrid}>
            {newArrivals.map((p) => {
              const isLiked = !!liked[p.id];
              const isDiscount = !!p.badge?.includes('-');
              return (
                <View key={p.id} style={styles.arrivalItem}>
                  <View style={styles.arrivalMedia}>
                    <TouchableOpacity
                      style={styles.arrivalTouch}
                      onPress={() =>
                        router.push({
                          pathname: '/product/[id]' as never,
                          params: { id: p.id },
                        })
                      }
                      activeOpacity={0.85}
                    >
                      {p.image ? (
                        <Image source={p.image} style={styles.arrivalImg} resizeMode="contain" />
                      ) : (
                        <Text style={styles.arrivalCode}>#{p.id}</Text>
                      )}
                    </TouchableOpacity>
                    {p.badge ? (
                      <View style={[styles.badge, isDiscount && styles.badgeAccent]}>
                        <Text style={[styles.badgeText, isDiscount && styles.badgeTextLight]}>
                          {p.badge}
                        </Text>
                      </View>
                    ) : null}
                    <TouchableOpacity
                      style={styles.heartBtn}
                      onPress={() => setLiked((prev) => ({ ...prev, [p.id]: !prev[p.id] }))}
                    >
                      <Text style={styles.heartText}>{isLiked ? '♥' : '♡'}</Text>
                    </TouchableOpacity>
                  </View>
                  <TouchableOpacity
                    onPress={() =>
                      router.push({
                        pathname: '/product/[id]' as never,
                        params: { id: p.id },
                      })
                    }
                    activeOpacity={0.8}
                  >
                    <Text style={styles.prodCat}>{p.category.toUpperCase()}</Text>
                    <Text style={styles.prodName} numberOfLines={1}>{p.name}</Text>
                    <Text style={styles.prodPrice}>
                      {p.price}
                      {p.oldPrice ? <Text style={styles.delPrice}> {p.oldPrice}</Text> : null}
                    </Text>
                  </TouchableOpacity>
                </View>
              );
            })}
          </View>
        )}
      </View>
    </>
  );
}

export function HomeStoryAndExtras() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  return (
    <>
      <View style={styles.sectionPad}>
        <Text style={styles.eyebrow}>OUR PHILOSOPHY</Text>
        <Text style={styles.sectionTitle}>Less noise. More room to live.</Text>
        <Text style={styles.bodyText}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce non neque a nibh malesuada gravida ut a enim. In et accumsan ante.
        </Text>
        <TouchableOpacity
          style={styles.outlineBtn}
          onPress={() => router.push('/shop')}
          activeOpacity={0.85}
        >
          <Text style={styles.outlineBtnText}>Discover LivingRooms</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.statsBar}>
        <View style={styles.statsGrid}>
          {STATS.map((s) => (
            <View key={s.label} style={styles.statCell}>
              <Text style={styles.statVal}>{s.value}</Text>
              <Text style={styles.statLbl}>{s.label}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={[styles.sectionPad, styles.sectionSoft]}>
        <Text style={[styles.eyebrow, styles.center]}>QUESTIONS, ANSWERED</Text>
        <Text style={[styles.sectionTitle, styles.center]}>Before you bring it home.</Text>

        <View style={styles.faqList}>
          {FAQS.map((item, idx) => {
            const expanded = openFaq === idx;
            return (
              <View key={item.q} style={styles.faqItem}>
                <TouchableOpacity
                  style={styles.faqHeader}
                  onPress={() => setOpenFaq(expanded ? null : idx)}
                >
                  <Text style={styles.faqQ}>{item.q}</Text>
                  <Text style={styles.faqPlus}>{expanded ? '−' : '+'}</Text>
                </TouchableOpacity>
                {expanded ? <Text style={styles.faqA}>{item.a}</Text> : null}
              </View>
            );
          })}
        </View>
      </View>

      <View style={styles.newsletterWrap}>
        <View style={styles.newsletterCard}>
          <Text style={styles.eyebrowLight}>STAY IN THE LOOP</Text>
          <Text style={styles.newsletterTitle}>Good design, delivered occasionally.</Text>
          <Text style={styles.newsletterDesc}>
            New collections, studio stories and useful home ideas. No clutter.
          </Text>
          <View style={styles.nlRow}>
            <TextInput
              style={styles.nlInput}
              placeholder="Your email address"
              placeholderTextColor="#d7ddd3"
              value={email}
              onChangeText={(t) => {
                setEmail(t);
                if (subscribed) setSubscribed(false);
              }}
            />
            <TouchableOpacity
              style={styles.nlBtn}
              onPress={() => {
                if (!email.trim()) return;
                setSubscribed(true);
                setEmail('');
              }}
            >
              <Text style={styles.nlBtnText}>{subscribed ? 'Subscribed' : 'Subscribe'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  eyebrow: { fontSize: 11, fontWeight: '800', letterSpacing: 2, color: COLORS.accent, marginBottom: 10 },
  eyebrowLight: { fontSize: 11, fontWeight: '800', letterSpacing: 2, color: '#d8ddcf', marginBottom: 8 },
  center: { textAlign: 'center' },
  heroSection: { paddingHorizontal: 20, paddingTop: 32, paddingBottom: 28, backgroundColor: COLORS.bg },
  heroTitle: { fontSize: 38, lineHeight: 42, fontWeight: '600', color: COLORS.text, marginBottom: 12 },
  heroAccent: { color: COLORS.accent },
  heroDesc: { fontSize: 15, lineHeight: 23, color: COLORS.muted },
  heroActions: { flexDirection: 'row', alignItems: 'center', gap: 18, marginTop: 22, flexWrap: 'wrap' },
  primaryBtn: { backgroundColor: COLORS.primary, paddingHorizontal: 20, paddingVertical: 12, borderRadius: 999 },
  primaryBtnText: { color: COLORS.white, fontWeight: '800', fontSize: 13 },
  textLink: { color: COLORS.primary, fontWeight: '800', fontSize: 13 },
  heroCard: { marginTop: 22, backgroundColor: COLORS.secondary, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: COLORS.line },
  smallLabel: { fontSize: 10, fontWeight: '800', letterSpacing: 1.4, color: COLORS.accent },
  featuredName: { fontSize: 16, fontWeight: '800', color: COLORS.text, marginTop: 4 },
  featuredPrice: { fontSize: 14, fontWeight: '800', color: COLORS.primary, marginTop: 4 },
  delPrice: { color: COLORS.muted, textDecorationLine: 'line-through', fontWeight: '500' },
  trustStrip: { borderTopWidth: 1, borderBottomWidth: 1, borderColor: COLORS.line, paddingVertical: 18, paddingHorizontal: 16, backgroundColor: COLORS.bg },
  trustGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  trustCell: { width: '47%', flexDirection: 'row', alignItems: 'center', gap: 8 },
  trustIcon: { fontSize: 15 },
  trustText: { fontSize: 12, fontWeight: '800', color: COLORS.primary, flexShrink: 1 },
  sectionPad: { paddingHorizontal: 16, paddingVertical: 36, backgroundColor: COLORS.bg },
  sectionSoft: { backgroundColor: COLORS.secondary },
  headingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 18, gap: 10, flexWrap: 'wrap' },
  sectionTitle: { fontSize: 28, lineHeight: 33, fontWeight: '600', color: COLORS.text },
  catList: { gap: 12, flexDirection: 'column' },
  catCard: { position: 'relative', borderRadius: 18, minHeight: 170, overflow: 'hidden', justifyContent: 'flex-end' },
  catImage: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, width: '100%', height: '100%' },
  catOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(20, 24, 18, 0.42)' },
  catContent: { position: 'relative', zIndex: 2, padding: 20 },
  catNum: { color: 'rgba(255,255,255,0.75)', fontSize: 12, fontWeight: '800' },
  catTitle: { color: COLORS.white, fontSize: 24, fontWeight: '600', marginTop: 4 },
  catDesc: { color: 'rgba(255,255,255,0.85)', fontSize: 13, marginTop: 4 },
  loadingBox: { paddingVertical: 28, alignItems: 'center' },
  arrivalGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  arrivalItem: { width: '23.5%' },
  arrivalMedia: { position: 'relative', width: '100%', aspectRatio: 1, borderRadius: 12, backgroundColor: COLORS.badgeBg, padding: 8, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  arrivalTouch: { width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' },
  arrivalImg: { width: '100%', height: '100%' },
  arrivalCode: { fontWeight: '800', color: COLORS.primary },
  badge: { position: 'absolute', top: 6, left: 6, backgroundColor: COLORS.bg, borderRadius: 999, paddingHorizontal: 6, paddingVertical: 3 },
  badgeAccent: { backgroundColor: COLORS.accent },
  badgeText: { fontSize: 7.5, fontWeight: '800', color: COLORS.primary, textTransform: 'uppercase' },
  badgeTextLight: { color: COLORS.white },
  heartBtn: { position: 'absolute', top: 6, right: 6, width: 24, height: 24, borderRadius: 12, backgroundColor: 'rgba(247,244,238,0.92)', alignItems: 'center', justifyContent: 'center' },
  heartText: { fontSize: 12, color: COLORS.primary },
  prodCat: { fontSize: 8.5, fontWeight: '800', color: COLORS.accent, marginTop: 8 },
  prodName: { fontSize: 12, fontWeight: '800', color: COLORS.text, marginTop: 2 },
  prodPrice: { fontSize: 11.5, fontWeight: '800', color: COLORS.primary, marginTop: 2 },
  bodyText: { fontSize: 14, lineHeight: 23, color: COLORS.muted, marginTop: 12 },
  outlineBtn: { alignSelf: 'flex-start', marginTop: 18, borderWidth: 1, borderColor: COLORS.primary, borderRadius: 999, paddingHorizontal: 20, paddingVertical: 11 },
  outlineBtnText: { color: COLORS.primary, fontWeight: '800', fontSize: 13 },
  statsBar: { backgroundColor: COLORS.primary, paddingVertical: 28, paddingHorizontal: 16 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 14 },
  statCell: { width: '47%', alignItems: 'center', paddingVertical: 6 },
  statVal: { color: COLORS.white, fontSize: 30, fontWeight: '600' },
  statLbl: { color: '#d9dfd4', fontSize: 10, fontWeight: '800', letterSpacing: 1, textTransform: 'uppercase', marginTop: 2 },
  faqList: { marginTop: 12 },
  faqItem: { borderBottomWidth: 1, borderBottomColor: COLORS.line, paddingVertical: 14 },
  faqHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 },
  faqQ: { fontWeight: '800', color: COLORS.text, fontSize: 14, flex: 1 },
  faqPlus: { fontSize: 18, fontWeight: '800', color: COLORS.primary },
  faqA: { color: COLORS.muted, fontSize: 13, lineHeight: 21, marginTop: 8 },
  newsletterWrap: { paddingHorizontal: 16, paddingBottom: 32, backgroundColor: COLORS.bg },
  newsletterCard: { backgroundColor: COLORS.primary, borderRadius: 22, padding: 22 },
  newsletterTitle: { color: COLORS.white, fontSize: 24, fontWeight: '600', marginBottom: 8 },
  newsletterDesc: { color: '#d8ddcf', fontSize: 13, lineHeight: 20, marginBottom: 16 },
  nlRow: { flexDirection: 'row', gap: 8 },
  nlInput: { flex: 1, height: 44, borderRadius: 22, borderWidth: 1, borderColor: 'rgba(255,255,255,0.25)', backgroundColor: 'rgba(255,255,255,0.08)', paddingHorizontal: 16, color: COLORS.white, fontSize: 13 },
  nlBtn: { height: 44, borderRadius: 22, backgroundColor: COLORS.bg, paddingHorizontal: 18, alignItems: 'center', justifyContent: 'center' },
  nlBtnText: { color: COLORS.primary, fontWeight: '800', fontSize: 12 },
});