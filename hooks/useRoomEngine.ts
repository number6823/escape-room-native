import { useRef, useEffect } from 'react';
import { Animated, Platform } from 'react-native';
import { RoomConfig, InventoryItem } from '@/types/gameType';
import { useGameStore } from '@/stores/useGameStore';
import { gameApi } from '@/api/gameApi';

export function useRoomEngine(config: RoomConfig, gameRecordId: number) {
    const {
        inventory,
        activeModal,
        isSolved,
        scriptStep,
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
        // 정상적인 수식 복구
        setScriptStep(Math.max(0, config.scripts.length - 1));

        if (rewardItem) {
            addItem(rewardItem);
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
        pulseAnim,
        candleFlicker,
        submitAnswer,
        handleSolveSuccess,
    };
}