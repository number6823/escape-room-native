import React, { useState, useEffect } from 'react';
import { View, Text, Pressable, Animated } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

import { InventoryModal } from '@/components/InventoryModal';
import { RoomHotspot } from '@/components/RoomHotspot';
import { StoryDialog } from '@/components/StoryDialog';
import { RoomHeaderHUD } from '@/components/RoomHeaderHUD';
import { HintModal } from '@/components/HintModal';
import { RoomModalManager } from '@/components/RoomModalManager';
import { VIGNETTE_GRADIENT } from '@/constants/gameTheme';
import { ROOM_1_DATA } from '@/constants/room1Data';
import { ROOM_2_DATA } from '@/constants/room2Data';
import { ROOM_3_DATA } from '@/constants/room3Data';
import { ROOM_4_DATA } from '@/constants/room4Data';
import { useRoomEngine } from '@/hooks/useRoomEngine';
import { useGameStore } from '@/stores/useGameStore';
import { gameApi, UseHintResponse } from '@/api/gameApi';
import { cn } from '@/utils/cn';

const ROOM_DATA_MAP: Record<number, typeof ROOM_1_DATA> = {
    1: ROOM_1_DATA,
    2: ROOM_2_DATA,
    3: ROOM_3_DATA,
    4: ROOM_4_DATA,
};

// 방별 백엔드 Seeder 퍼즐 기준 맞춤 힌트 데이터
const FALLBACK_HINTS: Record<number, { level: number; content: string; penalty: number }[]> = {
    1: [
        { level: 1, content: '시계가 멈춘 시간에 주목해보세요.', penalty: 30 },
        { level: 2, content: '시계의 시침과 분침이 가리키는 숫자를 확인해보세요.', penalty: 60 },
        { level: 3, content: '시계가 가리키는 시간은 10시 15분(1015)입니다.', penalty: 120 },
    ],
    2: [
        { level: 1, content: '어머니의 편지에 적힌 가족의 일대기 순서를 살펴보세요.', penalty: 30 },
        { level: 2, content: '사진을 과거 연도순(1975 ➔ 1985 ➔ 1998 ➔ 2010)으로 정렬해 보세요.', penalty: 60 },
        { level: 3, content: '정렬된 사진의 우측 상단 번호를 조합하면 7391입니다.', penalty: 120 },
    ],
    3: [
        { level: 1, content: '단서 [나는 하나가 아니었다]에 적힌 첫 번째~세 번째 기억 순서를 확인하세요.', penalty: 30 },
        { level: 2, content: '어린 날(#4) ➔ 지켜야 한다는 다짐(#8) ➔ 그날 밤 그림자(#2) 순서입니다.', penalty: 60 },
        { level: 3, content: '기억 조각을 순서대로 맞춘 정답 코드는 482입니다.', penalty: 120 },
    ],
    4: [
        { level: 1, content: '어머니의 편지 문맥이 첫 인사부터 자연스럽게 이어지도록 배열하세요.', penalty: 30 },
        { level: 2, content: '“나의 사랑하는 아이야...”로 시작해 “지하 연구실...”로 끝납니다.', penalty: 60 },
        { level: 3, content: '조각의 올바른 연결 순서 코드는 2-4-1-3(2413)입니다.', penalty: 120 },
    ],
};

