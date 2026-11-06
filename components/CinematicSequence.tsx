import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Modal, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

type Tone = 'prologue' | 'epilogue';

const TONES: Record<Tone, { bg: [string, string]; text: string; sub: string; accent: string; last: string }> = {
    prologue: {
        bg: ['#050302', '#120a05'],
        text: '#f5e9d3',
        sub: '#a8927a',
        accent: '#d97706',
        last: '#fbbf24',
    },
    epilogue: {
        bg: ['#04040d', '#0d0f2a'],
        text: '#e8ebff',
        sub: '#8b92c9',
        accent: '#818cf8',
        last: '#c7d2fe',
    },
};

const LINE_FADE_MS = 1100;
const LINE_STAGGER_MS = 850;
const useNative = Platform.OS !== 'web';

interface CinematicContentProps {
    pages: string[];
    tone?: Tone;
    /** 마지막 페이지를 한 번 더 누르면 호출 */
    onFinish: () => void;
    /** 마지막 페이지를 강조 (에필로그의 마지막 질문) */
    emphasizeLast?: boolean;
    skippable?: boolean;
    finishLabel?: string;
}

/** 터치할 때마다 다음 장면으로 넘어가는 시네마틱 텍스트. Modal 없이 쓸 수 있는 본체. */
export function CinematicContent({
    pages,
    tone = 'prologue',
    onFinish,
    emphasizeLast = false,
    skippable = true,
    finishLabel,
}: CinematicContentProps) {
    const palette = TONES[tone];
    const [pageIndex, setPageIndex] = useState(0);
    const [allShown, setAllShown] = useState(false);
    const pageFade = useRef(new Animated.Value(0)).current;

    const lines = useMemo(() => pages[pageIndex].split('\n'), [pages, pageIndex]);
    const lineAnims = useMemo(() => lines.map(() => new Animated.Value(0)), [lines]);
    const isLast = pageIndex === pages.length - 1;
    const isEmphasis = emphasizeLast && isLast;

    // 페이지가 바뀌면 줄을 하나씩 떠오르게 한다
    useEffect(() => {
        setAllShown(false);
        pageFade.setValue(0);
        Animated.timing(pageFade, { toValue: 1, duration: 500, useNativeDriver: useNative }).start();

        const anim = Animated.stagger(
            LINE_STAGGER_MS,
            lineAnims.map((v) =>
                Animated.timing(v, { toValue: 1, duration: LINE_FADE_MS, useNativeDriver: useNative })
            )
        );
        anim.start(({ finished }) => {
            if (finished) setAllShown(true);
        });
        return () => anim.stop();
    }, [lineAnims, pageFade]);

    const handlePress = useCallback(() => {
        if (!allShown) {
            // 아직 줄이 나오는 중이면 한 번에 모두 보여 준다
            lineAnims.forEach((v) => {
                v.stopAnimation();
                v.setValue(1);
            });
            setAllShown(true);
            return;
        }
        if (isLast) {
            onFinish();
        } else {
            setPageIndex((i) => i + 1);
        }
    }, [allShown, isLast, lineAnims, onFinish]);

    return (
        <View style={StyleSheet.absoluteFill}>
            <LinearGradient colors={palette.bg} style={StyleSheet.absoluteFill} />
            <Pressable style={styles.center} onPress={handlePress}>
                <Animated.View style={{ opacity: pageFade, paddingHorizontal: 32, alignItems: 'center' }}>
                    {lines.map((line, i) => (
                        <Animated.Text
                            key={`${pageIndex}-${i}`}
                            style={{
                                opacity: lineAnims[i],
                                transform: [
                                    {
                                        translateY: lineAnims[i].interpolate({
                                            inputRange: [0, 1],
                                            outputRange: [8, 0],
                                        }),
                                    },
                                ],
                                color: isEmphasis ? palette.last : palette.text,
                                fontSize: isEmphasis ? 24 : 18,
                                lineHeight: isEmphasis ? 38 : 32,
                                fontWeight: isEmphasis ? '800' : '400',
                                textAlign: 'center',
                                minHeight: line === '' ? 18 : undefined,
                                letterSpacing: 0.4,
                            }}
                        >
                            {line}
                        </Animated.Text>
                    ))}
                </Animated.View>

                <View style={styles.footer} pointerEvents="none">
                    {/* 진행 점 */}
                    <View style={{ flexDirection: 'row', gap: 6, marginBottom: 14 }}>
                        {pages.map((_, i) => (
                            <View
                                key={i}
                                style={{
                                    width: i === pageIndex ? 18 : 6,
                                    height: 3,
                                    borderRadius: 2,
                                    backgroundColor: i <= pageIndex ? palette.accent : 'rgba(255,255,255,0.15)',
                                }}
                            />
                        ))}
                    </View>
                    <Text style={{ color: palette.sub, fontSize: 12, opacity: allShown ? 1 : 0.35 }}>
                        {isLast && finishLabel ? finishLabel : '화면을 터치하여 계속'}
                    </Text>
                </View>
            </Pressable>

            {skippable && !isLast && (
                <Pressable onPress={onFinish} style={styles.skip} hitSlop={12}>
                    <Text style={{ color: palette.sub, fontSize: 12, fontWeight: '700' }}>건너뛰기 ›</Text>
                </Pressable>
            )}
        </View>
    );
}

interface CinematicSequenceProps extends CinematicContentProps {
    visible: boolean;
}

/** 전체 화면 Modal 버전 (프롤로그용) */
export function CinematicSequence({ visible, ...contentProps }: CinematicSequenceProps) {
    return (
        <Modal visible={visible} animationType="fade" statusBarTranslucent>
            <View style={{ flex: 1, backgroundColor: '#000' }}>
                <CinematicContent {...contentProps} />
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    footer: {
        position: 'absolute',
        bottom: 48,
        left: 0,
        right: 0,
        alignItems: 'center',
    },
    skip: {
        position: 'absolute',
        top: 48,
        right: 24,
    },
});
