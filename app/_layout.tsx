import '../global.css';
import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import {
    useFonts,
    NanumMyeongjo_400Regular,
    NanumMyeongjo_700Bold,
    NanumMyeongjo_800ExtraBold,
} from '@expo-google-fonts/nanum-myeongjo';
import { applySerifFont } from '@/utils/applyFont';

SplashScreen.preventAutoHideAsync().catch(() => {});
applySerifFont();

export default function RootLayout() {
    const [fontsLoaded, fontError] = useFonts({
        NanumMyeongjo_400Regular,
        NanumMyeongjo_700Bold,
        NanumMyeongjo_800ExtraBold,
    });
    const ready = fontsLoaded || !!fontError;

    useEffect(() => {
        if (ready) SplashScreen.hideAsync().catch(() => {});
    }, [ready]);

    // 글꼴이 준비되기 전에 그리면 기본 글꼴로 번쩍이므로 잠깐 비워 둔다
    if (!ready) return null;

    return (
        <>
            <StatusBar style="light" />
            <Stack
                screenOptions={{
                    headerShown: false,
                    contentStyle: { backgroundColor: '#0d0a07' },
                    animation: 'fade',
                }}
            >
                <Stack.Screen name="index" />
            </Stack>
        </>
    );
}
