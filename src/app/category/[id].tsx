import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import ProductCard from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  const handleAdd = (product: Product) => {
    Alert.alert(product.name, 'Cart is coming soon.');
  };

  if (!category) {
    return (
      <View style={styles.center}>
        <Stack.Screen options={{ title: 'Category' }} />
        <Text style={styles.emoji}>🔍</Text>
        <Text style={styles.title}>Category not found</Text>
        <Text style={styles.text}>No category matches "{id}". Go back and pick one from Home.</Text>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: category.name }} />
      <FlatList
        style={styles.screen}
        contentContainerStyle={styles.content}
        data={categoryProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <ProductCard product={item} onAdd={handleAdd} />
          </View>
        )}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>{category.name}</Text>
            <Text style={styles.count}>{categoryProducts.length} products</Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emoji}>{category.emoji}</Text>
            <Text style={styles.emptyTitle}>Nothing here yet</Text>
            <Text style={styles.text}>
              {category.name} is a real category but has no products right now. Check back soon.
            </Text>
          </View>
        }
      />
    </>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F6FBF7' },
  content: { padding: 16, flexGrow: 1 },
  row: { justifyContent: 'space-between', marginBottom: 12 },
  item: { width: '48.5%' },
  header: { marginBottom: 14 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: '#F6FBF7' },
  empty: { alignItems: 'center', paddingTop: 48, paddingHorizontal: 12 },
  emoji: { fontSize: 56 },
  title: { fontSize: 24, fontWeight: '800', color: '#1B4332' },
  emptyTitle: { marginTop: 12, fontSize: 18, fontWeight: '700', color: '#1B4332' },
  count: { marginTop: 4, fontSize: 14, color: '#40614F' },
  text: { marginTop: 6, fontSize: 14, textAlign: 'center', color: '#40614F' },
});
