import { ImageSourcePropType } from 'react-native';

/**
 * 생성형 AI 등으로 만든 방 배경 이미지를 넣는 자리.
 * 이미지를 assets/rooms/ 에 넣고 아래처럼 등록하면 코드 배경 대신 사용된다.
 *
 *   1: require('@/assets/rooms/room1.png'),
 */
export const ROOM_BACKGROUNDS: Record<number, ImageSourcePropType | undefined> = {
    1: undefined,
    2: undefined,
    3: undefined,
    4: undefined,
    5: undefined,
};
