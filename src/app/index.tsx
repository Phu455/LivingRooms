// app/index.tsx
import { router } from 'expo-router';
import { SafeAreaView, ScrollView, StyleSheet } from 'react-native';
import { Footer } from '../components/Footer';
import {
  HomeCategoriesAndArrivals,
  HomeHero,
  HomeStoryAndExtras,
  TrustStrip,
} from '../components/HomeSections';
import { Navbar } from '../components/Navbar';
import { COLORS } from '../constants/theme';

export default function IndexScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Navbar cartCount={2} onSearchPress={() => router.push('/shop')} />
        <HomeHero />
        <TrustStrip />
        <HomeCategoriesAndArrivals />
        <HomeStoryAndExtras />
        <Footer />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
});