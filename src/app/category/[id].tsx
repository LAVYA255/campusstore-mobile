import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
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
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: category.name }} />
      <Text style={styles.title}>{category.name}</Text>
      <Text style={styles.text}>{categoryProducts.length} products</Text>
      <View style={styles.list}>
        {categoryProducts.map((product) => (
          <View key={product.id} style={styles.item}>
            <ProductCard product={product} onAdd={handleAdd} />
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F6FBF7' },
  content: { padding: 16 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: '#F6FBF7' },
  emoji: { fontSize: 56 },
  title: { fontSize: 24, fontWeight: '800', color: '#1B4332' },
  text: { marginTop: 6, fontSize: 14, color: '#40614F' },
  list: { marginTop: 14 },
  item: { marginBottom: 12 },
});
