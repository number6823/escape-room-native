import React from 'react';
import {
    View,
    Text,
    Pressable,
    Animated,
    type DimensionValue,
} from 'react-native';
import { cn } from '@/utils/cn';

interface RoomHotspotProps {
    topPercent: DimensionValue;
    leftPercent?: DimensionValue;
    rightPercent?: DimensionValue;
    icon: string;
    label: string;
    isUnlocked?: boolean;
    pulseScale: Animated.Value;
    onPress: () => void;
}

export const RoomHotspot: React.FC<RoomHotspotProps> = ({
                                                            topPercent,
                                                            leftPercent,
                                                            rightPercent,
                                                            icon,
                                                            label,
                                                            isUnlocked = false,
                                                            pulseScale,
                                                            onPress,
                                                        }) => {
    return (
        <Pressable
            className="absolute items-center justify-center active:scale-95"
            style={{
                top: topPercent,
                left: leftPercent,
                right: rightPercent,
            }}
            onPress={onPress}
        >
            {/* 실루엣 박스 */}
            <View
                className={cn(
                    'w-20 h-20 rounded-xl border-2 items-center justify-center shadow-2xl',
                    isUnlocked
                        ? 'bg-emerald-950/80 border-game-success'
                        : 'bg-amber-950/40 border-game-amber'
                )}
            >
                <Text className="text-3xl">{icon}</Text>
            </View>

            {/* 펄스 애니메이션 링 */}
            <Animated.View
                className={cn(
                    'absolute w-10 h-10 rounded-full border-2',
                    isUnlocked
                        ? 'border-emerald-400 bg-emerald-500/20'
                        : 'border-game-gold bg-amber-500/20'
                )}
                style={{ transform: [{ scale: pulseScale }] }}
            />

            {/* 중심 코어 핀 */}
            <View
                className={cn(
                    'absolute w-2.5 h-2.5 rounded-full',
                    isUnlocked ? 'bg-emerald-400' : 'bg-game-gold'
                )}
            />

            {/* 명판 배지 */}
            <View className="mt-2 px-2 py-0.5 bg-black/80 rounded border border-game-border">
                <Text className="text-slate-200 text-[10px] font-extrabold tracking-tight">
                    {label}
                </Text>
            </View>
        </Pressable>
    );
};