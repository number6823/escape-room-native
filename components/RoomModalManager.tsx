import React from 'react';
import { View, Text, Pressable, Modal } from 'react-native';

import { AntiqueClock } from '@/components/AntiqueClock';
import { BookInspect } from '@/components/BookInspect';
import { LabNotesInspect } from '@/components/LabNotesInspect';
import { FatherResearchInspect } from '@/components/FatherResearchInspect'; // 👈 4번 방 단서 추가
import { VaultLock } from '@/components/VaultLock';
import { FamilyPhotoPuzzle } from '@/components/FamilyPhotoPuzzle';
import { ChemicalMixPuzzle } from '@/components/ChemicalMixPuzzle';
import { TornLetterPuzzle } from '@/components/TornLetterPuzzle'; // 👈 4번 방 퍼즐 추가
import { InventoryItem } from '@/types/gameType';

interface RoomModalManagerProps {
    roomId: number;
    activeModal: string;
    onClose: () => void;
    onSubmitAnswer: (code: string) => Promise<boolean>;
    onSolveSuccess: (rewardItem?: InventoryItem) => void;
}

export function RoomModalManager({
                                     roomId,
                                     activeModal,
                                     onClose,
                                     onSubmitAnswer,
                                     onSolveSuccess,
                                 }: RoomModalManagerProps) {
    const renderInspect = () => {
        if (roomId === 1) return <AntiqueClock onInspect={() => {}} isInspected={true} />;
        if (roomId === 2) return <BookInspect />;
        if (roomId === 3) return <LabNotesInspect />;
        if (roomId === 4) return <FatherResearchInspect />; // 👈 4번 방 단서
        return null;
    };

    const renderPuzzle = () => {
        if (roomId === 1) {
            return (
                <VaultLock
                    title="멈춰버린 시계 [1015]"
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
        }
        if (roomId === 2) {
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
        }
        if (roomId === 3) {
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
        }
        if (roomId === 4) {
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
        }
        return null;
    };

    return (
        <>
            <Modal visible={activeModal === 'INSPECT'} transparent animationType="fade">
                <View className="flex-1 bg-black/90 items-center justify-center p-4">
                    {renderInspect()}
                    <Pressable
                        className="mt-4 bg-slate-800 px-5 py-2.5 rounded-lg border border-game-border active:opacity-80"
                        onPress={onClose}
                    >
                        <Text className="text-white font-bold text-xs">닫기</Text>
                    </Pressable>
                </View>
            </Modal>

            <Modal visible={activeModal === 'PUZZLE'} transparent animationType="fade">
                <View className="flex-1 bg-black/90 items-center justify-center p-4">
                    {renderPuzzle()}
                    <Pressable
                        className="mt-4 bg-slate-800 px-5 py-2.5 rounded-lg border border-game-border active:opacity-80"
                        onPress={onClose}
                    >
                        <Text className="text-white font-bold text-xs">취소</Text>
                    </Pressable>
                </View>
            </Modal>
        </>
    );
}