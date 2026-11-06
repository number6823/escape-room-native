import React, { useEffect, useState } from 'react';
import { View, Text, Pressable, Modal, ScrollView } from 'react-native';
import { InventoryPanel } from '@/components/InventoryModal';

// 1~5번 방 단서(INSPECT) 컴포넌트
import { AntiqueClock } from '@/components/AntiqueClock';
import { BookInspect } from '@/components/BookInspect';
import { LabNotesInspect } from '@/components/LabNotesInspect';
import { FatherResearchInspect } from '@/components/FatherResearchInspect';

// 1~5번 방 퍼즐(PUZZLE) 컴포넌트
import { VaultLock } from '@/components/VaultLock';
import { FamilyPhotoPuzzle } from '@/components/FamilyPhotoPuzzle';
import { ChemicalMixPuzzle } from '@/components/ChemicalMixPuzzle';
import { TornLetterPuzzle } from '@/components/TornLetterPuzzle';
import { MemoryCombinePuzzle } from '@/components/MemoryCombinePuzzle'; // 5번 방 퍼즐

import { InventoryItem } from '@/types/gameType';
import {ResearchInspect} from "@/components/ResearchInsepect";

interface RoomModalManagerProps {
    roomId: number;
    activeModal: string;
    inventory: InventoryItem[]; // 👈 인벤토리 목록 프롭스 추가
    onClose: () => void;
    onSubmitAnswer: (code: string) => Promise<boolean>;
    onSolveSuccess: (rewardItem?: InventoryItem) => void;
}

