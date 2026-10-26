import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { gameEffects } from '@/utils/gameEffects';

interface AntiqueClockProps {
    onInspect?: () => void;
    isInspected?: boolean;
}

export const AntiqueClock: React.FC<AntiqueClockProps> = ({
                                                              onInspect,
                                                              isInspected = false,
                                                          }) => {
    const handlePress = () => {
        gameEffects.buttonPress();
        if (onInspect) {
            onInspect();
        }
    };

    return (
        <View className="items-center justify-center p-6 bg-game-panel rounded-2xl border-2 border-game-border shadow-2xl">
            {/* 앤티크 시계 외곽 원형 프레임 */}
            <Pressable
                onPress={handlePress}
                className="w-56 h-56 rounded-full bg-[#18120d] border-8 border-amber-800 items-center justify-center shadow-inner relative active:opacity-95"
            >
                {/* 내부 시계 다이얼 눈금 테두리 */}
                <View className="w-44 h-44 rounded-full border-2 border-amber-600/40 items-center justify-center relative">

                    {/* 로마자 숫자 눈금 (12, 3, 6, 9) */}
                    <Text className="absolute top-1 text-amber-500 font-serif font-black text-xs">XII</Text>
                    <Text className="absolute right-2 text-amber-500 font-serif font-black text-xs">III</Text>
                    <Text className="absolute bottom-1 text-amber-500 font-serif font-black text-xs">VI</Text>
                    <Text className="absolute left-2 text-amber-500 font-serif font-black text-xs">IX</Text>

                    {/* 멈춘 시침 (10시 방향으로 300도 회전 고정) */}
                    <View
                        className="absolute w-1.5 h-12 bg-amber-400 rounded-full origin-bottom"
                        style={{
                            transform: [{ translateY: -24 }, { rotate: '300deg' }],
                        }}
                    />

                    {/* 멈춘 분침 (15분 방향 = 3시 = 90도 회전 고정) */}
                    <View
                        className="absolute w-1 h-16 bg-amber-200 rounded-full origin-bottom"
                        style={{
                            transform: [{ translateY: -32 }, { rotate: '90deg' }],
                        }}
                    />

                    {/* 시계 중앙 황동 피벗 핀 */}
                    <View className="w-4 h-4 rounded-full bg-amber-400 border-2 border-amber-900 z-10 shadow" />
                </View>
            </Pressable>

            {/* 시계 상태 텍스트 안내 */}
            <View className="mt-5 items-center">
                <Text className="text-game-gold font-bold text-sm tracking-wider">
                    금간 유리 틈으로 보이는 바늘: [ 10 : 15 ]
                </Text>
                <Text className="text-slate-400 text-xs mt-1">
                    태엽이 멈춘 채 특정 시각을 영구히 가리키고 있다.
                </Text>
            </View>
        </View>
    );
};