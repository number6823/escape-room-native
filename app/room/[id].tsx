import React, { useState, useEffect } from 'react';
import { View, Text, Pressable, Alert, Platform } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { RoomBackdrop } from '@/components/RoomBackdrop';
import { ROOM_BACKGROUNDS, ROOM_IMAGE_MAPS } from '@/constants/roomAssets';
import { KEY_ITEMS } from '@/constants/itemData';
import { InventoryModal } from '@/components/InventoryModal';
import { RoomHotspot } from '@/components/RoomHotspot';
import { ImageHotspots } from '@/components/ImageHotspots';
import { StoryDialog } from '@/components/StoryDialog';
import { RoomHeaderHUD } from '@/components/RoomHeaderHUD';
import { HintModal } from '@/components/HintModal';
import { RoomModalManager } from '@/components/RoomModalManager';
import { EndingModal } from '@/components/EndingModal';

import { ROOM_1_DATA } from '@/constants/room1Data';
import { ROOM_2_DATA } from '@/constants/room2Data';
import { ROOM_3_DATA } from '@/constants/room3Data';
import { ROOM_4_DATA } from '@/constants/room4Data';
import { ROOM_5_DATA } from '@/constants/room5Data';

import { useRoomEngine } from '@/hooks/useRoomEngine';
import { useGameStore } from '@/stores/useGameStore';
import { gameApi, UseHintResponse, GameRecordResponse } from '@/api/gameApi';
import { ModalType } from '@/types/gameType';
import { cn } from '@/utils/cn';

const ROOM_DATA_MAP: Record<number, typeof ROOM_1_DATA> = {
    1: ROOM_1_DATA,
    2: ROOM_2_DATA,
    3: ROOM_3_DATA,
    4: ROOM_4_DATA,
    5: ROOM_5_DATA,
};

// 게임 세션 동안 유지되는 실제 플레이 시작 시각 & 힌트 패널티 누적값
let sessionStartTime: number = Date.now();
let sessionPenaltySeconds: number = 0;

const FALLBACK_HINTS: Record<number, { level: number; content: string; penalty: number }[]> = {
    1: [
        { level: 1, content: '시계가 멈춘 시간에 주목해보세요.', penalty: 30 },
        { level: 2, content: '시계의 시침과 분침이 가리키는 숫자를 확인해보세요.', penalty: 60 },
        { level: 3, content: '시계가 가리키는 시간은 10시 15분(1015)입니다.', penalty: 120 },
    ],
    2: [
        { level: 1, content: '어머니의 편지에 적힌 가족의 일대기 순서를 살펴보세요.', penalty: 30 },
        { level: 2, content: '결혼 ➔ 탄생 ➔ 청년 시절 ➔ 마지막 가족사진 순서로 왼쪽 위부터 놓아 보세요.', penalty: 60 },
        { level: 3, content: '일지 순서대로 정렬한 사진 배열 코드는 1234입니다.', penalty: 120 },
    ],
    3: [
        { level: 1, content: '변색된 연구 일지에 적힌 시약 배합식을 확인하세요.', penalty: 30 },
        { level: 2, content: '적색 2방울, 청색 3방울, 황색 1방울을 넣으면 됩니다.', penalty: 60 },
        { level: 3, content: '배합 코드는 적색·청색·황색 순서로 231입니다.', penalty: 120 },
    ],
    4: [
        { level: 1, content: '어머니의 편지 문맥이 첫 인사부터 자연스럽게 이어지도록 배열하세요.', penalty: 30 },
        { level: 2, content: '“나의 사랑하는 아이야...”로 시작해 “지하 연구실...”로 끝납니다.', penalty: 60 },
        { level: 3, content: '조각의 올바른 연결 순서 코드는 2-4-1-3(2413)입니다.', penalty: 120 },
    ],
    5: [
        { level: 1, content: '단서 [아버지의 마지막 연구 기록]에 적힌 봉인 해제 번호 규칙을 확인하세요.', penalty: 30 },
        { level: 2, content: '1번 방 시계(10시 15분)의 분침이 가리키는 숫자 5와 시침 숫자 10을 이어 적으세요.', penalty: 60 },
        { level: 3, content: '최종 기억 결합 코드는 510입니다.', penalty: 120 },
    ],
};

