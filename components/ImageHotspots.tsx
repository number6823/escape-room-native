import React, { useState } from 'react';
import { LayoutChangeEvent, Pressable, StyleSheet, Text, View } from 'react-native';
import { RoomImageMap } from '@/constants/roomAssets';
import { HotspotData, ModalType } from '@/types/gameType';

interface ImageHotspotsProps {
    imageMap: RoomImageMap;
    hotspots: HotspotData[];
    onPress: (target: ModalType) => void;
}

/**
 * 배경 그림 속 물건을 직접 누르는 투명 영역.
 * 배경은 cover 로 잘려서 그려지므로, 원본 이미지 좌표를 같은 방식으로 변환해야 어느 화면에서도 맞는다.
 */
export function ImageHotspots({ imageMap, hotspots, onPress }: ImageHotspotsProps) {
    const [size, setSize] = useState({ width: 0, height: 0 });
    const [activeId, setActiveId] = useState<string | null>(null);

    const handleLayout = (e: LayoutChangeEvent) => {
        const { width, height } = e.nativeEvent.layout;
        setSize({ width, height });
    };

    const scale = Math.max(size.width / imageMap.width, size.height / imageMap.height);
    const offsetX = (size.width - imageMap.width * scale) / 2;
    const offsetY = (size.height - imageMap.height * scale) / 2;

    return (
        <View style={[StyleSheet.absoluteFill, { zIndex: 10 }]} pointerEvents="box-none" onLayout={handleLayout}>
            {size.width > 0 &&
                hotspots.map((spot) => {
                    const area = imageMap.areas[spot.id];
                    if (!area) return null;

                    return (
                        <Pressable
                            key={spot.id}
                            accessibilityRole="button"
                            accessibilityLabel={spot.label}
                            onPress={() => onPress(spot.targetModal)}
                            onHoverIn={() => setActiveId(spot.id)}
                            onHoverOut={() => setActiveId(null)}
                            onPressIn={() => setActiveId(spot.id)}
                            onPressOut={() => setActiveId(null)}
                            style={{
                                position: 'absolute',
                                left: offsetX + area.x * scale,
                                top: offsetY + area.y * scale,
                                width: area.width * scale,
                                height: area.height * scale,
                                borderRadius: 16,
                                backgroundColor: activeId === spot.id ? 'rgba(253,230,138,0.08)' : 'transparent',
                            }}
                        >
                            {/* 마우스를 올리거나 누르는 동안에만 이름 표시 */}
                            {activeId === spot.id && (
                                <View
                                    pointerEvents="none"
                                    style={{
                                        position: 'absolute',
                                        top: (area.labelY - area.y) * scale,
                                        left: 0,
                                        right: 0,
                                        alignItems: 'center',
                                    }}
                                >
                                    <Text className="text-amber-100 text-[11px] font-bold bg-black/75 px-2 py-1 rounded">
                                        {spot.label}
                                    </Text>
                                </View>
                            )}
                        </Pressable>
                    );
                })}
        </View>
    );
}
