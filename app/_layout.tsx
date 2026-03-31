import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
    return (
        <SafeAreaProvider>
            <Stack screenOptions={{ headerShown: false }}>
                <Stack.Screen name="index" />
                <Stack.Screen name="auth" />
                <Stack.Screen name="delivery-address" />
                <Stack.Screen name="menu" />
                <Stack.Screen name="profile" />
            </Stack>
        </SafeAreaProvider>
    );
}