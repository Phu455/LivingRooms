// app/shop.tsx
import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Footer } from '../components/Footer';
import { Hero } from '../components/Hero';
import { Navbar } from '../components/Navbar';
import { COLORS } from '../constants/theme';
import { PRODUCTS } from '../data/products';
import {
  fetchProductsFromFirestore,
} from '../services/products';
import { Product, SORT_OPTIONS } from '../types/product';

export default function ShopScreen() {
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [loading, setLoading] = useState(true);
  // const [seeding, setSeeding] = useState(false);
  // const [seedMessage, setSeedMessage] = useState('');
  const [sortIndex, setSortIndex] = useState(0);
  const [wishlist, setWishlist] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const list = await fetchProductsFromFirestore();
        if (active) setProducts(list);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  // const handleSeed = async () => {
  //   setSeedMessage('');
  //   try {
  //     setSeeding(true);
  //     const count = await seedProductsToFirestore();
  //     const refreshed = await fetchProductsFromFirestore();
  //     setProducts(refreshed);
  //     setSeedMessage(`Uploaded ${count} products to Firestore.`);
  //   } catch (err: any) {
  //     setSeedMessage(err?.message ?? 'Failed to seed products.');
  //   } finally {
  //     setSeeding(false);
  //   }
  // };

  const sortedProducts = useMemo(() => {
    const copy = [...products];
    const mode = SORT_OPTIONS[sortIndex];
    if (mode === 'Price: Low to high') {
      return copy.sort((a, b) => a.numericPrice - b.numericPrice);
    }
    if (mode === 'Price: High to low') {
      return copy.sort((a, b) => b.numericPrice - a.numericPrice);
    }
    if (mode === 'Newest') {
      return copy.sort((a, b) => Number(b.id) - Number(a.id));
    }
    return copy;
  }, [products, sortIndex]);

  const toggleHeart = (id: string) => {
    setWishlist((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const cycleSort = () => {
    setSortIndex((prev) => (prev + 1) % SORT_OPTIONS.length);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Navbar cartCount={0} />

        <Hero
          eyebrow="The collection"
          title="Furniture that settles in."
          description="Explore pieces designed around comfort, natural texture and everyday rituals."
        />

        <View style={styles.shopSection}>
          <View style={styles.shopInner}>
            {/* Nút seed tạm lúc dev — đẩy xong kiểm tra Firestore rồi xóa khối này */}
            {/* <View style={styles.seedBar}>
              <TouchableOpacity
                style={[styles.seedBtn, seeding && styles.btnDisabled]}
                onPress={handleSeed}
                disabled={seeding}
              >
                <Text style={styles.seedBtnText}>
                  {seeding ? 'Uploading...' : 'Seed products to Firestore'}
                </Text>
              </TouchableOpacity>
              {seedMessage ? (
                <Text style={styles.seedMsg}>{seedMessage}</Text>
              ) : null}
            </View> */}

            <View style={styles.toolbar}>
              <Text style={styles.resultsCount}>
                {sortedProducts.length} PRODUCTS
              </Text>
              <TouchableOpacity
                style={styles.sortPill}
                onPress={cycleSort}
                activeOpacity={0.8}
              >
                <Text style={styles.sortText}>{SORT_OPTIONS[sortIndex]} ▾</Text>
              </TouchableOpacity>
            </View>

            {loading ? (
              <View style={styles.loadingWrap}>
                <ActivityIndicator color={COLORS.primary} />
              </View>
            ) : (
              <View style={styles.grid}>
                {sortedProducts.map((item) => {
                  const liked = !!wishlist[item.id];
                  const isDiscount = item.badge?.includes('-');

                  return (
                    <View key={item.id} style={styles.gridItem}>
                      <View style={styles.mediaBox}>
                        <TouchableOpacity
                          style={styles.mediaTouch}
                          onPress={() =>
                            router.push({
                              pathname: '/product/[id]' as never,
                              params: { id: item.id },
                            })
                          }
                          activeOpacity={0.85}
                        >
                          <Image
                            source={item.image}
                            style={styles.productImage}
                            resizeMode="contain"
                          />
                        </TouchableOpacity>

                        {item.badge ? (
                          <View
                            style={[
                              styles.badge,
                              isDiscount && styles.badgeAccent,
                            ]}
                          >
                            <Text
                              style={[
                                styles.badgeText,
                                isDiscount && styles.badgeTextAccent,
                              ]}
                            >
                              {item.badge}
                            </Text>
                          </View>
                        ) : null}

                        <TouchableOpacity
                          style={styles.heartBtn}
                          onPress={() => toggleHeart(item.id)}
                          accessibilityLabel={`Add ${item.name} to wishlist`}
                        >
                          <Text style={styles.heartText}>
                            {liked ? '♥' : '♡'}
                          </Text>
                        </TouchableOpacity>
                      </View>

                      <TouchableOpacity
                        style={styles.info}
                        onPress={() =>
                          router.push({
                            pathname: '/product/[id]' as never,
                            params: { id: item.id },
                          })
                        }
                        activeOpacity={0.8}
                      >
                        <Text style={styles.category} numberOfLines={1}>
                          {item.category.toUpperCase()}
                        </Text>
                        <Text style={styles.name} numberOfLines={1}>
                          {item.name}
                        </Text>
                        <Text style={styles.price}>{item.price}</Text>
                      </TouchableOpacity>
                    </View>
                  );
                })}
              </View>
            )}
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
  shopSection: {
    paddingHorizontal: 14,
    paddingTop: 28,
    paddingBottom: 56,
    alignItems: 'center',
  },
  shopInner: {
    width: '100%',
    maxWidth: 1240,
  },
  // seedBar: {
  //   flexDirection: 'row',
  //   alignItems: 'center',
  //   flexWrap: 'wrap',
  //   gap: 10,
  //   marginBottom: 16,
  // },
  // seedBtn: {
  //   backgroundColor: COLORS.primary,
  //   borderRadius: 999,
  //   paddingHorizontal: 14,
  //   paddingVertical: 8,
  // },
  // seedBtnText: {
  //   color: COLORS.white,
  //   fontSize: 12,
  //   fontWeight: '700',
  // },
  // seedMsg: {
  //   fontSize: 12,
  //   fontWeight: '700',
  //   color: COLORS.accent,
  // },
  // btnDisabled: {
  //   opacity: 0.65,
  // },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 18,
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
    gap: 12,
  },
  resultsCount: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.2,
    color: COLORS.muted,
  },
  sortPill: {
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.bg,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 9,
  },
  sortText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.text,
  },
  loadingWrap: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    columnGap: 10,
    rowGap: 20,
  },
  gridItem: {
    flexGrow: 1,
    flexBasis: '22%',
    maxWidth: '24.5%',
  },
  mediaBox: {
    position: 'relative',
    width: '100%',
    aspectRatio: 1,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: COLORS.badgeBg,
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mediaTouch: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  badge: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: COLORS.bg,
    borderRadius: 999,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  badgeAccent: {
    backgroundColor: COLORS.accent,
  },
  badgeText: {
    fontSize: 7.5,
    fontWeight: '800',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    color: COLORS.primary,
  },
  badgeTextAccent: {
    color: COLORS.white,
  },
  heartBtn: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(247, 244, 238, 0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartText: {
    fontSize: 12,
    color: COLORS.primary,
  },
  info: {
    paddingTop: 8,
    paddingHorizontal: 1,
  },
  category: {
    fontSize: 8.5,
    fontWeight: '800',
    letterSpacing: 0.6,
    color: COLORS.accent,
    marginBottom: 2,
  },
  name: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 2,
  },
  price: {
    fontSize: 11.5,
    fontWeight: '800',
    color: COLORS.primary,
  },
});