export default function DynamicRoomScreen() {
    const router = useRouter();
    const { id, gameRecordId } = useLocalSearchParams<{ id: string; gameRecordId?: string }>();
    const currentRoomId = Number(id) || 1;
    const roomConfig = ROOM_DATA_MAP[currentRoomId] || ROOM_1_DATA;
    const activeGameId = Number(gameRecordId) || 10;

    const [unlockNotice, setUnlockNotice] = useState<string | null>(null);
    const [keyNotice, setKeyNotice] = useState<string | null>(null);
    const [isHintModalOpen, setIsHintModalOpen] = useState(false);
    const [isEndingOpen, setIsEndingOpen] = useState(false);
    const [finalRecord, setFinalRecord] = useState<GameRecordResponse | null>(null);
    const [hintData, setHintData] = useState<UseHintResponse | null>(null);
    const [isHintLoading, setIsHintLoading] = useState(false);

    const setIsSolved = useGameStore((state) => state.setIsSolved);
    const setActiveModalState = useGameStore((state) => state.setActiveModal);
    const setScriptStepState = useGameStore((state) => state.setScriptStep);

    // 1번 방 진입 시 세션 타이머 및 패널티 초기화, 이후 방 이동 시에는 유지
    useEffect(() => {
        if (currentRoomId === 1) {
            sessionStartTime = Date.now();
            sessionPenaltySeconds = 0;
        }
        setIsSolved(false);
        setActiveModalState('NONE');
        setScriptStepState(0);
        setUnlockNotice(null);
        setKeyNotice(null);
        setHintData(null);
    }, [currentRoomId]);

    const {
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
    } = useRoomEngine(roomConfig, activeGameId);

    // 풀이 후에도 열쇠/용액을 "사용"해야 다음 방으로 갈 수 있는 방
    const keyRule = KEY_ITEMS[currentRoomId];
    // 배경 그림이 있는 방은 아이콘 대신 그림 속 물건을 누른다
    const imageMap = ROOM_IMAGE_MAPS[currentRoomId];
    const isKeyUsed = keyRule ? usedItems.includes(keyRule.item.id) : true;
    const isLocked = isSolved && !!keyRule && !isKeyUsed;

    // 방별 힌트 호출 및 패널티 누적
    const handleRequestHint = async () => {
        setIsHintLoading(true);
        try {
            const hints = await gameApi.getHints(roomConfig.puzzleId);
            if (hints && hints.length > 0) {
                const res = await gameApi.useHint(hints[0].hintId, activeGameId);
                sessionPenaltySeconds += res.penaltySeconds || 30;
                setHintData(res);
            } else {
                throw new Error('백엔드 힌트 부재 - 폴백 전환');
            }
        } catch {
            const roomHints = FALLBACK_HINTS[currentRoomId] || FALLBACK_HINTS[1];
            const currentLevel = hintData ? Math.min(hintData.hintLevel + 1, 3) : 1;
            const targetHint = roomHints[currentLevel - 1] || roomHints[0];

            // 폴백 힌트 사용 시에도 패널티 시간을 정확히 누적!
            sessionPenaltySeconds += targetHint.penalty;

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

    // 실수로 나가는 것을 막는 확인창 (웹은 confirm, 앱은 Alert)
    const confirmExit = () => {
        const message = '메인 화면으로 나가시겠습니까?';
        if (Platform.OS === 'web') {
            if (typeof window !== 'undefined' && window.confirm(message)) {
                router.replace('/');
            }
            return;
        }
        Alert.alert('나가기', message, [
            { text: '계속 플레이', style: 'cancel' },
            { text: '나가기', style: 'destructive', onPress: () => router.replace('/') },
        ]);
    };

    const handleHotspotPress = (targetModal: ModalType) => {
        setActiveModal(targetModal);
        if (targetModal === 'INSPECT' && !isSolved && scriptStep === 0 && roomConfig.scripts.length > 1) {
            setScriptStep(1);
        }
    };

    // 대화창 터치 시 남은 대사가 있으면 자연스럽게 다음 대사로 진행
    const handleDialogPress = () => {
        if (!isSolved && scriptStep === 0 && roomConfig.scripts.length > 1) {
            setScriptStep(1);
        } else if (isSolved && scriptStep < roomConfig.scripts.length - 1) {
            setScriptStep(scriptStep + 1);
        }
    };

    // 다음 방 이동 및 5번 방 클리어 시 실제 기록/패널티 정산
    const handleNextRoomMove = async () => {
        if (currentRoomId === 1) {
            setUnlockNotice('🧸 [어린 시절의 장난감]을 품에 안고 서재로 이동합니다...');
        } else if (currentRoomId === 2) {
            setUnlockNotice('📔 [오래된 사진첩]을 챙겨 2층 복도로 나아갑니다...');
        } else if (currentRoomId === 3) {
            setUnlockNotice('🧩 [기억의 조각]을 쥔 채 복도 끝 잠긴 방으로 향합니다...');
        } else if (currentRoomId === 4) {
            setUnlockNotice('📄 [찢어진 편지 조각]을 확인하고 지하 연구실로 내려갑니다...');
        } else if (currentRoomId === 5) {
            setUnlockNotice('🔓 기록을 내려놓고 열린 문 너머로 걸어 나갑니다...');
        }

        if (roomConfig.nextRoomId && roomConfig.nextRoomId > 0) {
            setTimeout(() => {
                router.push({
                    pathname: `/room/${roomConfig.nextRoomId}` as never,
                    params: { gameRecordId: String(activeGameId) },
                });
            }, 800);
        } else {
            // 실제 측정된 플레이 소요 시간(초) 계산
            const elapsedPlaySeconds = Math.max(1, Math.floor((Date.now() - sessionStartTime) / 1000));

            try {
                const serverRecord = await gameApi.getGameRecord(activeGameId);
                const finalPlaySec =
                    serverRecord.clearTimeSeconds && serverRecord.clearTimeSeconds > 0
                        ? serverRecord.clearTimeSeconds
                        : elapsedPlaySeconds;
                const finalPenaltySec =
                    serverRecord.penaltySeconds && serverRecord.penaltySeconds > sessionPenaltySeconds
                        ? serverRecord.penaltySeconds
                        : sessionPenaltySeconds;

                setFinalRecord({
                    ...serverRecord,
                    gameRecordId: serverRecord.gameRecordId || activeGameId,
                    clearTimeSeconds: finalPlaySec,
                    penaltySeconds: finalPenaltySec,
                    totalRecordSeconds: finalPlaySec + finalPenaltySec,
                });
            } catch {
                // 서버 통신 실패 시에도 프론트에서 측정한 정확한 시간과 패널티를 표시
                setFinalRecord({
                    gameRecordId: activeGameId,
                    clearTimeSeconds: elapsedPlaySeconds,
                    penaltySeconds: sessionPenaltySeconds,
                    totalRecordSeconds: elapsedPlaySeconds + sessionPenaltySeconds,
                });
            } finally {
                setTimeout(() => {
                    setIsEndingOpen(true);
                }, 600);
            }
        }
    };

    return (
        <View className="flex-1 bg-game-bg items-center justify-center">
            <View className="w-full max-w-[480px] flex-1 relative overflow-hidden bg-game-surface">

                {/* 레이어 1: 방 배경 */}
                <RoomBackdrop
                    roomId={currentRoomId}
                    flicker={candleFlicker}
                    backgroundImage={ROOM_BACKGROUNDS[currentRoomId]}
                />

                {imageMap && (
                    <ImageHotspots
                        imageMap={imageMap}
                        hotspots={roomConfig.hotspots}
                        onPress={handleHotspotPress}
                    />
                )}

                {/* 레이어 2: 인터랙션 메인 화면 */}
                <View className="flex-1 flex-col p-4 z-20" pointerEvents="box-none">

                    {/* 상단 HUD */}
                    <View className="w-full pt-2 min-h-[64px]">
                        <RoomHeaderHUD
                            stage={roomConfig.stageName}
                            title={roomConfig.title}
                            itemCount={inventory.length}
                            onOpenInventory={() => setActiveModal('INVENTORY')}
                            onOpenHint={() => setIsHintModalOpen(true)}
                            onExitGame={confirmExit}
                        />
                    </View>

                    {/* 중앙 핫스팟 탐색 */}
                    <View className="flex-1 relative my-2" pointerEvents="box-none">
                        {!imageMap && roomConfig.hotspots.map((spot) => {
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
                        {isSolved && keyNotice && (
                            <Text className="text-emerald-300 text-xs font-bold text-center">{keyNotice}</Text>
                        )}
                        {isSolved && (
                            <Pressable
                                className={cn(
                                    'py-3 px-4 rounded-xl border items-center shadow-lg w-full active:opacity-90',
                                    isLocked
                                        ? 'bg-amber-950/95 border-amber-500'
                                        : 'bg-emerald-900/95 border-game-success'
                                )}
                                onPress={isLocked ? () => setActiveModal('INVENTORY') : handleNextRoomMove}
                            >
                                <Text className="text-white text-xs font-black tracking-wider text-center">
                                    {isLocked
                                        ? `🔒 ${keyRule.lockedHint} [소지품 열기]`
                                        : (unlockNotice ?? (currentRoomId === 5 ? '🚪 진실을 마주하며 저택을 떠나기 [터치] ➔' : '🚪 다음 방으로 이동하기 [터치] ➔'))}
                                </Text>
                            </Pressable>
                        )}

                        <Pressable onPress={handleDialogPress} className="active:opacity-90">
                            <StoryDialog
                                speaker={roomConfig.scripts[scriptStep]?.speaker || ''}
                                text={roomConfig.scripts[scriptStep]?.text || ''}
                                type={roomConfig.scripts[scriptStep]?.type || 'MEMORY'}
                                index={scriptStep}
                                total={roomConfig.scripts.length}
                            />
                        </Pressable>
                    </View>
                </View>

                {/* 모달 관리자 (inventory={inventory} 전달 완료) */}
                <RoomModalManager
                    roomId={currentRoomId}
                    activeModal={activeModal}
                    inventory={inventory}
                    onClose={() => setActiveModal('NONE')}
                    onSubmitAnswer={submitAnswer}
                    onSolveSuccess={handleSolveSuccess}
                />

                {/* 인벤토리 모달 */}
                <InventoryModal
                    visible={activeModal === 'INVENTORY'}
                    inventory={inventory}
                    usedItemIds={usedItems}
                    usableItemIds={isSolved && keyRule ? [keyRule.item.id] : []}
                    onUseItem={(item) => {
                        consumeItem(item.id);
                        if (keyRule && keyRule.item.id === item.id) setKeyNotice(keyRule.usedMessage);
                        setActiveModal('NONE');
                    }}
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

                {/* 단일 에필로그 & 기록 영수증 모달 */}
                <EndingModal
                    visible={isEndingOpen}
                    gameRecord={finalRecord}
                    onClose={() => setIsEndingOpen(false)}
                />
            </View>
        </View>
    );
}