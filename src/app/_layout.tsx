import { DarkTheme, DefaultTheme, ThemeProvider, type Theme } from '@react-navigation/native';
import { Platform, View } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useColors } from '@/lib/theme';

export default function RootLayout() {
  const colors = useColors();

  // Navigation colors (screen backgrounds, headers, transitions) follow the app theme
  const base = colors.dark ? DarkTheme : DefaultTheme;
  const navTheme: Theme = {
    ...base,
    colors: {
      ...base.colors,
      primary: colors.primary,
      background: colors.background,
      card: colors.background,
      text: colors.text,
      border: colors.border,
    },
  };

  // Header style shared by the screens opened on top of the tabs
  const detailHeader = {
    headerShown: true,
    headerBackTitle: 'Back',
    headerTintColor: colors.primary,
    headerTitleStyle: { color: colors.text, fontWeight: '700' as const },
    headerStyle: { backgroundColor: colors.background },
    headerShadowVisible: false,
    // Native headers already pad their right side; the web header doesn't
    headerRight: () => (
      <View style={{ marginRight: Platform.OS === 'web' ? 12 : 0 }}>
        <ThemeToggle />
      </View>
    ),
  };

  return (
    <ThemeProvider value={navTheme}>
      <StatusBar style={colors.dark ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="solution" options={{ ...detailHeader, title: 'Solution' }} />
        <Stack.Screen name="course/[id]" options={{ ...detailHeader, title: 'Course' }} />
        <Stack.Screen name="lesson/[id]" options={{ ...detailHeader, title: 'Lesson' }} />
        <Stack.Screen name="quiz/[id]" options={{ ...detailHeader, title: 'Quiz' }} />
      </Stack>
    </ThemeProvider>
  );
}
