import { RoomConfig } from '@/types/gameType';

export const ROOM_5_DATA: RoomConfig = {
    roomId: 5,
    stageName: 'STAGE 05',
    title: 'ROOM 5 : 지하 연구실',
    puzzleId: 5,
    correctAnswer: '510',
    nextRoomId: 0,
    hotspots: [
        {
            id: 'research_record_inspect',
            top: '30%',
            left: '22%',
            icon: '📓',
            label: '남겨진 연구 기록물',
            targetModal: 'INSPECT',
        },
        {
            id: 'memory_combine_puzzle',
            top: '52%',
            left: '68%',
            icon: '🗝️',
            label: '흩어진 기억의 결합',
            targetModal: 'PUZZLE',
        },
    ],
    scripts: [
        // [0] 방 진입 시
        {
            speaker: '기억의 조각 [지하 연구실]',
            text: '앞서 지나온 화학 실험실 너머, 가장 깊숙한 마지막 공간에 도착했다. 벽면 가득 나를 관찰한 기록물과 오래된 실험 자료들이 차갑게 놓여 있다.',
            type: 'MEMORY',
        },
        // [1] 연구 기록물(INSPECT) 조사 시
        {
            speaker: '주인공의 독백',
            text: '"멈춰버린 시계, 가족사진, 서재의 일지, 그리고 어머니의 찢어진 편지... 모든 것이 이곳을 가리키고 있었어. 이제 흩어진 기억들을 하나로 마주해야 해."',
            type: 'MONOLOGUE',
        },
        // [2] 퍼즐 해결 직후 1 : 진실의 직면 (터치 시 [3]으로 진행)
        {
            speaker: '주인공의 독백',
            text: '"어머니의 죽음은 사고도, 외부의 낯선 자 때문도 아니었다... 아버지의 실험으로부터 어머니를 지키려던 내 보호 본능이 뒤틀려, 결국 돌이킬 수 없는 비극을 만들었던 거야."',
            type: 'MONOLOGUE',
        },
        // [3] 퍼즐 해결 직후 2 : 세 자아의 통합 (터치 시 [4]로 진행)
        {
            speaker: '주인공의 독백',
            text: '"어머니를 사랑했던 아이, 가족을 지키려던 보호자, 그리고 그날 밤의 살인자... 별개라고 믿었던 그 존재들은 타인이 아니라 모두 나 자신의 일부였다."',
            type: 'MONOLOGUE',
        },
        // [4] 퍼즐 해결 직후 3 : 수용과 마지막 문
        {
            speaker: '기억의 조각 [마지막 문]',
            text: '고통이 사라지지는 않는다. 하지만 이제 내가 누구인지, 이곳에서 무슨 일이 있었는지 안다. 조용히 연구 기록을 내려놓자, 저택 밖으로 향하는 마지막 문이 열린다.',
            type: 'MEMORY',
        },
    ],
};