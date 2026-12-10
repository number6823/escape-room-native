import React from 'react';
import { Image, Text } from 'react-native';
import { ITEM_IMAGES } from '@/constants/itemAssets';

interface ItemIconProps {
    /** 아이템 id (constants/itemAssets.ts 의 키) */
    id: string;
    /** 이미지가 등록되지 않았을 때 보여줄 이모지 */
    fallback: string;
    size?: number;
}

/** 등록된 아이템 이미지가 있으면 이미지를, 없으면 이모지를 보여준다. */
export function ItemIcon({ id, fallback, size = 28 }: ItemIconProps) {
    const source = ITEM_IMAGES[id];
    if (source) {
        return <Image source={source} style={{ width: size, height: size, borderRadius: Math.round(size * 0.12) }} resizeMode="contain" />;
    }
    return <Text style={{ fontSize: size }}>{fallback}</Text>;
}
