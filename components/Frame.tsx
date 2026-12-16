import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';

interface FrameProps {
    children: React.ReactNode;
    style?: StyleProp<ViewStyle>;
    /** 안쪽 테두리 색 (기본: 옅은 놋쇠색) */
    accent?: string;
}

/**
 * 낡은 액자 같은 이중 테두리. 바깥은 놋쇠색 실선, 안쪽은 옅은 선이라
 * 둥글고 밝은 기본 버튼 느낌 대신 고풍스러운 판 느낌을 준다.
 */
export function Frame({ children, style, accent }: FrameProps) {
    return (
        <View
            style={[
                {
                    backgroundColor: 'rgba(13,10,7,0.94)',
                    borderWidth: 1,
                    borderColor: '#7a5c2e',
                    borderRadius: 4,
                    padding: 3,
                },
                style,
            ]}
        >
            <View
                style={{
                    // 바깥에 maxHeight 가 있으면 안쪽도 줄어들어야 스크롤이 생긴다
                    flexShrink: 1,
                    minHeight: 0,
                    borderWidth: 1,
                    borderColor: accent ?? 'rgba(176,138,72,0.32)',
                    borderRadius: 2,
                }}
            >
                {children}
            </View>
        </View>
    );
}
