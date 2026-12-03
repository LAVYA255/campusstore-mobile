import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CategoryCard from '@/components/CategoryCard';
import ProductCard from '@/components/ProductCard';
import { categories, type Category } from '@/data/categories';
import { products, type Product } from '@/data/products';

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();
  const trimmed = searchQuery.trim();
  const query = trimmed.toLowerCase();

  // products whose name has the search text in it (only when something is typed)
  const matchingProducts =
    query === '' ? [] : products.filter((product) => product.name.toLowerCase().includes(query));

  // show a category if its name matches, or if any of its products match
  const visibleCategories = categories.filter(
    (category) =>
      category.name.toLowerCase().includes(query) ||
      products.some(
        (product) => product.categoryId === category.id && product.name.toLowerCase().includes(query),
      ),
  );

  const handleAdd = (product: Product) => {
    Alert.alert(product.name, 'Cart is coming soon.');
  };

  const handleCategoryPress = (category: Category) => {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <Text style={styles.appName}>CampusStore</Text>
          <Text style={styles.location}>📍 North Block Hostel</Text>
        </View>
        <Text style={styles.tagline}>Ready for your next class</Text>
      </View>

      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
        <View style={styles.searchRow}>
          <TextInput
            style={styles.search}
            placeholder="Search notebooks, snacks, bottles..."
            placeholderTextColor="#6B7F73"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <Pressable style={styles.clear} onPress={() => setSearchQuery('')} accessibilityLabel="Clear search">
              <Text style={styles.clearText}>✕</Text>
            </Pressable>
          )}
        </View>
        {trimmed !== '' && <Text style={styles.preview}>Searching for: {trimmed}</Text>}

        {matchingProducts.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Products ({matchingProducts.length})</Text>
            <View style={styles.grid}>
              {matchingProducts.map((product) => (
                <View key={product.id} style={styles.productItem}>
                  <ProductCard product={product} onAdd={handleAdd} />
                </View>
              ))}
            </View>
          </>
        )}

        <Text style={styles.sectionTitle}>Shop by Category</Text>
        {trimmed === '' && (
          <Text style={styles.sectionText}>
            Everything a student needs between lectures: stationery, snacks, study gear,
            bottles and room essentials. Pick a category to start browsing.
          </Text>
        )}

        <View style={styles.grid}>
          {visibleCategories.map((category) => (
            <CategoryCard key={category.id} category={category} onPress={handleCategoryPress} />
          ))}
        </View>
        {visibleCategories.length === 0 && (
          <Text style={styles.noResults}>Nothing matches "{trimmed}". Try "pen" or "bottle".</Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#1B4332' },
  header: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 20 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  appName: { fontSize: 26, fontWeight: '800', color: '#FFFFFF' },
  location: { fontSize: 13, color: '#D8F3DC' },
  tagline: { marginTop: 4, fontSize: 15, color: '#B7E4C7' },
  body: { flex: 1, backgroundColor: '#F6FBF7', borderTopLeftRadius: 24, borderTopRightRadius: 24 },
  bodyContent: { padding: 20 },
  searchRow: { flexDirection: 'row', alignItems: 'center' },
  clear: { marginLeft: -40, width: 40, height: 48, alignItems: 'center', justifyContent: 'center' },
  clearText: { fontSize: 16, color: '#40614F' },
  preview: { marginTop: 10, fontSize: 14, color: '#2D6A4F', fontStyle: 'italic' },
  grid: { marginTop: 16, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  search: {
    flex: 1,
    paddingRight: 40,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#B7E4C7',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    fontSize: 15,
    color: '#1B4332',
  },
  sectionTitle: { marginTop: 24, fontSize: 20, fontWeight: '700', color: '#1B4332' },
  productItem: { width: '48%', marginBottom: 14 },
  noResults: { marginTop: 8, fontSize: 14, textAlign: 'center', color: '#40614F' },
  sectionText: { marginTop: 6, fontSize: 14, lineHeight: 20, color: '#40614F' },
});
