import { RoomConfig } from '@/types/gameType';

export const ROOM_2_DATA: RoomConfig = {
    roomId: 2,
    stageName: 'STAGE 02',
    title: 'ROOM 2 : 2층 서재',
    puzzleId: 2,
    correctAnswer: '1234',
    nextRoomId: 3,
    hotspots: [
        {
            id: 'book_inspect',
            top: '32%',
            left: '25%',
            icon: '📖',
            label: '가족의 오래된 일지',
            targetModal: 'INSPECT',
        },
        {
            id: 'photo_puzzle',
            top: '48%',
            left: '65%',
            icon: '🖼️',
            label: '벽면의 가족사진',
            targetModal: 'PUZZLE',
        },
    ],
    scripts: [
        // [0] 방 진입 시 : 금지되었던 방
        {
            speaker: '기억의 조각 [2층 서재]',
            text: '무거운 서재 문을 열자 오래된 종이 냄새가 풍겨 온다. 이곳은 어릴 적 항상 잠겨 있어 들어갈 수 없었던 방이었다. 아버지는 왜 늘 이 방의 문을 걸어 잠가 두셨던 걸까.',
            type: 'MEMORY',
        },
        // [1] 오래된 일지(INSPECT) 조사 시
        {
            speaker: '주인공의 독백',
            text: '"책장 구석에 가족의 역사가 적힌 일지가 남아 있어. 결혼과 탄생, 성장, 그리고 마지막 순간까지... 일지에 기록된 시간의 순서를 따라 벽에 걸린 사진들을 바로잡아 보자."',
            type: 'MONOLOGUE',
        },
        // [2] 가족사진(PUZZLE) 해결 직후 1 : 사진 속의 위화감
        {
            speaker: '주인공의 독백',
            text: '"사진을 하나씩 맞춰 갈수록 가족의 과거가 드러난다. 사진 속 가족은 함께 웃고 있지만... 내가 어렴풋이 기억하는 가족의 분위기는 이 모습과 어딘가 다르다."',
            type: 'MONOLOGUE',
        },
        // [3] 가족사진 해결 직후 2 : 기억의 결락 (터치 시 진행)
        {
            speaker: '주인공의 독백',
            text: '"무언가 빠져 있어. 기억나지 않는 사람이 있는 걸까, 아니면 내가 도저히 기억하고 싶지 않은 순간을 스스로 지워버린 걸까."',
            type: 'MONOLOGUE',
        },
        // [4] 가족사진 해결 직후 3 : 비밀 통로 발견 (터치 시 진행)
        {
            speaker: '기억의 조각 [비밀 통로]',
            text: '액자 뒤편의 잠금장치가 풀리며 마스터 열쇠가 떨어졌다. 서재 구석 책장 뒤에는 다른 곳과 미묘하게 다른 흔적이 있다. 마치 누군가 오랫동안 드나들었던 것처럼. 소지품의 [마스터 열쇠]를 써서 확인해 보자.',
            type: 'MEMORY',
        },
    ],
};