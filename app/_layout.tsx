import { Stack } from 'expo-router';
import { useFonts } from 'expo-font';
import { View, ActivityIndicator } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { colors, applyTheme } from '../design/tokens';
import { themes } from '../design/themes';
import { StoreProvider, useStore } from '../lib/store';

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    'Signifier-Regular': require('../assets/fonts/Signifier-Regular.otf'),
    'Signifier-Italic': require('../assets/fonts/Signifier-Italic.otf'),
    'Sohne-Buch': require('../assets/fonts/Sohne-Buch.otf'),
    'Sohne-BuchItalic': require('../assets/fonts/Sohne-BuchItalic.otf'),
    'Sohne-Kraftig': require('../assets/fonts/Sohne-Kraftig.otf'),
    'Sohne-Halbfett': require('../assets/fonts/Sohne-Halbfett.otf'),
    'SohneMono-Buch': require('../assets/fonts/SohneMono-Buch.otf'),
    'SohneMono-Kraftig': require('../assets/fonts/SohneMono-Kraftig.otf'),
  });

  if (!fontsLoaded) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colors.base,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <ActivityIndicator color={colors.ink} />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <StoreProvider>
        <ThemedStack />
      </StoreProvider>
    </SafeAreaProvider>
  );
}

// Applies the current theme and keys the stack on theme id.
// Changing the key forces a remount so every StyleSheet.create picks up fresh accent values.
function ThemedStack() {
  const { settings, ready } = useStore();

  if (!ready) {
    return <View style={{ flex: 1, backgroundColor: colors.base }} />;
  }

  const activeTheme = themes[settings.theme] ?? themes.clay;
  // Mutate the shared tokens so StyleSheet.create calls below see the new values.
  applyTheme(activeTheme);

  return (
    <Stack
      key={activeTheme.id}
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.base },
      }}
    >
      <Stack.Screen
        name="edit-task"
        options={{
          presentation: 'modal',
          animation: 'slide_from_bottom',
          contentStyle: { backgroundColor: 'transparent' },
        }}
      />
      <Stack.Screen
        name="edit-reward"
        options={{
          presentation: 'modal',
          animation: 'slide_from_bottom',
          contentStyle: { backgroundColor: 'transparent' },
        }}
      />
      <Stack.Screen
        name="voice"
        options={{
          presentation: 'modal',
          animation: 'slide_from_bottom',
        }}
      />
    </Stack>
  );
}
