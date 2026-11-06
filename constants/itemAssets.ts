import { ImageSourcePropType } from 'react-native';

/**
 * 생성형 AI 등으로 만든 아이템 아이콘/타이틀 이미지를 넣는 자리.
 * 이미지를 assets/items/ 에 넣고 아래처럼 등록하면 이모지 대신 사용된다. (등록하지 않으면 이모지 유지)
 *
 *   childhood_toy: require('@/assets/items/childhood_toy.png'),
 *
 * 프롬프트와 파일명은 docs/image-prompts.md 참고.
 */
export const ITEM_IMAGES: Record<string, ImageSourcePropType | undefined> = {
    childhood_toy: undefined,
    photo_album: undefined,
    silver_key: undefined,
    master_key: undefined,
    acid_solution: undefined,
    memory_piece: undefined,
    torn_letter: undefined,
    research_record: undefined,
};

/** 로그인(타이틀) 화면 배경. 예: require('@/assets/title.png') */
export const TITLE_BACKGROUND: ImageSourcePropType | undefined = undefined;
