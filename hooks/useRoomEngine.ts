import { useRef, useEffect } from 'react';
import { Animated, Platform } from 'react-native';
import { RoomConfig, InventoryItem } from '@/types/gameType';
import { useGameStore } from '@/stores/useGameStore';
import { gameApi } from '@/api/gameApi';
import { KEY_ITEMS } from '@/constants/itemData';

export function useRoomEngine(config: RoomConfig, gameRecordId: number) {
    const {
        inventory,
        activeModal,
        isSolved,
        scriptStep,
        usedItems,
        consumeItem,
        addItem,
        setActiveModal,
        setIsSolved,
        setScriptStep,
    } = useGameStore();

    const pulseAnim = useRef(new Animated.Value(1)).current;
    const candleFlicker = useRef(new Animated.Value(0.8)).current;

    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, {
                    toValue: 1.25,
                    duration: 900,
                    useNativeDriver: Platform.OS !== 'web',
                }),
                Animated.timing(pulseAnim, {
                    toValue: 1,
                    duration: 900,
                    useNativeDriver: Platform.OS !== 'web',
                }),
            ])
        ).start();

        Animated.loop(
            Animated.sequence([
                Animated.timing(candleFlicker, {
                    toValue: 1,
                    duration: 1200,
                    useNativeDriver: Platform.OS !== 'web',
                }),
                Animated.timing(candleFlicker, {
                    toValue: 0.7,
                    duration: 800,
                    useNativeDriver: Platform.OS !== 'web',
                }),
            ])
        ).start();
    }, [pulseAnim, candleFlicker]);

    // 백엔드 PuzzleController: POST /rooms/{roomId}/puzzles/{puzzleId}/solve?gameRecordId={id}
    const submitAnswer = async (code: string): Promise<boolean> => {
        try {
            const res = await gameApi.solvePuzzle(config.roomId, config.puzzleId, gameRecordId, code);
            return res.solved;
        } catch {
            // 백엔드 미응답 시 로컬 검증 폴백
            return code === config.correctAnswer;
        }
    };

    const handleSolveSuccess = (rewardItem?: InventoryItem) => {
        setIsSolved(true);
        // 풀이 직후 중간 대사([2]~)부터 순서대로 보여 준다 (이전엔 마지막 대사로 점프해 누락됨)
        setScriptStep(Math.min(2, Math.max(0, config.scripts.length - 1)));

        if (rewardItem) {
            addItem(rewardItem);
        }
        // 다음 방으로 가려면 "사용"해야 하는 핵심 아이템(열쇠/용액)도 함께 지급
        const keyRule = KEY_ITEMS[config.roomId];
        if (keyRule) {
            addItem(keyRule.item);
        }

        setTimeout(() => setActiveModal('NONE'), 1200);
    };

    return {
        scriptStep,
        setScriptStep,
        activeModal,
        setActiveModal,
        isSolved,
        inventory,
        usedItems,
        consumeItem,
        pulseAnim,
        candleFlicker,
        submitAnswer,
        handleSolveSuccess,
    };
}