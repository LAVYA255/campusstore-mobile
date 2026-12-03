import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import type { Product } from '@/data/products';

type Props = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: Props) {
  const [failed, setFailed] = useState(false);

  return (
    <View style={styles.card}>
      {failed ? (
        <View style={[styles.image, styles.fallback]}>
          <Text style={styles.fallbackText}>No image</Text>
        </View>
      ) : (
        <Image source={{ uri: product.image }} style={styles.image} onError={() => setFailed(true)} />
      )}
      <Text style={styles.name} numberOfLines={2}>
        {product.name}
      </Text>
      <Text style={styles.quantity}>{product.quantity}</Text>
      <View style={styles.footer}>
        <Text style={styles.price}>₹{product.price}</Text>
        <Pressable
          style={({ pressed }) => [styles.add, pressed && styles.pressed]}
          onPress={() => onAdd(product)}
          accessibilityRole="button"
          accessibilityLabel={`Add ${product.name}`}>
          <Text style={styles.addText}>ADD</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 10,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D8F3DC',
  },
  image: { width: '100%', aspectRatio: 1, borderRadius: 10, backgroundColor: '#D8F3DC' },
  fallback: { alignItems: 'center', justifyContent: 'center' },
  fallbackText: { color: '#40614F', fontSize: 12 },
  name: { marginTop: 8, fontSize: 14, lineHeight: 18, fontWeight: '600', color: '#1B4332', height: 36 },
  quantity: { marginTop: 2, fontSize: 12, color: '#6B7F73' },
  footer: { marginTop: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  price: { fontSize: 16, fontWeight: '700', color: '#1B4332' },
  add: { paddingHorizontal: 16, paddingVertical: 6, borderRadius: 8, borderWidth: 1.5, borderColor: '#2D6A4F' },
  pressed: { opacity: 0.6 },
  addText: { fontSize: 13, fontWeight: '800', color: '#2D6A4F' },
});
