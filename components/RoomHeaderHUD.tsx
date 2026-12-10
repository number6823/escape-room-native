import React from 'react';
import { Glyph } from '@/components/Glyph';
import { View, Text, Pressable } from 'react-native';

interface RoomHeaderHUDProps {
    stage: string;
    title: string;
    itemCount: number;
    onOpenInventory: () => void;
    onOpenHint: () => void;
    onExitGame?: () => void;
}

export function RoomHeaderHUD({
                                  stage,
                                  title,
                                  itemCount,
                                  onOpenInventory,
                                  onOpenHint,
                                  onExitGame,
                              }: RoomHeaderHUDProps) {
    return (
        <View className="w-full flex-row items-center justify-between">
            {/* 좌측: 스테이지 & 방 제목 배지 */}
            <View className="shrink mr-2 bg-slate-900/90 border border-slate-700/80 px-3 py-1.5 rounded-md shadow-lg">
                <Text className="text-amber-500 text-[10px] font-black tracking-widest">
                    {stage}
                </Text>
                <Text numberOfLines={1} className="text-slate-100 text-xs font-black mt-0.5">
                    {title.replace(/^ROOM \d+ : /, '')}
                </Text>
            </View>

            {/* 우측: 나가기 버튼 & 힌트 버튼 & 소지품 버튼 */}
            <View className="flex-row items-center gap-1.5">
                {/*  나가기 버튼 */}
                {onExitGame && (
                    <Pressable
                        onPress={onExitGame}
                        accessibilityLabel="나가기"
                        className="flex-row items-center bg-rose-950/80 border border-rose-600/80 px-2.5 py-1.5 rounded-md active:opacity-75"
                    >
                        <Glyph name="exit-outline" size={16} color="#e08a8a" />
                    </Pressable>
                )}

                {/*  힌트 버튼 */}
                <Pressable
                    onPress={onOpenHint}
                    className="flex-row items-center bg-amber-950/80 border border-amber-600/80 px-2.5 py-1.5 rounded-md active:opacity-75"
                >
                    <Glyph name="bulb-outline" size={14} />
                    <Text className="text-amber-300 text-xs font-bold ml-1">힌트</Text>
                </Pressable>

                {/*  소지품 인벤토리 버튼 */}
                <Pressable
                    onPress={onOpenInventory}
                    className="flex-row items-center bg-slate-900/90 border border-slate-700/80 px-2.5 py-1.5 rounded-md active:opacity-75"
                >
                    <Glyph name="bag-handle-outline" size={14} color="#dcd0b9" />
                    <Text className="text-slate-200 text-xs font-bold ml-1">소지품</Text>
                    <View className="ml-1 bg-amber-500/20 border border-amber-500/40 rounded px-1">
                        <Text className="text-amber-400 text-[10px] font-black">
                            {itemCount}
                        </Text>
                    </View>
                </Pressable>
            </View>
        </View>
    );
}