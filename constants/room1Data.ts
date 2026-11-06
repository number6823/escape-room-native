import { RoomConfig } from '@/types/gameType';

export const ROOM_1_DATA: RoomConfig = {
    roomId: 1,
    stageName: 'STAGE 01',
    title: 'ROOM 1 : 오래된 거실',
    puzzleId: 1,
    correctAnswer: '1015',
    nextRoomId: 2,
    hotspots: [
        {
            id: 'clock_inspect',
            top: '28%',
            left: '22%',
            icon: '🕰️',
            label: '멈춰버린 괘종시계',
            targetModal: 'INSPECT',
        },
        {
            id: 'vault_puzzle',
            top: '55%',
            left: '68%',
            icon: '🔒',
            label: '서랍 속 잠긴 금고',
            targetModal: 'PUZZLE',
        },
    ],
    scripts: [
        // [0] 방 진입 시 : 낯익은 악몽
        {
            speaker: '기억의 조각 [오래된 거실]',
            text: '눈을 뜬 곳은 어둡고 낡은 저택이었다. 내가 누구인지, 왜 이곳에 있는지 떠오르지 않는다. 처음 보는 집이라 생각했지만, 몸은 이미 이곳의 구조를 아는 것처럼 익숙하게 움직인다.',
            type: 'MEMORY',
        },
        // [1] 괘종시계(INSPECT) 조사 시 : 태엽 소리의 기억
        {
            speaker: '주인공의 독백',
            text: '"시계 바늘이 10시 15분에서 멈춰 있어... 문득 오래전 기억이 스친다. 어릴 적 이 시간이 되면 아버지의 방에서 규칙적으로 태엽을 감는 소리가 들렸던 것 같아."',
            type: 'MONOLOGUE',
        },
        // [2] 금고(PUZZLE) 해결 직후 1 : 익숙함과 공백
        {
            speaker: '주인공의 독백',
            text: '"시계의 시간을 맞추자 금고가 열렸다. 안에는 어릴 적 손길이 닿은 물건과 바랜 사진, 그리고 서재 열쇠가 들어 있다. 사진 속 사람들은 묘하게 익숙한데... 정작 내 모습은 기억나지 않는다."',
            type: 'MONOLOGUE',
        },
        // [3] 금고 해결 직후 2 : 환청 복선 (터치 시 진행)
        {
            speaker: '낯익은 목소리',
            text: '"너는 잊지 말아야 한다..."',
            type: 'MEMORY',
        },
        // [4] 금고 해결 직후 3 : 서재로의 이동 (터치 시 진행)
        {
            speaker: '주인공의 독백',
            text: '"방금 들린 건 누구의 목소리였을까. 나에게 무언가를 기억하라고 당부하던 다정한 목소리... 분명 알고 있던 사람인데 얼굴이 떠오르지 않는다. 열쇠를 챙겨 2층 서재로 가보자."',
            type: 'MONOLOGUE',
        },
    ],
};