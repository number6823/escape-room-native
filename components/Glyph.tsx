import React from 'react';
import { Ionicons } from '@expo/vector-icons';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

interface GlyphProps {
    name: IconName;
    size?: number;
    color?: string;
}

/**
 * 이모지 대신 쓰는 가는 선 아이콘. 이모지는 기기마다 모양이 달라 만화처럼 보이므로
 * 배경 그림과 어울리는 단색 선 아이콘으로 통일한다.
 */
export function Glyph({ name, size = 16, color = '#e0b04a' }: GlyphProps) {
    return <Ionicons name={name} size={size} color={color} />;
}
