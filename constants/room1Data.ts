import { RoomConfig } from '@/types/gameType';

export const ROOM_1_DATA: RoomConfig = {
    roomId: 1,
    stageName: 'STAGE 01',
    title: 'ROOM 1 : 입구 / 거실',
    puzzleId: 1, // 백엔드 firstPuzzle ID와 일치
    correctAnswer: '1015',
    nextRoomId: 2,
    hotspots: [
        {
            id: 'clock_1',
            top: '18%',
            left: '38%',
            icon: '🕰️',
            label: '멈춰버린 시계',
            targetModal: 'INSPECT',
        },
        {
            id: 'safe_1',
            top: '52%',
            right: '12%',
            icon: '🔒',
            label: '잠긴 서랍 금고',
            targetModal: 'PUZZLE',
        },
    ],
    scripts: [
        // [0] 방 진입 : 낯섦과 익숙함
        {
            speaker: '기억의 조각 [입구 / 거실]',
            text: '오래된 가족 저택의 거실에서 눈을 떴다. 내가 왜 이곳에 있는지 기억나지 않지만, 가구와 복도, 벽면의 낡은 시계가 이상하리만치 익숙하다.',
            type: 'MEMORY',
        },
        // [1] 멈춰버린 시계(INSPECT) 조사 시
        {
            speaker: '주인공의 독백',
            text: '"거실의 시계는 10시 15분에서 멈춰 있어... 어릴 적 이 시간이 될 때마다 아버지의 방 너머에서 무언가 움직이는 소리가 들렸지. 저 잠긴 서랍과 관련이 있을까?"',
            type: 'MONOLOGUE',
        },
        // [2] 금고(PUZZLE) 해결 시 : 어머니의 흔적 + 어린 시절의 장난감 획득
        {
            speaker: '주인공의 독백',
            text: '철컥! 서랍 안에서 오래된 사진과 어머니의 손글씨, 그리고 [어린 시절의 장난감]이 발견되었다. "너는 잊지 말아야 한다..." 어머니의 글씨를 보자 서재 문 너머의 기억이 나를 부르는 듯하다.',
            type: 'MONOLOGUE',
        },
    ],
};