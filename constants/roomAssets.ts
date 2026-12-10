import { ImageSourcePropType } from 'react-native';

/**
 * 생성형 AI 등으로 만든 방 배경 이미지를 넣는 자리.
 * 이미지를 assets/rooms/ 에 넣고 아래처럼 등록하면 코드 배경 대신 사용된다.
 *
 *   1: require('@/assets/rooms/room1.png'),
 */
export const ROOM_BACKGROUNDS: Record<number, ImageSourcePropType | undefined> = {
    1: require('@/assets/rooms/room1.png'),
    2: require('@/assets/rooms/room2.png'),
    3: require('@/assets/rooms/room3.png'),
    4: require('@/assets/rooms/room4.jpg'),
    5: require('@/assets/rooms/room5.jpg'),
};

export interface ImageArea {
    /** 원본 이미지 픽셀 좌표 */
    x: number;
    y: number;
    width: number;
    height: number;
    /** 이름표가 뜨는 높이 */
    labelY: number;
}

export interface RoomImageMap {
    width: number;
    height: number;
    /** 키는 roomData 의 hotspot id */
    areas: Record<string, ImageArea>;
}

/** 배경 그림 속 물건 위치. 등록된 방은 아이콘 대신 그림을 직접 누른다. */
export const ROOM_IMAGE_MAPS: Record<number, RoomImageMap | undefined> = {
    1: {
        width: 941,
        height: 1672,
        areas: {
            clock_inspect: { x: 80, y: 90, width: 355, height: 800, labelY: 810 },
            vault_puzzle: { x: 560, y: 845, width: 381, height: 420, labelY: 1030 },
        },
    },
    2: {
        width: 941,
        height: 1672,
        areas: {
            book_inspect: { x: 160, y: 960, width: 420, height: 230, labelY: 990 },
            photo_puzzle: { x: 375, y: 130, width: 355, height: 690, labelY: 460 },
        },
    },
    3: {
        width: 941,
        height: 1672,
        areas: {
            lab_notes_inspect: { x: 190, y: 1050, width: 420, height: 200, labelY: 1110 },
            reagent_puzzle: { x: 30, y: 420, width: 620, height: 620, labelY: 780 },
        },
    },
    4: {
        width: 1080,
        height: 1728,
        areas: {
            father_research_inspect: { x: 600, y: 730, width: 400, height: 245, labelY: 820 },
            torn_letter_puzzle: { x: 450, y: 980, width: 520, height: 150, labelY: 1020 },
        },
    },
    5: {
        width: 1080,
        height: 1728,
        areas: {
            research_record_inspect: { x: 790, y: 620, width: 280, height: 330, labelY: 760 },
            memory_combine_puzzle: { x: 480, y: 850, width: 300, height: 290, labelY: 990 },
        },
    },
};

/**
 * 그림마다 밝기·색감이 달라서 방별로 덮어씌우는 보정층.
 * (제미나이로 만든 4·5번 방은 사실적이고 밝아서 1~3번 방의 어두운 그림 톤에 맞춘다.)
 */
export interface ImageGrade {
    /** 덮어씌울 색 */
    tint: string;
    tintOpacity: number;
    /** 전체를 어둡게 (0~1) */
    darken: number;
}

export const ROOM_IMAGE_GRADE: Record<number, ImageGrade | undefined> = {
    4: { tint: '#3b0d18', tintOpacity: 0.22, darken: 0.2 },
    5: { tint: '#1b1a5a', tintOpacity: 0.25, darken: 0.22 },
};