export function RoomModalManager({
                                     roomId,
                                     activeModal,
                                     inventory, // 👈 인벤토리 비구조화 할당
                                     onClose,
                                     onSubmitAnswer,
                                     onSolveSuccess,
                                 }: RoomModalManagerProps) {
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    // 퍼즐 모달이 닫히면 시트도 함께 닫는다
    useEffect(() => {
        if (activeModal !== 'PUZZLE') setIsDrawerOpen(false);
    }, [activeModal]);

    // 방 번호(roomId)에 따른 단서 화면 분기
    const renderInspect = () => {
        switch (roomId) {
            case 1:
                return <AntiqueClock onInspect={() => {}} isInspected={true} />;
            case 2:
                return <BookInspect />;
            case 3:
                return <LabNotesInspect />;
            case 4:
                return <FatherResearchInspect />;
            case 5:
                return <ResearchInspect />;
            default:
                return null;
        }
    };

    // 방 번호(roomId)에 따른 퍼즐 화면 및 클리어 보상 분기
    const renderPuzzle = () => {
        switch (roomId) {
            case 1:
                return (
                    <VaultLock
                        title="서랍 속 잠긴 금고"
                        onUnlockAttempt={onSubmitAnswer}
                        onSuccessAnimationEnd={() => {
                            onSolveSuccess({
                                id: 'childhood_toy',
                                name: '어린 시절의 장난감',
                                icon: '🧸',
                                desc: '주인공의 어린 시절을 떠올리게 하는 오래된 물건이다.',
                            });
                            onClose();
                        }}
                    />
                );
            case 2:
                return (
                    <FamilyPhotoPuzzle
                        onSubmitAnswer={onSubmitAnswer}
                        onSuccess={() => {
                            onSolveSuccess({
                                id: 'photo_album',
                                name: '오래된 사진첩',
                                icon: '📔',
                                desc: '가족의 모습을 기록한 오래된 사진첩이다.',
                            });
                            onClose();
                        }}
                    />
                );
            case 3:
                return (
                    <ChemicalMixPuzzle
                        onSubmitAnswer={onSubmitAnswer}
                        onSuccess={() => {
                            onSolveSuccess({
                                id: 'memory_piece',
                                name: '기억의 조각',
                                icon: '🧩',
                                desc: '기억과 관련된 기록이 남아 있는 작은 물건이다.',
                            });
                            onClose();
                        }}
                    />
                );
            case 4:
                return (
                    <TornLetterPuzzle
                        onSubmitAnswer={onSubmitAnswer}
                        onSuccess={() => {
                            onSolveSuccess({
                                id: 'torn_letter',
                                name: '찢어진 편지 조각',
                                icon: '📄',
                                desc: '복원된 어머니의 경고 편지 일부다.',
                            });
                            onClose();
                        }}
                    />
                );
            case 5:
                return (
                    <MemoryCombinePuzzle
                        inventory={inventory} // 👈 5번 방 퍼즐에 인벤토리 전달 완비
                        onSubmitAnswer={onSubmitAnswer}
                        onSuccess={() => {
                            // 5번 방 최종 퍼즐 성공 시 '연구 기록 수첩' 수여
                            onSolveSuccess({
                                id: 'research_record',
                                name: '연구 기록 수첩',
                                icon: '📓',
                                desc: '가족의 실험과 관련된 기록이 남아 있는 수첩이다.',
                            });
                            onClose();
                        }}
                    />
                );
            default:
                return null;
        }
    };

    return (
        <>
            {/* 단서 조사(INSPECT) 공통 모달 래퍼 */}
            <Modal visible={activeModal === 'INSPECT'} transparent animationType="fade">
                <View className="flex-1 bg-black/90">
                    <ScrollView
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{
                            flexGrow: 1,
                            alignItems: 'center',
                            justifyContent: 'center',
                            paddingHorizontal: 16,
                            paddingVertical: 32,
                        }}
                    >
                        {renderInspect()}
                        <Pressable
                            className="mt-4 bg-slate-800 px-5 py-2.5 rounded-lg border border-game-border active:opacity-80"
                            onPress={onClose}
                        >
                            <Text className="text-white font-bold text-xs">닫기</Text>
                        </Pressable>
                    </ScrollView>
                </View>
            </Modal>

            {/* 퍼즐 풀이(PUZZLE) 공통 모달 래퍼 */}
            <Modal
                visible={activeModal === 'PUZZLE'}
                transparent
                animationType="fade"
                onRequestClose={() => (isDrawerOpen ? setIsDrawerOpen(false) : onClose())}
            >
                <View className="flex-1 bg-black/90">
                  <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{
                        flexGrow: 1,
                        alignItems: 'center',
                        justifyContent: 'center',
                        paddingHorizontal: 16,
                        paddingVertical: 32,
                    }}
                  >
                    {renderPuzzle()}
                    <View className="flex-row gap-3 mt-4">
                        <Pressable
                            className="bg-amber-950/80 px-5 py-2.5 rounded-lg border border-amber-600 active:opacity-80"
                            onPress={() => setIsDrawerOpen(true)}
                        >
                            <Text className="text-amber-300 font-bold text-xs">🎒 소지품 확인 ({inventory.length})</Text>
                        </Pressable>
                        <Pressable
                            className="bg-slate-800 px-5 py-2.5 rounded-lg border border-game-border active:opacity-80"
                            onPress={onClose}
                        >
                            <Text className="text-white font-bold text-xs">취소</Text>
                        </Pressable>
                    </View>
                  </ScrollView>

                    {/* 퍼즐을 닫지 않고 단서를 볼 수 있는 하단 시트 (같은 Modal 안에서 렌더) */}
                    {isDrawerOpen && (
                        <View
                            style={{ position: 'absolute', left: 0, right: 0, bottom: 0, top: 0, justifyContent: 'flex-end' }}
                        >
                            <Pressable
                                style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.6)' }}
                                onPress={() => setIsDrawerOpen(false)}
                            />
                            <View style={{ alignItems: 'center', padding: 12, paddingBottom: 20 }}>
                                <InventoryPanel
                                    compact
                                    inventory={inventory}
                                    onClose={() => setIsDrawerOpen(false)}
                                />
                            </View>
                        </View>
                    )}
                </View>
            </Modal>
        </>
    );
}