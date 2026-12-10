import React, { useEffect, useMemo, useRef } from 'react';
import { Animated, Easing, ImageSourcePropType, Platform, StyleSheet, View, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ROOM_IMAGE_GRADE } from '@/constants/roomAssets';

/**
 * 방별 배경 연출.
 * - backgroundImage 가 있으면 이미지를 깔고, 없으면 코드로 그린 분위기 배경을 사용한다.
 *   (생성형 AI 이미지를 받으면 constants/roomAssets.ts 에 등록만 하면 된다.)
 */
interface RoomTheme {
    wall: [string, string, string];
    floor: [string, string];
    glow: string;
    glowPos: { top: string; left: string };
    accent: string;
    dust: string;
}

const THEMES: Record<number, RoomTheme> = {
    1: {
        wall: ['#1a120b', '#120d09', '#0a0705'],
        floor: ['#2b1a11', '#0d0806'],
        glow: 'rgba(217,119,6,0.22)',
        glowPos: { top: '18%', left: '12%' },
        accent: '#d97706',
        dust: 'rgba(251,191,36,0.55)',
    },
    2: {
        wall: ['#10161c', '#0b1015', '#06090c'],
        floor: ['#1f160f', '#0a0705'],
        glow: 'rgba(180,140,70,0.18)',
        glowPos: { top: '22%', left: '50%' },
        accent: '#b48c46',
        dust: 'rgba(214,190,140,0.5)',
    },
    3: {
        wall: ['#06151c', '#071016', '#03080b'],
        floor: ['#0a1a20', '#02080a'],
        glow: 'rgba(56,189,248,0.2)',
        glowPos: { top: '30%', left: '30%' },
        accent: '#38bdf8',
        dust: 'rgba(125,211,252,0.5)',
    },
    4: {
        wall: ['#150d12', '#0e090d', '#070407'],
        floor: ['#1a0e12', '#080406'],
        glow: 'rgba(190,60,80,0.14)',
        glowPos: { top: '35%', left: '55%' },
        accent: '#be3c50',
        dust: 'rgba(244,114,182,0.4)',
    },
    5: {
        wall: ['#08091a', '#060715', '#030308'],
        floor: ['#0d1030', '#030308'],
        glow: 'rgba(129,140,248,0.2)',
        glowPos: { top: '25%', left: '40%' },
        accent: '#818cf8',
        dust: 'rgba(165,180,252,0.55)',
    },
};

const DUST_COUNT = 10;

function DustMote({ color, seed }: { color: string; seed: number }) {
    const drift = useRef(new Animated.Value(0)).current;
    const left = useMemo(() => `${(seed * 37) % 96}%` as const, [seed]);
    const top = useMemo(() => `${20 + ((seed * 53) % 60)}%` as const, [seed]);
    const size = 2 + (seed % 3);

    useEffect(() => {
        const anim = Animated.loop(
            Animated.timing(drift, {
                toValue: 1,
                duration: 6000 + seed * 700,
                easing: Easing.inOut(Easing.sin),
                useNativeDriver: Platform.OS !== 'web',
            })
        );
        anim.start();
        return () => anim.stop();
    }, [drift, seed]);

    return (
        <Animated.View
            pointerEvents="none"
            style={{
                position: 'absolute',
                left,
                top,
                width: size,
                height: size,
                borderRadius: size,
                backgroundColor: color,
                opacity: drift.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, 0.8, 0] }),
                transform: [
                    { translateY: drift.interpolate({ inputRange: [0, 1], outputRange: [14, -30] }) },
                    { translateX: drift.interpolate({ inputRange: [0, 1], outputRange: [0, (seed % 2 ? 12 : -12)] }) },
                ],
            }}
        />
    );
}

interface RoomBackdropProps {
    roomId: number;
    flicker: Animated.Value;
    backgroundImage?: ImageSourcePropType;
}

export function RoomBackdrop({ roomId, flicker, backgroundImage }: RoomBackdropProps) {
    const theme = THEMES[roomId] ?? THEMES[1];
    const grade = ROOM_IMAGE_GRADE[roomId];

    return (
        <View style={StyleSheet.absoluteFill} pointerEvents="none">
            {backgroundImage ? (
                // width/height를 지정하지 않으면 원본 픽셀 크기로 그려져 확대돼 보인다
                <Image
                    source={backgroundImage}
                    style={[StyleSheet.absoluteFill, { width: '100%', height: '100%' }]}
                    resizeMode="cover"
                />
            ) : (
                <>
                    {/* 벽면 */}
                    <LinearGradient colors={theme.wall} style={{ height: '72%' }} />
                    {/* 바닥 */}
                    <LinearGradient
                        colors={theme.floor}
                        style={{ height: '28%', borderTopWidth: 2, borderTopColor: 'rgba(255,255,255,0.05)' }}
                    />
                    {/* 벽 몰딩 라인 */}
                    <View
                        style={{
                            position: 'absolute',
                            top: '18%',
                            left: 0,
                            right: 0,
                            height: 1,
                            backgroundColor: theme.accent,
                            opacity: 0.12,
                        }}
                    />
                </>
            )}

            {/* 그림마다 다른 밝기·색감을 방 분위기에 맞추는 보정층 */}
            {backgroundImage && grade && (
                <>
                    <View
                        style={[StyleSheet.absoluteFill, { backgroundColor: grade.tint, opacity: grade.tintOpacity }]}
                    />
                    <View style={[StyleSheet.absoluteFill, { backgroundColor: '#000', opacity: grade.darken }]} />
                </>
            )}

            {/* 조명 빛무리 (이미지에는 조명이 이미 그려져 있으므로 코드 배경에만) */}
            {!backgroundImage && (
                <Animated.View
                    style={{
                        position: 'absolute',
                        top: theme.glowPos.top as never,
                        left: theme.glowPos.left as never,
                        width: 300,
                        height: 300,
                        borderRadius: 150,
                        backgroundColor: theme.glow,
                        opacity: flicker,
                    }}
                />
            )}

            {/* 떠다니는 먼지 */}
            {Array.from({ length: DUST_COUNT }).map((_, i) => (
                <DustMote key={i} color={theme.dust} seed={i + 1} />
            ))}

            {/* 비네트 */}
            <LinearGradient
                colors={
                    backgroundImage
                        ? ['rgba(3,5,8,0.7)', 'rgba(3,5,8,0)', 'rgba(3,5,8,0.85)']
                        : ['rgba(3,5,8,0.92)', 'rgba(3,5,8,0)', 'rgba(3,5,8,0.97)']
                }
                locations={backgroundImage ? [0, 0.25, 1] : [0, 0.45, 1]}
                style={StyleSheet.absoluteFill}
            />
        </View>
    );
}
