import React, { useEffect, useState } from 'react';
import { View, Text, Pressable, Modal } from 'react-native';
import { CinematicContent } from '@/components/CinematicSequence';
import { EPILOGUE_PAGES } from '@/constants/story';
import { useRouter } from 'expo-router';
import { useGameStore } from '@/stores/useGameStore';
import { GameRecordResponse } from '@/api/gameApi';

interface EndingModalProps {
    visible: boolean;
    gameRecord: GameRecordResponse | null;
    onClose: () => void;
}

// 초 단위 시간을 "00분 00초" 형식으로 포맷팅
function formatSeconds(seconds: number = 0): string {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${String(min).padStart(2, '0')}분 ${String(sec).padStart(2, '0')}초`;
}

export function EndingModal({ visible, gameRecord, onClose }: EndingModalProps) {
    const router = useRouter();
    const resetRoomState = useGameStore((state) => state.resetRoomState);
    const [phase, setPhase] = useState<'story' | 'receipt'>('story');

    // 엔딩이 열릴 때마다 에필로그부터 다시 시작
    useEffect(() => {
        if (visible) setPhase('story');
    }, [visible]);

    const handleExitToTitle = () => {
        resetRoomState();
        onClose();
        router.replace('/');
    };

    // 백엔드 응답 필드 유연 대응 (fallback 계산)
    const playSeconds =
        gameRecord?.clearTimeSeconds ??
        (typeof gameRecord?.playTime === 'number' ? gameRecord.playTime : 0);

    const penaltySec =
        gameRecord?.penaltySeconds ??
        (typeof gameRecord?.penaltyTime === 'number' ? gameRecord.penaltyTime : 0);

    const totalSec =
        gameRecord?.totalRecordSeconds ??
        (playSeconds + penaltySec > 0 ? playSeconds + penaltySec : 0);

    // 1단계: 시네마틱 에필로그 → 2단계: 기록 영수증
    if (phase === 'story') {
        return (
            <Modal visible={visible} animationType="fade" statusBarTranslucent>
                <View style={{ flex: 1, backgroundColor: '#000' }}>
                    <CinematicContent
                        pages={EPILOGUE_PAGES}
                        tone="epilogue"
                        emphasizeLast
                        skippable={false}
                        finishLabel="기록 확인하기 ›"
                        onFinish={() => setPhase('receipt')}
                    />
                </View>
            </Modal>
        );
    }

    return (
        <Modal visible={visible} transparent animationType="fade">
            <View className="flex-1 bg-black/95 items-center justify-center p-4">
                <View className="w-full max-w-[420px] bg-slate-950 border-2 border-indigo-600/80 rounded-2xl p-5 shadow-2xl">

                    {/* 상단 뱃지 & 헤더 */}
                    <View className="items-center mb-3">
                        <View className="bg-indigo-950 border border-indigo-500/80 px-3.5 py-1 rounded-full mb-1.5">
                            <Text className="text-indigo-300 text-[10px] font-mono font-bold tracking-widest">
                                MISSION COMPLETE : 탈출 성공
                            </Text>
                        </View>
                        <Text className="text-slate-100 text-lg font-black text-center tracking-tight">
                            기억의 끝, 진실의 문
                        </Text>
                    </View>

                    {/* 🧾 영수증 스타일 공식 탈출 기록 카드 */}
                    <View className="bg-slate-900 border border-slate-700/80 rounded-xl p-4 mb-3.5 shadow-inner">
                        {/* 영수증 상단 헤더 */}
                        <View className="flex-row items-center justify-between border-b border-dashed border-slate-600 pb-2.5 mb-2.5">
                            <View>
                                <Text className="text-amber-400 font-mono text-xs font-black tracking-wide">
                                    OFFICIAL ESCAPE RECEIPT
                                </Text>
                                <Text className="text-slate-400 font-mono text-[9px] mt-0.5">
                                    GAME RECORD #{gameRecord?.gameRecordId ?? '—'}
                                </Text>
                            </View>
                            <View className="border border-emerald-500/80 bg-emerald-950/60 px-2 py-0.5 rounded">
                                <Text className="text-emerald-400 font-mono text-[10px] font-bold">
                                    CLEARED 🏆
                                </Text>
                            </View>
                        </View>

                        {/* 시간 및 패널티 내역 */}
                        <View className="gap-2">
                            <View className="flex-row justify-between items-center">
                                <Text className="text-slate-400 text-xs">기본 탐색 소요 시간</Text>
                                <Text className="text-slate-200 font-mono text-xs font-semibold">
                                    {formatSeconds(playSeconds)}
                                </Text>
                            </View>

                            <View className="flex-row justify-between items-center">
                                <Text className="text-slate-400 text-xs">힌트 누적 패널티</Text>
                                <Text className="text-rose-400 font-mono text-xs font-semibold">
                                    + {formatSeconds(penaltySec)}
                                </Text>
                            </View>

                            {/* 영수증 절취선/구분선 */}
                            <View className="h-[1px] border-b border-dashed border-slate-600 my-1" />

                            <View className="flex-row justify-between items-center">
                                <Text className="text-indigo-300 font-bold text-xs">최종 공식 인정 기록</Text>
                                <Text className="text-indigo-300 font-mono text-base font-black">
                                    {formatSeconds(totalSec)}
                                </Text>
                            </View>
                        </View>
                    </View>

                    {/* 핵심 시나리오 마무리 질문 */}
                    <Text className="text-indigo-400 text-xs font-bold italic text-center mb-4">
                        &quot;탈출해야 했던 것은 저택이었을까, 아니면 나 자신이었을까?&quot;
                    </Text>

                    {/* 메인 화면 이동 버튼 */}
                    <Pressable
                        onPress={handleExitToTitle}
                        className="w-full py-3.5 bg-indigo-600 rounded-xl items-center active:bg-indigo-500 shadow-lg"
                    >
                        <Text className="text-white text-xs font-black tracking-wider">
                            진실을 마주하고 저택을 떠나기 [메인으로]
                        </Text>
                    </Pressable>
                </View>
            </View>
        </Modal>
    );
}