export default function DynamicRoomScreen() {
    const router = useRouter();
    const { id, gameRecordId } = useLocalSearchParams<{ id: string; gameRecordId?: string }>();
    const currentRoomId = Number(id) || 1;
    const roomConfig = ROOM_DATA_MAP[currentRoomId] || ROOM_1_DATA;
    const activeGameId = Number(gameRecordId) || 10;

    const [unlockNotice, setUnlockNotice] = useState<string | null>(null);
    const [isHintModalOpen, setIsHintModalOpen] = useState(false);
    const [hintData, setHintData] = useState<UseHintResponse | null>(null);
    const [isHintLoading, setIsHintLoading] = useState(false);

    // useGameStore 상태 제어 함수
    const setIsSolved = useGameStore((state) => state.setIsSolved);
    const setActiveModalState = useGameStore((state) => state.setActiveModal);
    const setScriptStepState = useGameStore((state) => state.setScriptStep);

    // 방이 변경될 때: 인벤토리는 유지하고 방 풀이 상태만 초기화!
    useEffect(() => {
        setIsSolved(false);
        setActiveModalState('NONE');
        setScriptStepState(0);
        setUnlockNotice(null);
        setHintData(null);
    }, [currentRoomId]);

    const {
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
    } = useRoomEngine(roomConfig, activeGameId);

    // 방별 정밀 힌트 호출
    const handleRequestHint = async () => {
        setIsHintLoading(true);
        try {
            const hints = await gameApi.getHints(roomConfig.puzzleId);
            if (hints && hints.length > 0) {
                const res = await gameApi.useHint(hints[0].hintId, activeGameId);
                setHintData(res);
            } else {
                throw new Error('백엔드 힌트 부재 - 폴백 전환');
            }
        } catch {
            const roomHints = FALLBACK_HINTS[currentRoomId] || FALLBACK_HINTS[1];
            // 힌트 창을 누를 때마다 레벨이 점진적으로 상승하도록 처리
            const currentLevel = hintData ? Math.min(hintData.hintLevel + 1, 3) : 1;
            const targetHint = roomHints[currentLevel - 1] || roomHints[0];

            setHintData({
                hintId: currentLevel,
                hintLevel: targetHint.level,
                content: targetHint.content,
                penaltySeconds: targetHint.penalty,
            });
        } finally {
            setIsHintLoading(false);
        }
    };

    const handleHotspotPress = (targetModal: 'NONE' | 'INSPECT' | 'PUZZLE' | 'INVENTORY') => {
        setActiveModal(targetModal);
        if (targetModal === 'INSPECT' && !isSolved && scriptStep === 0 && roomConfig.scripts.length > 1) {
            setScriptStep(1);
        }
    };

    const handleDialogPress = () => {
        if (!isSolved && scriptStep === 0 && roomConfig.scripts.length > 1) {
            setScriptStep(1);
        }
    };

    // 다음 방 이동 (소지품 보존)
    const handleNextRoomMove = () => {
        if (currentRoomId === 1) {
            setUnlockNotice('🧸 [어린 시절의 장난감]을 품에 안고 서재로 이동합니다...');
        } else if (currentRoomId === 2) {
            setUnlockNotice('📔 [오래된 사진첩]을 챙겨 2층 복도로 나아갑니다...');
        } else if (currentRoomId === 3) {
            setUnlockNotice('🧩 [기억의 조각]을 쥔 채 복도 끝 잠긴 방으로 향합니다...');
        } else if (currentRoomId === 4) {
            setUnlockNotice('📄 [찢어진 편지 조각]을 확인하고 지하 연구실로 내려갑니다...');
        }

        setTimeout(() => {
            if (roomConfig.nextRoomId && roomConfig.nextRoomId <= 4) {
                router.push({
                    pathname: `/room/${roomConfig.nextRoomId}` as never,
                    params: { gameRecordId: String(activeGameId) },
                });
            } else {
                alert('🚪 4번 방 통과 완료! (5번 방 지하 연구실 연결 준비)');
            }
        }, 800);
    };

    return (
        <View className="flex-1 bg-game-bg items-center justify-center">
            <View className="w-full max-w-[480px] flex-1 relative overflow-hidden bg-game-surface">

                {/* 레이어 1: 방 배경 */}
                <View className="absolute inset-0 overflow-hidden pointer-events-none">
                    <View className="h-[20%] bg-black/80 border-b border-game-borderDark" />
                    <View className="h-[52%] bg-game-wall" />
                    <View className="h-[28%] bg-game-floor border-t-2 border-game-floorBorder" />

                    <Animated.View
                        className="absolute top-[25%] left-[25%] w-64 h-64 rounded-full bg-game-amber/10"
                        style={{ opacity: candleFlicker }}
                    />

                    <LinearGradient
                        colors={VIGNETTE_GRADIENT}
                        className="absolute inset-0"
                        pointerEvents="none"
                    />
                </View>

                {/* 레이어 2: 인터랙션 메인 화면 */}
                <View className="flex-1 flex-col p-4 z-20" pointerEvents="box-none">

                    {/* 상단 HUD */}
                    <View className="w-full pt-2 min-h-[64px]">
                        <RoomHeaderHUD
                            stage={roomConfig.stageName}
                            title={roomConfig.title}
                            itemCount={inventory.length}
                            onOpenInventory={() => setActiveModal('INVENTORY')}
                            onOpenHint={() => {
                                handleRequestHint();
                                setIsHintModalOpen(true);
                            }}
                            onExitGame={() => router.replace('/')}
                        />
                    </View>

                    {/* 중앙 핫스팟 탐색 */}
                    <View className="flex-1 relative my-2" pointerEvents="box-none">
                        {roomConfig.hotspots.map((spot) => {
                            const isTargetSolved = isSolved && spot.targetModal === 'PUZZLE';
                            return (
                                <RoomHotspot
                                    key={spot.id}
                                    topPercent={spot.top}
                                    leftPercent={spot.left}
                                    rightPercent={spot.right}
                                    icon={isTargetSolved ? '📂' : spot.icon}
                                    label={spot.label}
                                    isUnlocked={isTargetSolved}
                                    pulseScale={pulseAnim}
                                    onPress={() => handleHotspotPress(spot.targetModal)}
                                />
                            );
                        })}
                    </View>

                    {/* 하단 제어 & 대화창 */}
                    <View className="w-full pb-2 gap-2">
                        {isSolved && (
                            <Pressable
                                className={cn(
                                    'py-3 px-4 rounded-xl border items-center shadow-lg w-full',
                                    'bg-emerald-900/95 border-game-success active:opacity-90'
                                )}
                                onPress={handleNextRoomMove}
                            >
                                <Text className="text-white text-xs font-black tracking-wider text-center">
                                    {unlockNotice ?? '🚪 다음 방으로 이동하기 [터치] ➔'}
                                </Text>
                            </Pressable>
                        )}

                        <Pressable onPress={handleDialogPress} className="active:opacity-90">
                            <StoryDialog
                                speaker={roomConfig.scripts[scriptStep]?.speaker || ''}
                                text={roomConfig.scripts[scriptStep]?.text || ''}
                                type={roomConfig.scripts[scriptStep]?.type || 'MEMORY'}
                                onComplete={() => {}}
                            />
                        </Pressable>
                    </View>
                </View>

                {/* 모달 관리자 */}
                <RoomModalManager
                    roomId={currentRoomId}
                    activeModal={activeModal}
                    onClose={() => setActiveModal('NONE')}
                    onSubmitAnswer={submitAnswer}
                    onSolveSuccess={handleSolveSuccess}
                />

                {/* 인벤토리 모달 */}
                <InventoryModal
                    visible={activeModal === 'INVENTORY'}
                    inventory={inventory}
                    onClose={() => setActiveModal('NONE')}
                />

                {/* 힌트 모달 */}
                <HintModal
                    visible={isHintModalOpen}
                    hintData={hintData}
                    loading={isHintLoading}
                    onClose={() => setIsHintModalOpen(false)}
                    onRequestHint={handleRequestHint}
                />
            </View>
        </View>
    );
}