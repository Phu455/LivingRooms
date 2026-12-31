// components/Navbar.tsx
import { useEffect, useState } from 'react';
import { Link, usePathname, router } from 'expo-router';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { COLORS } from '../constants/theme';
import { getFirebaseAuth } from '../services/firebase';

interface NavbarProps {
  cartCount?: number;
  onSearchPress?: () => void;
  userEmail?: string | null;
  userName?: string | null;
}

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;

export function Navbar({
  cartCount = 0,
  onSearchPress,
  userEmail,
  userName,
}: NavbarProps) {
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const [hasMounted, setHasMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [authEmail, setAuthEmail] = useState<string | null>(null);
  const [authName, setAuthName] = useState<string | null>(null);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  useEffect(() => {
    const auth = getFirebaseAuth();
    if (!auth) return;

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setAuthEmail(user?.email ?? null);
      const trimmedName = user?.displayName?.trim();
      setAuthName(trimmedName ? trimmedName : null);
    });

    return unsubscribe;
  }, []);

  const isCompact = hasMounted ? width < 768 : false;
  const headerPaddingTop = hasMounted ? Math.max(insets.top, 8) : 8;
  const sheetPaddingTop = hasMounted ? Math.max(insets.top, 16) + 8 : 24;

  const activeEmail = userEmail !== undefined ? userEmail : authEmail;
  const activeName =
    userName !== undefined
      ? userName?.trim() || null
      : authName;
  const isSignedIn = hasMounted && Boolean(activeEmail);

  const handleSignOut = async () => {
    const auth = getFirebaseAuth();
    try {
      setSigningOut(true);
      if (auth) {
        await signOut(auth);
      }
      setMenuOpen(false);
      router.replace('/login' as never);
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <>
      <View style={[styles.header, { paddingTop: headerPaddingTop }]}>
        <View style={styles.inner}>
          <Link href="/" asChild>
            <TouchableOpacity style={styles.brandRow} activeOpacity={0.8}>
              <View style={styles.brandMark}>
                <Text style={styles.brandMarkText}>L</Text>
              </View>
              <Text style={styles.brandName}>LivingRooms</Text>
            </TouchableOpacity>
          </Link>

          {!isCompact ? (
            <View style={styles.navLinks}>
              {NAV_ITEMS.map((item) => (
                <Link key={item.href} href={item.href} asChild>
                  <TouchableOpacity>
                    <Text
                      style={[
                        styles.navLink,
                        pathname === item.href && styles.navLinkActive,
                      ]}
                    >
                      {item.label}
                    </Text>
                  </TouchableOpacity>
                </Link>
              ))}
            </View>
          ) : null}

          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.iconBtn}
              onPress={onSearchPress}
              accessibilityLabel="Search"
            >
              <Text style={styles.iconText}>⌕</Text>
            </TouchableOpacity>

            <Link href={'/cart' as never} asChild>
              <TouchableOpacity style={styles.iconBtn} accessibilityLabel="Cart">
                <Text style={styles.iconText}>🛍</Text>
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeText}>{cartCount}</Text>
                </View>
              </TouchableOpacity>
            </Link>

            {isCompact ? (
              <TouchableOpacity
                style={styles.menuBtn}
                onPress={() => setMenuOpen(true)}
                accessibilityLabel="Open menu"
              >
                <Text style={styles.menuBtnText}>☰</Text>
              </TouchableOpacity>
            ) : isSignedIn ? (
              <View style={styles.desktopAuthRow}>
                {activeName ? (
                  <Text style={styles.greetingText} numberOfLines={1}>
                    Hi {activeName}
                  </Text>
                ) : null}
                <TouchableOpacity
                  style={[styles.signOutPill, signingOut && styles.btnDisabled]}
                  onPress={handleSignOut}
                  disabled={signingOut}
                >
                  <Text style={styles.signOutPillText}>
                    {signingOut ? 'Signing out...' : 'Sign out'}
                  </Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.desktopAuthRow}>
    <Link href={'/login' as never} asChild>
      <TouchableOpacity style={styles.authPill}>
        <Text style={styles.authPillText}>Login</Text>
      </TouchableOpacity>
    </Link>
    <Link href={'/register' as never} asChild>
      <TouchableOpacity style={styles.registerPill}>
        <Text style={styles.registerPillText}>Register</Text>
      </TouchableOpacity>
    </Link>
  </View>
            )}
          </View>
        </View>
      </View>

      {hasMounted ? (
        <Modal
          visible={menuOpen}
          transparent
          animationType="fade"
          onRequestClose={() => setMenuOpen(false)}
        >
          <Pressable style={styles.backdrop} onPress={() => setMenuOpen(false)}>
            <Pressable
              style={[styles.sheet, { paddingTop: sheetPaddingTop }]}
              onPress={() => {}}
            >
              <View style={styles.sheetHeader}>
                <Text style={styles.sheetTitle}>Menu</Text>
                <TouchableOpacity onPress={() => setMenuOpen(false)}>
                  <Text style={styles.closeText}>✕</Text>
                </TouchableOpacity>
              </View>

              {NAV_ITEMS.map((item) => (
                <Link key={item.href} href={item.href} asChild>
                  <TouchableOpacity
                    style={styles.sheetItem}
                    onPress={() => setMenuOpen(false)}
                  >
                    <Text
                      style={[
                        styles.sheetItemText,
                        pathname === item.href && styles.navLinkActive,
                      ]}
                    >
                      {item.label}
                    </Text>
                  </TouchableOpacity>
                </Link>
              ))}

              <View style={styles.divider} />

              {isSignedIn ? (
                <View style={styles.sheetSignedInBox}>
                  {activeName ? (
                    <Text style={styles.sheetGreetingText}>Hi {activeName}</Text>
                  ) : null}
                  <Text style={styles.signedInText} numberOfLines={1}>
                    {activeEmail}
                  </Text>
                  <TouchableOpacity
                    style={[styles.signOutBtn, signingOut && styles.btnDisabled]}
                    onPress={handleSignOut}
                    disabled={signingOut}
                  >
                    <Text style={styles.signOutBtnText}>
                      {signingOut ? 'Signing out...' : 'Sign out'}
                    </Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <View style={styles.sheetAuthRow}>
                  <Link href={'/login' as never} asChild>
                    <TouchableOpacity
                      style={styles.secondaryBtn}
                      onPress={() => setMenuOpen(false)}
                    >
                      <Text style={styles.secondaryBtnText}>Login</Text>
                    </TouchableOpacity>
                  </Link>
                  <Link href={'/register' as never} asChild>
                    <TouchableOpacity
                      style={styles.primaryBtn}
                      onPress={() => setMenuOpen(false)}
                    >
                      <Text style={styles.primaryBtnText}>Register</Text>
                    </TouchableOpacity>
                  </Link>
                </View>
              )}
            </Pressable>
          </Pressable>
        </Modal>
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: 'rgba(247, 244, 238, 0.94)',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
  },
  inner: {
    minHeight: 68,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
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
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandMarkText: {
    color: COLORS.bg,
    fontSize: 17,
    fontWeight: '700',
  },
  brandName: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.5,
  },
  navLinks: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  navLink: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.muted,
  },
  navLinkActive: {
    color: COLORS.primary,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  iconBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  iconText: {
    fontSize: 17,
    color: COLORS.text,
  },
  cartBadge: {
    position: 'absolute',
    top: 1,
    right: 0,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartBadgeText: {
    color: COLORS.white,
    fontSize: 9,
    fontWeight: '800',
  },
  menuBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuBtnText: {
    fontSize: 17,
    color: COLORS.text,
    fontWeight: '700',
  },
  desktopAuthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  greetingText: {
    maxWidth: 140,
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.text,
  },
  authPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: COLORS.primary,
  },
  authPillText: {
    color: COLORS.white,
    fontSize: 12.5,
    fontWeight: '700',
  },
  signOutPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.white,
  },
  signOutPillText: {
    color: COLORS.accent,
    fontSize: 12.5,
    fontWeight: '800',
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(36, 37, 34, 0.35)',
    justifyContent: 'flex-start',
  },
  sheet: {
    backgroundColor: COLORS.bg,
    paddingHorizontal: 20,
    paddingBottom: 24,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    borderBottomWidth: 1,
    borderColor: COLORS.line,
    gap: 12,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  sheetTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.text,
  },
  closeText: {
    fontSize: 18,
    color: COLORS.muted,
    paddingHorizontal: 4,
  },
  sheetItem: {
    paddingVertical: 8,
  },
  sheetItemText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.line,
    marginVertical: 4,
  },
  sheetSignedInBox: {
    gap: 8,
  },
  sheetGreetingText: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.text,
  },
  signedInText: {
    fontSize: 13,
    color: COLORS.muted,
    fontWeight: '600',
  },
  signOutBtn: {
    marginTop: 4,
    paddingVertical: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.accent,
    backgroundColor: COLORS.white,
    alignItems: 'center',
  },
  signOutBtnText: {
    color: COLORS.accent,
    fontSize: 13.5,
    fontWeight: '800',
  },
  sheetAuthRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  secondaryBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.white,
    alignItems: 'center',
  },
  secondaryBtnText: {
    color: COLORS.text,
    fontSize: 13.5,
    fontWeight: '700',
  },
  primaryBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 999,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: COLORS.white,
    fontSize: 13.5,
    fontWeight: '800',
  },
  btnDisabled: {
    opacity: 0.65,
  },
  registerPill: {
  paddingHorizontal: 14,
  paddingVertical: 8,
  borderRadius: 999,
  borderWidth: 1,
  borderColor: COLORS.primary,
  backgroundColor: COLORS.white,
},
registerPillText: {
  color: COLORS.primary,
  fontSize: 12.5,
  fontWeight: '700',
},
});