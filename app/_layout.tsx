import { DarkTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import 'react-native-reanimated';

export default function RootLayout() {

  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  return (
    <ThemeProvider value={DarkTheme}>
      <View style={{ flex: 1, backgroundColor: 'black' }}>
        <StatusBar style="light" backgroundColor="black" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: 'black' },
            animation: 'fade',
          }}
        >
          <Stack.Screen 
            name="index" 
            options={{ 
              title: 'Videos'
            }} 
          />
          <Stack.Screen 
            name="video" 
            options={{ 
              title: 'Video Player',
              presentation: 'fullScreenModal'
            }} 
          />
          <Stack.Screen name="+not-found" />
        </Stack>
      </View>
    </ThemeProvider>
  );
}
