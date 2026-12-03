import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { categories } from '@/data/categories';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      {category ? (
        <>
          <Text style={styles.emoji}>{category.emoji}</Text>
          <Text style={styles.title}>{category.name}</Text>
          <Text style={styles.text}>Products coming next.</Text>
        </>
      ) : (
        <>
          <Text style={styles.emoji}>🔍</Text>
          <Text style={styles.title}>Category not found</Text>
          <Text style={styles.text}>No category matches "{id}". Go back and pick one from Home.</Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: '#F6FBF7' },
  emoji: { fontSize: 56 },
  title: { marginTop: 12, fontSize: 24, fontWeight: '800', color: '#1B4332' },
  text: { marginTop: 8, fontSize: 14, textAlign: 'center', color: '#40614F' },
});
