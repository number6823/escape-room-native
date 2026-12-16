import React, { useEffect, useRef, useState } from 'react';
import { View, Text, Animated, Platform, Pressable } from 'react-native';
import { SpeakerType } from '@/types/gameType';
import { Frame } from '@/components/Frame';

interface StoryDialogProps {
    speaker: string;
    text: string;
    type: SpeakerType;
    /** 타자기 출력이 끝났을 때 호출 */
    onComplete?: () => void;
    /** 현재 대사 위치 표시용 (선택) */
    index?: number;
    total?: number;
    /** 대사가 모두 나온 뒤에 터치하면 호출 */
    onPress?: () => void;
}

const TYPE_STYLE: Record<
    SpeakerType,
    { badgeBg: string; badgeBorder: string; badgeText: string; bodyText: string; accent: string; italic?: boolean }
> = {
    MONOLOGUE: {
        badgeBg: 'rgba(8,47,73,0.6)',
        badgeBorder: 'rgba(56,189,248,0.7)',
        badgeText: '#38bdf8',
        bodyText: '#e2e8f0',
        accent: '#38bdf8',
    },
    CLUE: {
        badgeBg: 'rgba(69,26,3,0.6)',
        badgeBorder: 'rgba(251,191,36,0.75)',
        badgeText: '#fbbf24',
        bodyText: '#fef3c7',
        accent: '#fbbf24',
    },
    MEMORY: {
        badgeBg: 'rgba(80,7,36,0.55)',
        badgeBorder: 'rgba(244,114,182,0.7)',
        badgeText: '#f472b6',
        bodyText: '#fbcfe8',
        accent: '#f472b6',
        italic: true,
    },
    FLASHBACK: {
        badgeBg: 'rgba(30,27,75,0.6)',
        badgeBorder: 'rgba(165,180,252,0.7)',
        badgeText: '#a5b4fc',
        bodyText: '#c7d2fe',
        accent: '#a5b4fc',
        italic: true,
    },
};

const CHAR_DELAY_MS = 28;
const useNative = Platform.OS !== 'web';

export function StoryDialog({ speaker, text, type, onComplete, index, total, onPress }: StoryDialogProps) {
    const style = TYPE_STYLE[type] ?? TYPE_STYLE.MONOLOGUE;
    const [shown, setShown] = useState(0);
    const done = shown >= text.length;
    const blinkAnim = useRef(new Animated.Value(0.4)).current;
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const onCompleteRef = useRef(onComplete);
    onCompleteRef.current = onComplete;

    // 대사가 바뀌면 처음부터 다시 타이핑
    useEffect(() => {
        setShown(0);
        fadeAnim.setValue(0);
        Animated.timing(fadeAnim, { toValue: 1, duration: 260, useNativeDriver: useNative }).start();
    }, [text, fadeAnim]);

    useEffect(() => {
        if (shown >= text.length) {
            if (text.length > 0) onCompleteRef.current?.();
            return;
        }
        const t = setTimeout(() => setShown((s) => s + 1), CHAR_DELAY_MS);
        return () => clearTimeout(t);
    }, [shown, text]);

    useEffect(() => {
        const loop = Animated.loop(
            Animated.sequence([
                Animated.timing(blinkAnim, { toValue: 1, duration: 750, useNativeDriver: useNative }),
                Animated.timing(blinkAnim, { toValue: 0.3, duration: 750, useNativeDriver: useNative }),
            ])
        );
        loop.start();
        return () => loop.stop();
    }, [blinkAnim]);

    // 타이핑 중 터치는 전체 문장 보기, 다 나온 뒤 터치는 다음 대사
    const handlePress = () => {
        if (!done) {
            setShown(text.length);
            return;
        }
        onPress?.();
    };

    return (
        <Pressable onPress={handlePress} style={{ width: '100%' }} className="active:opacity-90">
        <Animated.View style={{ opacity: fadeAnim, width: '100%' }}>
            <Frame accent="rgba(176,138,72,0.32)">
            <View
                style={{
                    borderLeftWidth: 3,
                    borderLeftColor: style.accent,
                    paddingHorizontal: 16,
                    paddingVertical: 14,
                }}
            >
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <View
                    style={{
                        paddingHorizontal: 8,
                        paddingVertical: 2,
                        borderRadius: 3,
                        borderWidth: 1,
                        backgroundColor: style.badgeBg,
                        borderColor: style.badgeBorder,
                    }}
                >
                    <Text style={{ fontSize: 11, fontWeight: '900', color: style.badgeText, letterSpacing: 0.5 }}>
                        {speaker}
                    </Text>
                </View>
                {total && total > 1 && index !== undefined ? (
                    <Text style={{ fontSize: 10, color: '#8a7a5e', fontWeight: '700' }}>
                        {index + 1} / {total}
                    </Text>
                ) : null}
            </View>

            <Text
                style={{
                    color: style.bodyText,
                    fontSize: 14,
                    lineHeight: 23,
                    fontStyle: style.italic ? 'italic' : 'normal',
                    minHeight: 46,
                }}
            >
                {text.slice(0, shown)}
            </Text>

            <View style={{ alignItems: 'flex-end', marginTop: 6, minHeight: 14 }}>
                {done ? (
                    <Animated.Text style={{ opacity: blinkAnim, fontSize: 10, color: '#a89878', fontWeight: '700' }}>
                        터치하여 계속 ▼
                    </Animated.Text>
                ) : null}
            </View>
                    </View>
            </Frame>
        </Animated.View>
        </Pressable>
    );
}
