import { ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Explore</Text>
        <Text style={styles.text}>
          Campus deals, new arrivals and exam-week bundles will show up here.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F6FBF7' },
  content: { padding: 20 },
  title: { fontSize: 24, fontWeight: '800', color: '#1B4332' },
  text: { marginTop: 8, fontSize: 14, lineHeight: 20, color: '#40614F' },
});
