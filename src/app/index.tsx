import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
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
        <TextInput
          style={styles.search}
          placeholder="Search notebooks, snacks, bottles..."
          placeholderTextColor="#6B7F73"
        />

        <Text style={styles.sectionTitle}>Shop by Category</Text>
        <Text style={styles.sectionText}>
          Everything a student needs between lectures: stationery, snacks, study gear,
          bottles and room essentials. Pick a category to start browsing.
        </Text>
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
  search: {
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
  sectionText: { marginTop: 6, fontSize: 14, lineHeight: 20, color: '#40614F' },
});
