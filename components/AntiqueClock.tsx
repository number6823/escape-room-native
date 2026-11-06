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

                    {/* 멈춘 시침: 10시 15분 → 307.5도. 중심 기준 회전하는 전체 크기 래퍼 안에 바늘을 위쪽으로 그린다 */}
                    <View
                        style={{
                            position: 'absolute',
                            width: 176,
                            height: 176,
                            alignItems: 'center',
                            transform: [{ rotate: '307.5deg' }],
                        }}
                    >
                        <View style={{ marginTop: 40, width: 6, height: 48, borderRadius: 3, backgroundColor: '#fbbf24' }} />
                    </View>

                    {/* 멈춘 분침: 15분 → 90도 */}
                    <View
                        style={{
                            position: 'absolute',
                            width: 176,
                            height: 176,
                            alignItems: 'center',
                            transform: [{ rotate: '90deg' }],
                        }}
                    >
                        <View style={{ marginTop: 20, width: 4, height: 68, borderRadius: 2, backgroundColor: '#fde68a' }} />
                    </View>

                    {/* 시계 중앙 황동 피벗 핀 */}
                    <View className="w-4 h-4 rounded-full bg-amber-400 border-2 border-amber-900 z-10 shadow" />
                </View>
            </Pressable>

            {/* 시계 상태 텍스트 안내 */}
            <View className="mt-5 items-center">
                <Text className="text-game-gold font-bold text-sm tracking-wider">
                    금간 유리 너머, 바늘이 멈춰 있다
                </Text>
                <Text className="text-slate-400 text-xs mt-1">
                    짧은 바늘과 긴 바늘이 가리키는 시각을 읽어 보자. 숫자 네 자리가 될 것 같다.
                </Text>
            </View>
        </View>
    );
};