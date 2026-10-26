import { RoomConfig } from '@/types/gameType';

export const ROOM_4_DATA: RoomConfig = {
    roomId: 4,
    stageName: 'STAGE 04',
    title: 'ROOM 4 : 잠긴 방',
    puzzleId: 4,
    correctAnswer: '2413',
    nextRoomId: 5,
    hotspots: [
        {
            id: 'father_research',
            top: '32%',
            left: '25%',
            icon: '📑',
            label: '아버지의 실험 기록',
            targetModal: 'INSPECT',
        },
        {
            id: 'torn_letter_puzzle',
            top: '50%',
            left: '65%',
            icon: '✉️',
            label: '찢어진 편지 복원',
            targetModal: 'PUZZLE',
        },
    ],
    scripts: [
        {
            speaker: '기억의 조각 [잠긴 방]',
            text: '2층 복도 끝, 단단히 잠겨 있던 방문을 열고 들어섰다. 먼지 쌓인 책상 위에는 누군가 급하게 찢어버린 종이 조각들과 어지러운 기록들이 널려 있다.',
            type: 'MEMORY',
        },
        {
            speaker: '주인공의 독백',
            text: '"아버지의 일지에 \'정신 상태를 강제로 일치시키기 위한 격리 조치\'라는 섬뜩한 글이 적혀 있어... 그리고 바닥에 찢겨진 어머니의 편지 조각들이 흩어져 있어. 순서대로 복원해야 해."',
            type: 'MONOLOGUE',
        },
        {
            speaker: '주인공의 독백',
            text: '"편지가 이어지며 어머니의 마지막 경고가 드러났다... \'그의 실험은 널 파괴할 뿐이야. 지하 연구실로 내려가지 마라...\' 이제 모든 비밀이 숨겨진 지하 연구실로 내려갈 때다."',
            type: 'MONOLOGUE',
        },
    ],
};