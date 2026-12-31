// app/product/[id].tsx
import { useEffect, useMemo, useState } from 'react';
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
import { router, useLocalSearchParams } from 'expo-router';
import { Navbar } from '../../components/Navbar';
import { Hero } from '../../components/Hero';
import { Footer } from '../../components/Footer';
import { COLORS } from '../../constants/theme';
import { PRODUCTS } from '../../data/products';
import { fetchProductsFromFirestore } from '../../services/products';
import { Product } from '../../types/product';

const FINISH_SWATCHES = [
  { name: 'Natural oak', color: '#c8a98c' },
  { name: 'Walnut', color: '#5b4b3d' },
  { name: 'Olive', color: '#3f4a3c' },
];

const TABS = ['Description', 'Materials & care', 'Shipping'] as const;
type TabKey = (typeof TABS)[number];

export default function ProductDetailScreen() {
  const { width } = useWindowDimensions();
  const isWide = width >= 768;

  const { id } = useLocalSearchParams<{ id?: string }>();
  const [products, setProducts] = useState<Product[]>(PRODUCTS);

  useEffect(() => {
    let active = true;
    (async () => {
      const list = await fetchProductsFromFirestore();
      if (active && list.length) setProducts(list);
    })();
    return () => {
      active = false;
    };
  }, []);

  const product = useMemo(() => {
    if (!id) return products[0];
    return (
      products.find((p) => p.id === id || p.imageKey === id || p.slug === id) ??
      products[0]
    );
  }, [id, products]);

  const relatedProducts = useMemo(() => {
    return products.filter((p) => p.id !== product.id).slice(0, 4);
  }, [product.id, products]);

  const galleryItems = useMemo(() => {
    return products.filter((p) => p.id !== product.id).slice(0, 4);
  }, [product.id, products]);

  const [activeImage, setActiveImage] = useState(product.image);
  const [selectedFinish, setSelectedFinish] = useState(0);
  const [qty, setQty] = useState(1);
  const [cartCount, setCartCount] = useState(0);
  const [liked, setLiked] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>('Description');

  useEffect(() => {
    setActiveImage(product.image);
    setQty(1);
  }, [product]);

  const handleAddToCart = () => {
    setCartCount((c) => c + qty);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Navbar cartCount={cartCount} onSearchPress={() => router.push('/shop')} />

        <Hero
          eyebrow="Product details"
          title={product.name}
          description={`Shop / ${product.category} / ${product.name}`}
        />

        <View style={styles.detailSection}>
          <View style={styles.detailInner}>
            <View style={[styles.twoColRow, isWide && styles.twoColRowWide]}>
              <View style={[styles.galleryCol, isWide && styles.galleryColWide]}>
                <View style={styles.mainImageBox}>
                  <Image
                    source={activeImage}
                    style={styles.mainImage}
                    resizeMode="contain"
                  />
                </View>

                <View style={styles.thumbsRow}>
                  {galleryItems.map((thumbItem) => (
                    <TouchableOpacity
                      key={thumbItem.id}
                      style={styles.thumbBox}
                      onPress={() =>
                        router.push({
                          pathname: '/product/[id]' as never,
                          params: { id: thumbItem.id },
                        })
                      }
                      activeOpacity={0.85}
                    >
                      <Image
                        source={thumbItem.image}
                        style={styles.thumbImg}
                        resizeMode="contain"
                      />
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={[styles.infoCol, isWide && styles.infoColWide]}>
                <Text style={styles.category}>
                  {product.category.toUpperCase()}
                </Text>
                <Text style={styles.title}>{product.name}</Text>

                <Text style={styles.price}>
                  {product.price}.00
                  {product.oldPrice ? (
                    <Text style={styles.oldPrice}> {product.oldPrice}</Text>
                  ) : null}
                </Text>

                <Text style={styles.desc}>{product.description}</Text>

                <View style={styles.optionsBox}>
                  <View style={styles.optionBlock}>
                    <Text style={styles.optionLabel}>FINISH</Text>
                    <View style={styles.swatchesRow}>
                      {FINISH_SWATCHES.map((swatch, idx) => {
                        const active = idx === selectedFinish;
                        return (
                          <TouchableOpacity
                            key={swatch.name}
                            style={[
                              styles.swatch,
                              { backgroundColor: swatch.color },
                              active && styles.swatchActive,
                            ]}
                            onPress={() => setSelectedFinish(idx)}
                            accessibilityLabel={swatch.name}
                          />
                        );
                      })}
                    </View>
                  </View>

                  <View style={styles.optionBlock}>
                    <Text style={styles.optionLabel}>QUANTITY</Text>
                    <View style={styles.qtyBox}>
                      <TouchableOpacity
                        style={styles.qtyBtn}
                        onPress={() => setQty((q) => Math.max(1, q - 1))}
                      >
                        <Text style={styles.qtyBtnText}>−</Text>
                      </TouchableOpacity>
                      <Text style={styles.qtyValue}>{qty}</Text>
                      <TouchableOpacity
                        style={styles.qtyBtn}
                        onPress={() => setQty((q) => q + 1)}
                      >
                        <Text style={styles.qtyBtnText}>+</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>

                <View style={styles.actionsRow}>
                  <TouchableOpacity
                    style={styles.addBtn}
                    onPress={handleAddToCart}
                    activeOpacity={0.85}
                  >
                    <Text style={styles.addBtnText}>🛍 Add to cart</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.wishBtn}
                    onPress={() => setLiked((v) => !v)}
                    accessibilityLabel="Add to wishlist"
                  >
                    <Text style={styles.wishBtnText}>{liked ? '♥' : '♡'}</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.metaBox}>
                  <View style={styles.metaRow}>
                    <Text style={styles.metaKey}>Material</Text>
                    <Text style={styles.metaVal}>{product.material}</Text>
                  </View>
                  <View style={styles.metaRow}>
                    <Text style={styles.metaKey}>Dimensions</Text>
                    <Text style={styles.metaVal}>{product.dimensions}</Text>
                  </View>
                  <View style={styles.metaRow}>
                    <Text style={styles.metaKey}>Delivery</Text>
                    <Text style={styles.metaVal}>3–7 business days</Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.tabsSection}>
          <View style={styles.detailInner}>
            <View style={styles.tabBar}>
              {TABS.map((tab) => {
                const active = activeTab === tab;
                return (
                  <TouchableOpacity
                    key={tab}
                    style={[styles.tabItem, active && styles.tabItemActive]}
                    onPress={() => setActiveTab(tab)}
                  >
                    <Text style={[styles.tabText, active && styles.tabTextActive]}>
                      {tab}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <View style={styles.tabPanel}>
              {activeTab === 'Description' && (
                <Text style={styles.tabBody}>
                  {product.description} Designed to bring calm proportions and warm natural
                  texture into everyday spaces without visual clutter.
                </Text>
              )}
              {activeTab === 'Materials & care' && (
                <Text style={styles.tabBody}>
                  Crafted from {product.material}. Dust regularly with a soft dry cloth and
                  avoid prolonged direct sunlight or harsh household cleaners.
                </Text>
              )}
              {activeTab === 'Shipping' && (
                <Text style={styles.tabBody}>
                  Carefully packed and dispatched within 24–48 hours. Estimated delivery is
                  3–7 business days, with complimentary shipping on orders over $500.
                </Text>
              )}
            </View>
          </View>
        </View>

        <View style={styles.relatedSection}>
          <View style={styles.detailInner}>
            <View style={styles.relatedHeader}>
              <View>
                <Text style={styles.eyebrowSmall}>YOU MAY ALSO LIKE</Text>
                <Text style={styles.relatedTitle}>Complete the room.</Text>
              </View>
              <TouchableOpacity onPress={() => router.push('/shop')}>
                <Text style={styles.viewAllLink}>View all</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.relatedGrid}>
              {relatedProducts.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.relatedCard}
                  onPress={() =>
                    router.push({
                      pathname: '/product/[id]' as never,
                      params: { id: item.id },
                    })
                  }
                  activeOpacity={0.85}
                >
                  <View style={styles.relatedMedia}>
                    <Image
                      source={item.image}
                      style={styles.relatedImg}
                      resizeMode="contain"
                    />
                    {item.badge ? (
                      <View style={styles.relBadge}>
                        <Text style={styles.relBadgeText}>{item.badge}</Text>
                      </View>
                    ) : null}
                  </View>
                  <Text style={styles.relCat}>
                    {item.category.toUpperCase()}
                  </Text>
                  <Text style={styles.relName} numberOfLines={1}>
                    {item.name}
                  </Text>
                  <Text style={styles.relPrice}>{item.price}</Text>
                </TouchableOpacity>
              ))}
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
  detailSection: {
    paddingHorizontal: 20,
    paddingTop: 32,
    paddingBottom: 48,
    alignItems: 'center',
  },
  detailInner: {
    width: '100%',
    maxWidth: 1160,
  },
  twoColRow: {
    flexDirection: 'column',
    gap: 28,
  },
  twoColRowWide: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 48,
  },
  galleryCol: { width: '100%' },
  galleryColWide: { width: '48%' },
  mainImageBox: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 18,
    backgroundColor: COLORS.badgeBg,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  mainImage: { width: '100%', height: '100%' },
  thumbsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 14,
  },
  thumbBox: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: 12,
    backgroundColor: COLORS.badgeBg,
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  thumbImg: { width: '100%', height: '100%' },
  infoCol: { width: '100%', gap: 8 },
  infoColWide: { width: '48%', paddingTop: 8 },
  category: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
    color: COLORS.accent,
  },
  title: {
    fontSize: 34,
    lineHeight: 40,
    fontWeight: '600',
    color: COLORS.text,
  },
  price: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.primary,
    marginTop: 4,
  },
  oldPrice: {
    color: COLORS.muted,
    fontSize: 15,
    fontWeight: '500',
    textDecorationLine: 'line-through',
  },
  desc: {
    color: COLORS.muted,
    fontSize: 13.5,
    lineHeight: 21,
    marginTop: 6,
  },
  optionsBox: {
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.line,
    paddingVertical: 18,
    marginVertical: 14,
    gap: 16,
  },
  optionBlock: { gap: 8 },
  optionLabel: {
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 1.2,
    color: COLORS.text,
  },
  swatchesRow: { flexDirection: 'row', gap: 10 },
  swatch: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: COLORS.bg,
  },
  swatchActive: { borderColor: COLORS.accent },
  qtyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: 112,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 999,
    paddingHorizontal: 6,
    height: 36,
  },
  qtyBtn: {
    width: 26,
    height: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyBtnText: { fontSize: 15, fontWeight: '700', color: COLORS.muted },
  qtyValue: { fontWeight: '800', color: COLORS.text, fontSize: 13 },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 2,
  },
  addBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 999,
    paddingHorizontal: 22,
    paddingVertical: 12,
  },
  addBtnText: { color: COLORS.white, fontWeight: '700', fontSize: 13 },
  wishBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wishBtnText: { color: COLORS.primary, fontSize: 15 },
  metaBox: { marginTop: 18, gap: 8 },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
    gap: 12,
  },
  metaKey: { color: COLORS.muted, fontSize: 12 },
  metaVal: { color: COLORS.text, fontWeight: '700', fontSize: 12 },
  tabsSection: {
    backgroundColor: COLORS.secondary,
    paddingHorizontal: 20,
    paddingVertical: 36,
    alignItems: 'center',
  },
  tabBar: {
    flexDirection: 'row',
    gap: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
  },
  tabItem: {
    paddingBottom: 12,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabItemActive: { borderBottomColor: COLORS.accent },
  tabText: { fontSize: 13, fontWeight: '700', color: COLORS.muted },
  tabTextActive: { color: COLORS.primary, fontWeight: '800' },
  tabPanel: { paddingTop: 18, maxWidth: 820 },
  tabBody: { color: COLORS.muted, fontSize: 14, lineHeight: 23 },
  relatedSection: {
    backgroundColor: COLORS.bg,
    paddingHorizontal: 20,
    paddingVertical: 44,
    alignItems: 'center',
  },
  relatedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 20,
    gap: 12,
  },
  eyebrowSmall: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
    color: COLORS.accent,
    marginBottom: 4,
  },
  relatedTitle: { fontSize: 26, fontWeight: '600', color: COLORS.text },
  viewAllLink: { color: COLORS.primary, fontWeight: '800', fontSize: 13 },
  relatedGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    columnGap: 10,
    rowGap: 18,
  },
  relatedCard: {
    flexGrow: 1,
    flexBasis: '22%',
    maxWidth: '24.5%',
  },
  relatedMedia: {
    position: 'relative',
    width: '100%',
    aspectRatio: 1,
    borderRadius: 12,
    backgroundColor: COLORS.badgeBg,
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  relatedImg: { width: '100%', height: '100%' },
  relBadge: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: COLORS.bg,
    borderRadius: 999,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  relBadgeText: {
    fontSize: 7.5,
    fontWeight: '800',
    color: COLORS.primary,
    textTransform: 'uppercase',
  },
  relCat: {
    fontSize: 8.5,
    fontWeight: '800',
    color: COLORS.accent,
    marginTop: 8,
  },
  relName: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.text,
    marginTop: 2,
  },
  relPrice: {
    fontSize: 11.5,
    fontWeight: '800',
    color: COLORS.primary,
    marginTop: 2,
  },
});