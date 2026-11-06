import { InventoryItem } from '@/types/gameType';

/** 아이템별 [정밀 조사] 시 드러나는 서사 및 최종 암호(510) 단서 */
export interface ItemClue {
    detail: string;
    clueTag: string;
    /** 5번 방 최종 코드의 몇 번째 자리인지 (코드 메모 표시용) */
    digit?: { order: 0 | 1 | 2; value: string };
}

export const ITEM_CLUES: Record<string, ItemClue> = {
    childhood_toy: {
        detail:
            '낡은 장난감을 뒤집어 보자 밑바닥에 아버지의 필체로 작게 새겨진 메모가 보인다.\n"거실의 시계가 멈춘 시간(10시 15분), 그 분침이 가리키는 눈금의 숫자를 첫 번째로 기억하라."',
        clueTag: '🔍 숨겨진 각인 : 첫 번째 숫자 [ 5 ]',
        digit: { order: 0, value: '5' },
    },
    photo_album: {
        detail:
            '사진첩의 마지막 페이지 가죽 표지 안쪽을 들추자, 바랜 쪽지가 끼워져 있다.\n"모든 악몽이 시작된 시침(10시)의 앞자리 숫자를 두 번째로 기억하라."',
        clueTag: '🔍 숨겨진 기록 : 두 번째 숫자 [ 1 ]',
        digit: { order: 1, value: '1' },
    },
    memory_piece: {
        detail:
            '차가운 기억의 조각을 빛에 비춰 보자 뒷면에 날카롭게 그어진 숫자가 드러난다.\n"모든 악몽이 시작된 시침(10시)의 끝자리 숫자를 세 번째로 기억하라."',
        clueTag: '🔍 숨겨진 흔적 : 세 번째 숫자 [ 0 ]',
        digit: { order: 2, value: '0' },
    },
    torn_letter: {
        detail:
            '복원한 어머니의 편지 뒷면 여백에 연필로 급하게 적은 추신이 남아 있다.\n"아이야, 지하 연구실의 마지막 잠금장치는 네가 되찾은 [장난감 ➔ 사진첩 ➔ 기억의 조각] 속 세 숫자를 순서대로 이어 적으면 열린단다."',
        clueTag: '🔍 어머니의 추신 : 세 숫자의 배열 순서 [ 🧸 ➔ 📔 ➔ 🧩 ]',
    },
    research_record: {
        detail:
            '아버지의 모든 실험 기록과 세 자아의 진실이 담긴 수첩이다. 모든 봉인이 해제되었으니 이제 저택 밖으로 걸어 나갈 수 있다.',
        clueTag: '✨ 최종 기억 통합 완료 [저택 탈출 준비 완료]',
    },
    silver_key: {
        detail:
            '금고 안에서 나온 은색 열쇠. 손잡이에 닳은 홈이 있다. 오래도록 누군가의 손에 쥐어져 있던 것처럼 따뜻한 느낌이 든다.\n2층 서재의 무거운 문과 맞을 것 같다.',
        clueTag: '🗝️ 사용처 : 2층 서재 문',
    },
    master_key: {
        detail:
            '가족사진을 일지 순서대로 맞추자 액자 뒤 숨겨진 칸에서 떨어진 마스터 열쇠. 서재 구석 책장 뒤, 다른 곳과 미묘하게 다른 흔적이 남은 곳이 떠오른다.',
        clueTag: '🗝️ 사용처 : 서재 책장 뒤 비밀 통로',
    },
    acid_solution: {
        detail:
            '연구 일지의 배합식(적색 2, 청색 3, 황색 1)대로 합성한 강산성 용액. 닿는 금속은 서서히 녹아내린다. 지하 통로를 막은 녹슨 철창에 쓸 수 있다.',
        clueTag: '🧪 사용처 : 녹슨 철창의 잠금 부분',
    },
};

/** 방 클리어 후 다음 방으로 가기 위해 "사용"해야 하는 핵심 아이템 */
export interface KeyItemRule {
    item: InventoryItem;
    /** 잠긴 상태에서 이동 버튼에 보이는 안내 */
    lockedHint: string;
    /** 인벤토리 사용 버튼 라벨 */
    useLabel: string;
    /** 사용 직후 보여줄 문구 */
    usedMessage: string;
}

export const KEY_ITEMS: Record<number, KeyItemRule> = {
    1: {
        item: {
            id: 'silver_key',
            name: '은색 열쇠',
            icon: '🗝️',
            desc: '금고에서 나온 열쇠. 서재 문을 열 수 있을 것 같다.',
        },
        lockedHint: '서재 문이 잠겨 있다. 소지품에서 [은색 열쇠]를 사용하자.',
        useLabel: '서재 문에 사용하기',
        usedMessage: '철컥— 서재 문의 잠금이 풀렸다.',
    },
    2: {
        item: {
            id: 'master_key',
            name: '마스터 열쇠',
            icon: '🔑',
            desc: '액자 뒤에 숨겨져 있던 열쇠. 어딘가의 숨겨진 잠금장치와 맞을 것 같다.',
        },
        lockedHint: '책장 뒤 흔적이 마음에 걸린다. 소지품에서 [마스터 열쇠]를 사용하자.',
        useLabel: '비밀 책장에 사용하기',
        usedMessage: '책장이 움직이며 푸른빛이 새어 나오는 지하 통로가 열렸다.',
    },
    3: {
        item: {
            id: 'acid_solution',
            name: '강산성 용액',
            icon: '🧪',
            desc: '배합식대로 합성한 용액. 금속을 부식시킨다.',
        },
        lockedHint: '녹슨 철창이 길을 막고 있다. 소지품에서 [강산성 용액]을 사용하자.',
        useLabel: '철창에 사용하기',
        usedMessage: '금속이 서서히 부식되며 철창이 열렸다.',
    },
};
