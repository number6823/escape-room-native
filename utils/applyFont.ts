import { StyleSheet, Text } from 'react-native';

/**
 * 모든 <Text>에 고풍스러운 명조체를 입힌다.
 * React Native 는 글꼴 굵기마다 별도의 폰트 이름이 필요해서, fontWeight 값을 보고 알맞은 폰트로 바꿔 준다.
 * (이미 fontFamily 가 지정된 글자는 건드리지 않는다.)
 */
export const SERIF_FONT = {
    regular: 'NanumMyeongjo_400Regular',
    bold: 'NanumMyeongjo_700Bold',
    extraBold: 'NanumMyeongjo_800ExtraBold',
} as const;

type TextRender = (props: { style?: unknown }, ref: unknown) => unknown;

let applied = false;

export function applySerifFont() {
    if (applied) return;
    applied = true;

    const target = Text as unknown as { render: TextRender };
    const originalRender = target.render;

    target.render = function patchedRender(this: unknown, props, ref) {
        const flat = (StyleSheet.flatten(props.style as never) ?? {}) as {
            fontFamily?: string;
            fontWeight?: string | number;
        };
        if (flat.fontFamily) return originalRender.call(this, props, ref);

        const weight = Number(flat.fontWeight === 'bold' ? 700 : flat.fontWeight === 'normal' ? 400 : flat.fontWeight ?? 400);
        const fontFamily =
            weight >= 800 ? SERIF_FONT.extraBold : weight >= 600 ? SERIF_FONT.bold : SERIF_FONT.regular;

        // fontWeight 를 normal 로 되돌려 안드로이드에서 글자가 이중으로 굵어지는 것을 막는다
        return originalRender.call(this, { ...props, style: [props.style, { fontFamily, fontWeight: 'normal' }] }, ref);
    };
}
