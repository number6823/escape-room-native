import React, { useEffect, useRef } from 'react';
import { View, Text, Animated } from 'react-native';
import { SpeakerType } from '@/types/gameType';
import { cn } from '@/utils/cn';

interface StoryDialogProps {
    speaker: string;
    text: string;
    type: SpeakerType;
    onComplete?: () => void;
}

export function StoryDialog({ speaker, text, type }: StoryDialogProps) {
    const isMemory = type === 'MEMORY';

    // 터치 안내 텍스트 깜빡임 애니메이션
    const blinkAnim = useRef(new Animated.Value(0.4)).current;

    useEffect(() => {
        const loop = Animated.loop(
            Animated.sequence([
                Animated.timing(blinkAnim, {
                    toValue: 1,
                    duration: 750,
                    useNativeDriver: true,
                }),
                Animated.timing(blinkAnim, {
                    toValue: 0.3,
                    duration: 750,
                    useNativeDriver: true,
                }),
            ])
        );
        loop.start();
        return () => loop.stop();
    }, [blinkAnim]);

    return (
        <View className="w-full bg-slate-950/90 border border-game-border rounded-xl p-3.5 shadow-2xl">
            {/* 상단: 화자 뱃지 & 우측 터치 안내 */}
            <View className="flex-row items-center justify-between mb-1.5">
                <View
                    className={cn(
                        'px-2 py-0.5 rounded border',
                        isMemory
                            ? 'bg-pink-950/60 border-pink-500/80'
                            : 'bg-sky-950/60 border-game-cyan/80'
                    )}
                >
                    <Text
                        className={cn(
                            'text-[10px] font-black',
                            isMemory ? 'text-pink-400' : 'text-game-cyan'
                        )}
                    >
                        {speaker}
                    </Text>
                </View>

                {/* 사용자가 터치할 수 있음을 알려주는 인디케이터 */}
                <Animated.View style={{ opacity: blinkAnim }}>
                    <Text className="text-[10px] text-slate-400 font-bold">
                        터치하여 계속 💬
                    </Text>
                </Animated.View>
            </View>

            {/* 본문 텍스트 */}
            <Text className="text-slate-200 text-xs font-medium leading-5">
                {text}
            </Text>
        </View>
    );
}