// app/cart.tsx
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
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
import { PRODUCTS } from '../data/products';
interface CartRowItem {
  id: string;
  productId: string;
  name: string;
  category: string;
  unitPrice: number;
  qty: number;
  image: any;
}

const STATIC_BAG_ITEMS: CartRowItem[] = [
  {
    id: 'row-1',
    productId: PRODUCTS[0]?.id ?? '1',
    name: PRODUCTS[0]?.name ?? 'Lena Armchair',
    category: PRODUCTS[0]?.category ?? 'Seating',
    unitPrice: PRODUCTS[0]?.numericPrice ?? 429,
    qty: 1,
    image: PRODUCTS[0]?.image,
  },
  {
    id: 'row-2',
    productId: PRODUCTS[1]?.id ?? '2',
    name: PRODUCTS[1]?.name ?? 'Milo Side Table',
    category: PRODUCTS[1]?.category ?? 'Tables',
    unitPrice: PRODUCTS[1]?.numericPrice ?? 189,
    qty: 1,
    image: PRODUCTS[1]?.image,
  },
];

const formatUSD = (amount: number) => {
  const fixed = amount.toFixed(2);
  const [intPart, decPart] = fixed.split('.');
  const withCommas = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `$${withCommas}.${decPart}`;
};

export default function CartScreen() {
  const { width } = useWindowDimensions();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isWide = mounted && width >= 860;

  const subtotal = STATIC_BAG_ITEMS.reduce(
    (sum, item) => sum + item.unitPrice * item.qty,
    0,
  );
  const delivery = subtotal >= 500 ? 0 : 25;
  const total = subtotal + delivery;
  const totalQty = STATIC_BAG_ITEMS.reduce((sum, item) => sum + item.qty, 0);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Navbar cartCount={totalQty} onSearchPress={() => router.push('/shop')} />

        <Hero
          eyebrow="Your bag"
          title="Everything looks good here."
          description="Review your pieces, adjust quantities, then continue to a simple checkout."
        />

        <View style={styles.section}>
          <View style={styles.inner}>
            <View style={[styles.row, isWide && styles.rowWide]}>
              {/* Cart table / list (UI static) */}
              <View style={[styles.tableCol, isWide && styles.tableColWide]}>
                <View style={styles.tableCard}>
                  {isWide ? (
                    <View style={styles.tableHead}>
                      <Text style={[styles.headCell, styles.colProduct]}>Product</Text>
                      <Text style={[styles.headCell, styles.colPrice]}>Price</Text>
                      <Text style={[styles.headCell, styles.colQty]}>Qty</Text>
                      <Text style={[styles.headCell, styles.colTotal]}>Total</Text>
                      <Text style={[styles.headCell, styles.colAction]} />
                    </View>
                  ) : null}

                  {STATIC_BAG_ITEMS.map((item, idx) => {
                    const lineTotal = item.unitPrice * item.qty;
                    const isLast = idx === STATIC_BAG_ITEMS.length - 1;

                    return (
                      <View
                        key={item.id}
                        style={[styles.tableRow, !isLast && styles.rowDivider]}
                      >
                        <TouchableOpacity
                          style={[styles.colProduct, styles.productCell]}
                          onPress={() =>
                            router.push(`/product/${item.productId}` as never)
                          }
                          activeOpacity={0.85}
                        >
                          <View style={styles.thumbBox}>
                            <Image
                              source={item.image}
                              style={styles.thumbImg}
                              resizeMode="contain"
                            />
                          </View>
                          <View style={styles.productText}>
                            <Text style={styles.catLabel}>
                              {item.category.toUpperCase()}
                            </Text>
                            <Text style={styles.productName}>{item.name}</Text>
                          </View>
                        </TouchableOpacity>

                        <Text style={[styles.cellText, styles.colPrice]}>
                          {formatUSD(item.unitPrice)}
                        </Text>

                        <View style={[styles.colQty, styles.qtyCell]}>
                          <View style={styles.qtyBox}>
                            <Text style={styles.qtyBtn}>−</Text>
                            <Text style={styles.qtyText}>{item.qty}</Text>
                            <Text style={styles.qtyBtn}>+</Text>
                          </View>
                        </View>

                        <Text style={[styles.cellBold, styles.colTotal]}>
                          {formatUSD(lineTotal)}
                        </Text>

                        <View style={[styles.colAction, styles.actionCell]}>
                          <Text style={styles.removeBtn}>×</Text>
                        </View>
                      </View>
                    );
                  })}
                </View>
              </View>

              {/* Order summary aside (UI static) */}
              <View style={[styles.summaryCol, isWide && styles.summaryColWide]}>
                <View style={styles.summaryCard}>
                  <Text style={styles.eyebrow}>ORDER SUMMARY</Text>

                  <View style={styles.summaryLine}>
                    <Text style={styles.summaryLabel}>Subtotal</Text>
                    <Text style={styles.summaryVal}>{formatUSD(subtotal)}</Text>
                  </View>

                  <View style={styles.summaryLine}>
                    <Text style={styles.summaryLabel}>Delivery</Text>
                    <Text style={styles.summaryVal}>{formatUSD(delivery)}</Text>
                  </View>

                  <View style={[styles.summaryLine, styles.totalLine]}>
                    <Text style={styles.totalLabel}>Total</Text>
                    <Text style={styles.totalVal}>{formatUSD(total)}</Text>
                  </View>

                  <TouchableOpacity
                    style={styles.primaryBtn}
                    activeOpacity={0.85}
                    onPress={() => {}}
                  >
                    <Text style={styles.primaryBtnText}>Continue to checkout</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.outlineBtn}
                    activeOpacity={0.85}
                    onPress={() => router.push('/shop')}
                  >
                    <Text style={styles.outlineBtnText}>Continue shopping</Text>
                  </TouchableOpacity>
                </View>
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
    paddingVertical: 48,
    alignItems: 'center',
  },
  inner: {
    width: '100%',
    maxWidth: 1160,
  },
  row: {
    flexDirection: 'column',
    gap: 24,
  },
  rowWide: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 28,
  },
  tableCol: {
    width: '100%',
  },
  tableColWide: {
    flex: 2,
  },
  summaryCol: {
    width: '100%',
  },
  summaryColWide: {
    flex: 1,
  },
  tableCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.line,
    overflow: 'hidden',
  },
  tableHead: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: COLORS.secondary,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
  },
  headCell: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: COLORS.muted,
  },
  tableRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 18,
    gap: 12,
  },
  rowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
  },
  colProduct: {
    flex: 3,
    minWidth: 200,
  },
  colPrice: {
    flex: 1,
    minWidth: 76,
  },
  colQty: {
    flex: 1.2,
    minWidth: 96,
  },
  colTotal: {
    flex: 1,
    minWidth: 84,
  },
  colAction: {
    width: 32,
  },
  productCell: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  thumbBox: {
    width: 68,
    aspectRatio: 1,
    borderRadius: 12,
    backgroundColor: COLORS.badgeBg,
    padding: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbImg: {
    width: '100%',
    height: '100%',
  },
  productText: {
    flex: 1,
    gap: 2,
  },
  catLabel: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.1,
    color: COLORS.accent,
  },
  productName: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
  },
  cellText: {
    fontSize: 13.5,
    color: COLORS.muted,
    fontWeight: '600',
  },
  cellBold: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '800',
  },
  qtyCell: {
    alignItems: 'flex-start',
  },
  qtyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 5,
    backgroundColor: COLORS.bg,
  },
  qtyBtn: {
    fontSize: 14,
    color: COLORS.muted,
    fontWeight: '700',
  },
  qtyText: {
    fontSize: 13,
    color: COLORS.text,
    fontWeight: '800',
  },
  actionCell: {
    alignItems: 'flex-end',
  },
  removeBtn: {
    fontSize: 18,
    color: COLORS.muted,
    fontWeight: '600',
  },
  summaryCard: {
    backgroundColor: COLORS.secondary,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 24,
    gap: 14,
  },
  eyebrow: {
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 1.5,
    color: COLORS.accent,
    marginBottom: 4,
  },
  summaryLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 13.5,
    color: COLORS.muted,
  },
  summaryVal: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
  totalLine: {
    paddingTop: 12,
    marginTop: 2,
    borderTopWidth: 1,
    borderTopColor: COLORS.line,
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.text,
  },
  totalVal: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.primary,
  },
  primaryBtn: {
    marginTop: 8,
    backgroundColor: COLORS.primary,
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: COLORS.white,
    fontSize: 13.5,
    fontWeight: '800',
  },
  outlineBtn: {
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 999,
    paddingVertical: 13,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  outlineBtnText: {
    color: COLORS.primary,
    fontSize: 13.5,
    fontWeight: '800',
  },
});