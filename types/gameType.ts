import { type DimensionValue } from 'react-native';

// 1. 방 안에서 열 수 있는 모든 모달 창 규격
export type ModalType = 'NONE' | 'INSPECT' | 'PUZZLE' | 'INVENTORY' | 'CUSTOM';

export type SpeakerType = 'MONOLOGUE' | 'CLUE' | 'MEMORY' | 'FLASHBACK';

export interface ScriptItem {
    speaker: string;
    text: string;
    type: SpeakerType;
}

export interface InventoryItem {
    id: string;
    name: string;
    icon: string;
    desc: string;
}

export interface HotspotData {
    id: string;
    top: DimensionValue;
    left?: DimensionValue;
    right?: DimensionValue;
    icon: string;
    label: string;
    // ★ 위에서 정의한 ModalType과 1:1로 일치시킴
    targetModal: ModalType;
}

export interface RoomConfig {
    roomId: number;
    stageName: string;
    title: string;
    puzzleId: number;
    correctAnswer: string;
    nextRoomId: number | null;
    scripts: ScriptItem[];
    hotspots: HotspotData[];
}