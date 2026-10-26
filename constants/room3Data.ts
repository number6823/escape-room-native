import { RoomConfig } from '@/types/gameType';

export const ROOM_3_DATA: RoomConfig = {
    roomId: 3,
    stageName: 'STAGE 03',
    title: 'ROOM 3 : 2층 복도',
    puzzleId: 3,
    correctAnswer: '482',
    nextRoomId: 4,
    hotspots: [
        {
            id: 'lab_notes',
            top: '38%',
            left: '22%',
            icon: '🪞',
            label: '나는 하나가 아니었다',
            targetModal: 'INSPECT',
        },
        {
            id: 'chemical_mixer',
            top: '52%',
            left: '68%',
            icon: '🧩',
            label: '세 개의 기억 조각',
            targetModal: 'PUZZLE',
        },
    ],
    scripts: [
        {
            speaker: '기억의 조각 [2층 복도]',
            text: '서재를 나와 길고 어두운 2층 복도에 들어섰다. 복도 끝에는 굳게 잠긴 방이 보이고, 벽면과 바닥에는 내 기억과 관련된 낯선 단서들이 흩어져 있다.',
            type: 'MEMORY',
        },
        {
            speaker: '주인공의 독백',
            text: '"기억의 기록 사이에서 나 자신을 서로 다른 여러 모습으로 인식했던 흔적이 남아 있어... 사랑받던 아이, 누군가를 지키려던 마음, 그리고 두려운 그림자. 이 세 개의 기억을 순서대로 맞춰야 해."',
            type: 'MONOLOGUE',
        },
        {
            speaker: '주인공의 독백',
            text: '"철컥! 세 개의 기억을 배열하자 [482] 코드가 맞춰지며 [기억의 조각]을 찾았다. 그리고 복도 끝 [잠긴 방]의 문고리가 풀리는 소리가 들렸다. 저 방 안에 아버지와 어머니에 대한 단서가 있어."',
            type: 'MONOLOGUE',
        },
    ],
};