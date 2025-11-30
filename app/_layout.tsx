import { Stack, useRouter, useSegments } from 'expo-router';
import { useEffect, useCallback } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts } from 'expo-font';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import {
    Lora_400Regular,
    Lora_500Medium,
    Lora_600SemiBold,
    Lora_700Bold,
} from '@expo-google-fonts/lora';
import {
    Nunito_400Regular,
    Nunito_500Medium,
    Nunito_600SemiBold,
    Nunito_700Bold,
    Nunito_800ExtraBold,
} from '@expo-google-fonts/nunito';

import { useAuthStore } from '@/stores/auth';
import { QueryProvider } from '@/providers/QueryProvider';
import { ThemeProvider, useTheme } from '@/contexts/ThemeContext';
import { PALETTE } from '@/constants/colors';

// Keep splash screen visible while we load fonts
SplashScreen.preventAutoHideAsync();

function RootLayoutNav() {
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    const isLoading = useAuthStore((state) => state.isLoading);
    const loadAuth = useAuthStore((state) => state.loadAuth);
    const segments = useSegments();
    const router = useRouter();
    const { isDark } = useTheme();

    // Fallback: Force loading to false after 5 seconds if still loading
    useEffect(() => {
        if (!isLoading) return;
        
        const fallbackTimeout = setTimeout(() => {
            console.warn('Forcing isLoading to false after timeout');
            useAuthStore.setState({ isLoading: false });
        }, 5000);
        
        return () => clearTimeout(fallbackTimeout);
    }, [isLoading]);

    useEffect(() => {
        let timeoutId: ReturnType<typeof setTimeout>;
        
        const initAuth = async () => {
            try {
                const loadPromise = loadAuth();
                const timeoutPromise = new Promise<void>((resolve) => {
                    timeoutId = setTimeout(() => {
                        console.warn('loadAuth taking too long, forcing completion');
                        resolve();
                    }, 2000);
                });
                
                await Promise.race([loadPromise, timeoutPromise]);
                clearTimeout(timeoutId);
            } catch (error) {
                console.error('Failed to load auth:', error);
                clearTimeout(timeoutId);
            }
        };
        
        initAuth();
        
        return () => {
            if (timeoutId) clearTimeout(timeoutId);
        };
    }, [loadAuth]);

    useEffect(() => {
        if (isLoading) return;

        const inAuthGroup = segments[0] === '(auth)';
        const inTabsGroup = segments[0] === '(tabs)';
        const isIndexRoute = (segments as string[]).length === 0;
       
        try {
            if (isIndexRoute) {
                if (isAuthenticated) {
                    router.replace('/(tabs)');
                } else {
                    router.replace('/(auth)/login');
                }
                return;
            }

            if (isAuthenticated && inAuthGroup) {
                router.replace('/(tabs)');
            } else if (!isAuthenticated && !inAuthGroup && !inTabsGroup) {
                router.replace('/(auth)/login');
            }
        } catch (error) {
            console.error('Navigation error:', error);
        }
    }, [isAuthenticated, isLoading, segments, router]);

    if (isLoading) {
        return (
            <View style={{ 
                flex: 1, 
                justifyContent: 'center', 
                alignItems: 'center',
                backgroundColor: isDark ? PALETTE.neutral[950] : '#fafaf8',
            }}>
                <ActivityIndicator size="large" color={PALETTE.green[400]} />
            </View>
        );
    }

    return (
        <>
            <Stack screenOptions={{ headerShown: false }}>
                <Stack.Screen name="(tabs)" />
                <Stack.Screen name="(auth)" />
                <Stack.Screen 
                    name="health-profile" 
                    options={{ 
                        presentation: 'modal', 
                        title: 'Health Profile', 
                        headerShown: true,
                        headerTintColor: PALETTE.green[400],
                    }} 
                />
                <Stack.Screen 
                    name="test-upload" 
                    options={{ 
                        presentation: 'modal', 
                        title: 'Upload Results', 
                        headerShown: true,
                        headerTintColor: PALETTE.green[400],
                    }} 
                />
                <Stack.Screen 
                    name="plan-builder" 
                    options={{ 
                        presentation: 'modal', 
                        title: 'Build Protocol', 
                        headerShown: true,
                        headerTintColor: PALETTE.green[400],
                    }} 
                />
            </Stack>
            <StatusBar style={isDark ? 'light' : 'dark'} />
        </>
    );
}

export default function RootLayout() {
    const [fontsLoaded, fontError] = useFonts({
        // Lora fonts for headings
        Lora_400Regular,
        Lora_500Medium,
        Lora_600SemiBold,
        Lora_700Bold,
        // Nunito fonts for body
        Nunito_400Regular,
        Nunito_500Medium,
        Nunito_600SemiBold,
        Nunito_700Bold,
        Nunito_800ExtraBold,
    });

    const onLayoutRootView = useCallback(async () => {
        if (fontsLoaded || fontError) {
            await SplashScreen.hideAsync();
        }
    }, [fontsLoaded, fontError]);

    useEffect(() => {
        onLayoutRootView();
    }, [onLayoutRootView]);

    if (!fontsLoaded && !fontError) {
        return null;
    }

    return (
        <GestureHandlerRootView style={styles.root}>
            <ThemeProvider>
                <QueryProvider>
                    <RootLayoutNav />
                </QueryProvider>
            </ThemeProvider>
        </GestureHandlerRootView>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
    },
});
