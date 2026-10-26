import { RoomConfig } from '@/types/gameType';

export const ROOM_2_DATA: RoomConfig = {
    roomId: 2,
    stageName: 'STAGE 02',
    title: 'ROOM 2 : 서재',
    puzzleId: 2,
    correctAnswer: '7391',
    nextRoomId: 3,
    hotspots: [
        {
            id: 'desk_bookshelf',
            top: '35%',
            left: '20%',
            icon: '✉️',
            label: '어머니의 편지 조사',
            targetModal: 'INSPECT',
        },
        {
            id: 'family_photo',
            top: '50%',
            left: '65%',
            icon: '🖼️',
            label: '가족사진의 시간',
            targetModal: 'PUZZLE',
        },
    ],
    scripts: [
        // [0] 방 진입 : 가족의 흔적과 기록이 남은 서재
        {
            speaker: '기억의 조각 [서재]',
            text: '어린 시절의 장난감을 쥔 채 서재로 들어섰다. 익숙한 책 냄새 속에 가족의 흔적이 남아 있지만, 정작 내가 기억하는 과거와 이곳의 기록 사이에는 설명할 수 없는 빈틈이 느껴진다.',
            type: 'MEMORY',
        },
        // [1] 어머니의 편지(INSPECT) 조사 시
        {
            speaker: '주인공의 독백',
            text: '"어머니의 편지에 내 어린 시절의 기억이 적혀 있어. 벽에 걸린 서로 다른 시기의 가족사진들을 시간순으로 배열하면 숨겨진 숫자를 찾을 수 있을 거야."',
            type: 'MONOLOGUE',
        },
        // [2] 가족사진의 시간(PUZZLE) 해결 시 : 오래된 사진첩 획득 및 2층 복도 연결
        {
            speaker: '주인공의 독백',
            text: '"철컥! 사진을 시간순으로 맞추자 숫자 [7391]이 드러나며 비밀 칸에서 [오래된 사진첩]이 나왔다. 사진 속 가족은 웃고 있는데... 왜 그날 이후의 기억만 찢겨 나간 것처럼 비어 있는 거지? 2층 복도로 나가보자."',
            type: 'MONOLOGUE',
        },
    ],
};