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
            id: 'father_research_inspect',
            top: '30%',
            left: '22%',
            icon: '🗂️',
            label: '서랍 속 실험 경위서',
            targetModal: 'INSPECT',
        },
        {
            id: 'torn_letter_puzzle',
            top: '52%',
            left: '68%',
            icon: '✉️',
            label: '찢어진 어머니의 편지',
            targetModal: 'PUZZLE',
        },
    ],
    scripts: [
        // [0] 방 진입 시 : 적막한 방과 편지 조각
        {
            speaker: '기억의 조각 [잠긴 방]',
            text: '녹슨 철창을 지나 도착한 방은 다른 곳보다 더욱 적막하다. 오랫동안 정리되지 않은 물건들과 서랍, 낡은 기록들 사이로, 책상 위에 어지럽게 흩어진 찢어진 편지 조각들이 눈에 들어온다.',
            type: 'MEMORY',
        },
        // [1] 실험 경위서(INSPECT) 조사 시
        {
            speaker: '주인공의 독백',
            text: '"편지의 필체가 너무나 익숙하다... 어머니가 남기신 글씨야. 알아차리는 순간 가슴 한구석에서 강한 불안감이 밀려온다. 찢어진 조각들을 원래의 문장으로 복원해야 해."',
            type: 'MONOLOGUE',
        },
        // [2] 편지 복원(PUZZLE) 해결 직후 1 : 아버지의 실험과 어머니의 두려움
        {
            speaker: '주인공의 독백',
            text: '"흩어져 있던 문장이 하나로 이어졌다. 아버지는 내 정신을 하나로 되돌린다는 명목으로 실험을 강행하셨고, 어머니는 그것이 나를 온전히 이해하는 방법이 아니라며 두려워하고 계셨어."',
            type: 'MONOLOGUE',
        },
        // [3] 편지 복원 해결 직후 2 : 1번 방 복선 회수 (터치 시 진행)
        {
            speaker: '주인공의 독백',
            text: '"거실에서 들렸던 \'너는 잊지 말아야 한다\'라는 목소리... 그건 단순한 추억이나 환청이 아니었어. 아버지로부터 나를 지키려 했던 어머니의 마지막 당부였던 거야."',
            type: 'MONOLOGUE',
        },
        // [4] 편지 복원 해결 직후 3 : 지하 연구실로 향하기 전 (터치 시 진행)
        {
            speaker: '기억의 조각 [마지막 계단]',
            text: '하지만 아직 가장 중요한 사실을 모른다. 어머니에게 정확히 무슨 일이 일어났는지, 왜 나는 그 순간을 기억하지 못하는지. 모든 진실이 잠든 지하 연구실로 내려간다.',
            type: 'MEMORY',
        },
    ],
};