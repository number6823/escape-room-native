import { create } from 'zustand';
import { InventoryItem, ModalType } from '@/types/gameType'; // ★ types에서 ModalType 공유

interface GameState {
    inventory: InventoryItem[];
    activeModal: ModalType;
    isSolved: boolean;
    scriptStep: number;

    addItem: (item: InventoryItem) => void;
    removeItem: (itemId: string) => void; // 👈 1. 여기에 추가
    setActiveModal: (modal: ModalType) => void;
    setIsSolved: (solved: boolean) => void;
    setScriptStep: (step: number) => void;
    resetRoomState: () => void;
}

export const useGameStore = create<GameState>((set) => ({
    inventory: [],
    activeModal: 'NONE',
    isSolved: false,
    scriptStep: 0,

    addItem: (item) =>
        set((state) => {
            const exists = state.inventory.some((i) => i.id === item.id);
            if (exists) return state;
            return { inventory: [...state.inventory, item] };
        }),

    // 👈 2. 여기에 추가 (아이템 id가 일치하는 것을 목록에서 제거)
    removeItem: (itemId) =>
        set((state) => ({
            inventory: state.inventory.filter((item) => item.id !== itemId),
        })),

    setActiveModal: (modal) => set({ activeModal: modal }),
    setIsSolved: (solved) => set({ isSolved: solved }),
    setScriptStep: (step) => set({ scriptStep: step }),

    resetRoomState: () =>
        set({
            activeModal: 'NONE',
            isSolved: false,
            scriptStep: 0,
        }),
}));