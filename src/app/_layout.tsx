import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="category/[id]"
          options={{
            title: 'Category',
            headerStyle: { backgroundColor: '#1B4332' },
            headerTintColor: '#FFFFFF',
          }}
        />
      </Stack>
    </>
  );
}
