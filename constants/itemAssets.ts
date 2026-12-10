import { ImageSourcePropType } from 'react-native';

/**
 * 생성형 AI 등으로 만든 아이템 아이콘/타이틀 이미지를 넣는 자리.
 * 이미지를 assets/items/ 에 넣고 아래처럼 등록하면 이모지 대신 사용된다. (등록하지 않으면 이모지 유지)
 *
 *   childhood_toy: require('@/assets/items/childhood_toy.jpg'),
 *
 * 프롬프트와 파일명은 docs/image-prompts.md 참고.
 */
export const ITEM_IMAGES: Record<string, ImageSourcePropType | undefined> = {
    childhood_toy: require('@/assets/items/childhood_toy.jpg'),
    photo_album: require('@/assets/items/photo_album.jpg'),
    silver_key: require('@/assets/items/silver_key.jpg'),
    master_key: require('@/assets/items/master_key.jpg'),
    acid_solution: require('@/assets/items/acid_solution.jpg'),
    memory_piece: require('@/assets/items/memory_piece.jpg'),
    torn_letter: require('@/assets/items/torn_letter.jpg'),
    research_record: require('@/assets/items/research_record.jpg'),
};

/** 로그인(타이틀) 화면 배경. 예: require('@/assets/title.png') */
export const TITLE_BACKGROUND: ImageSourcePropType | undefined = undefined;
