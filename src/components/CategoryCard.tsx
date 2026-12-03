import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import type { Category } from '@/data/categories';

type Props = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: Props) {
  const [failed, setFailed] = useState(false);

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={() => onPress(category)}
      accessibilityRole="button"
      accessibilityLabel={`Open ${category.name}`}>
      {failed ? (
        <View style={[styles.image, styles.fallback]}>
          <Text style={styles.emoji}>{category.emoji}</Text>
        </View>
      ) : (
        <Image
          source={{ uri: category.image }}
          style={styles.image}
          onError={() => setFailed(true)}
        />
      )}
      <Text style={styles.name}>{category.name}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    marginBottom: 14,
    padding: 10,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D8F3DC',
  },
  pressed: { opacity: 0.7 },
  image: { width: '100%', aspectRatio: 1, borderRadius: 10, backgroundColor: '#D8F3DC' },
  fallback: { alignItems: 'center', justifyContent: 'center' },
  emoji: { fontSize: 44 },
  name: { marginTop: 8, fontSize: 15, fontWeight: '600', color: '#1B4332', textAlign: 'center' },
});
