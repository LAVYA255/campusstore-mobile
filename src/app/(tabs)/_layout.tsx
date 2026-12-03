import { Tabs } from 'expo-router';
import { Text } from 'react-native';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#1B4332',
      }}>
      <Tabs.Screen
        name="index"
        options={{ title: 'Home', tabBarIcon: () => <Text>🏠</Text> }}
      />
      <Tabs.Screen
        name="explore"
        options={{ title: 'Explore', tabBarIcon: () => <Text>🧭</Text> }}
      />
    </Tabs>
  );
}
