import { RoomConfig } from '@/types/gameType';

export const ROOM_3_DATA: RoomConfig = {
    roomId: 3,
    stageName: 'STAGE 03',
    title: 'ROOM 3 : 지하 화학 실험실',
    puzzleId: 3,
    correctAnswer: '231',
    nextRoomId: 4,
    hotspots: [
        {
            id: 'lab_notes_inspect',
            top: '30%',
            left: '24%',
            icon: '📋',
            label: '변색된 연구 일지',
            targetModal: 'INSPECT',
        },
        {
            id: 'reagent_puzzle',
            top: '52%',
            left: '66%',
            icon: '⚗️',
            label: '시약 합성 장치',
            targetModal: 'PUZZLE',
        },
    ],
    scripts: [
        // [0] 방 진입 시 : 실험의 흔적
        {
            speaker: '기억의 조각 [지하 화학 실험실]',
            text: '계단 아래, 코를 찌르는 유황 냄새. 실험대 위에는 푸른빛 액체와 여러 시약이 놓여 있다. 이곳은 단순한 창고가 아니다. 누군가 오랫동안 실험을 이어 간 흔적이 남아 있다.',
            type: 'MEMORY',
        },
        // [1] 연구 일지(INSPECT) 조사 시
        {
            speaker: '주인공의 독백',
            text: '"변색된 연구 일지... 글자가 번진 페이지가 많지만 배합식만은 또렷해. 적색, 청색, 황색. 방울 수대로 시약 합성 장치에 넣으면 되겠어."',
            type: 'MONOLOGUE',
        },
        // [2] 시약 합성(PUZZLE) 해결 직후 1
        {
            speaker: '주인공의 독백',
            text: '"합성 장치가 작동하고 액체의 색이 변했다. 강한 반응음과 함께 완성된 건 강산성 용액이야. 앞쪽 통로를 막은 녹슨 철창에 쓸 수 있겠어."',
            type: 'MONOLOGUE',
        },
        // [3] 합성 해결 직후 2 : 불길한 예감 (터치 시 진행)
        {
            speaker: '주인공의 독백',
            text: '"그런데 왜 이런 실험실이 가족이 살던 저택 지하에 있는 거지? 이 실험은 누구를 위한 것이었을까... 일지 속 문장들이 내 과거와 이어져 있을 것 같은 불길한 예감이 든다."',
            type: 'MONOLOGUE',
        },
        // [4] 합성 해결 직후 3 : 목적의 변화 (터치 시 진행)
        {
            speaker: '기억의 조각 [결심]',
            text: '이제 이 저택에서 단순히 탈출하는 것만으로는 충분하지 않다. 내가 모르는 과거에 무슨 일이 있었는지 알아내야 한다. 소지품의 [강산성 용액]으로 철창을 열고, 잠긴 방으로 향한다.',
            type: 'MEMORY',
        },
    ],
};
