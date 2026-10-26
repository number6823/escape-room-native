import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { gameEffects } from '@/utils/gameEffects';
import { cn } from '@/utils/cn';

interface LetterPiece {
    id: string;
    text: string;
}

// 뒤섞인 초기 편지 조각 상태
const INITIAL_PIECES: LetterPiece[] = [
    { id: '1', text: '“그의 뒤틀린 집착은 결국 너를 파괴할 뿐이야.”' },
    { id: '2', text: '“나의 사랑하는 아이야, 아버지의 말을 믿지 마라.”' },
    { id: '3', text: '“지하 연구실의 잠금장치는 너의 기억만이 풀 수 있어.”' },
    { id: '4', text: '“그는 널 치료하는 것이 아니라 가두려 하고 있단다.”' },
];

// 백엔드 PuzzleSeeder 기준 정답: "2413"
const CORRECT_ANSWER = '2413';

interface TornLetterPuzzleProps {
    onSubmitAnswer: (code: string) => Promise<boolean>;
    onSuccess: () => void;
}

export function TornLetterPuzzle({ onSubmitAnswer, onSuccess }: TornLetterPuzzleProps) {
    const [pieces, setPieces] = useState<LetterPiece[]>(INITIAL_PIECES);
    const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
    const [message, setMessage] = useState('편지 조각 2개를 터치해 문맥이 이어지도록 정렬하세요.');
    const [isCleared, setIsCleared] = useState(false);

    const handlePiecePress = async (index: number) => {
        if (isCleared) return;

        if (selectedIdx === null) {
            gameEffects.buttonPress();
            setSelectedIdx(index);
            setMessage(`조각이 선택되었습니다. 맞바꿀 조각을 터치하세요.`);
            return;
        }

        if (selectedIdx === index) {
            gameEffects.buttonPress();
            setSelectedIdx(null);
            setMessage('선택을 취소했습니다.');
            return;
        }

        gameEffects.buttonPress();
        const nextPieces = [...pieces];
        const temp = nextPieces[selectedIdx];
        nextPieces[selectedIdx] = nextPieces[index];
        nextPieces[index] = temp;

        setPieces(nextPieces);
        setSelectedIdx(null);

        // 4개 조각 순서 조합 (정답: "2413")
        const currentCode = nextPieces.map((p) => p.id).join('');
        if (currentCode === CORRECT_ANSWER) {
            const isCorrect = await onSubmitAnswer(currentCode);
            if (isCorrect) {
                gameEffects.unlockSuccess();
                setIsCleared(true);
                setMessage('🔓 편지 복원 성공! [찢어진 편지 조각]을 획득했습니다.');
                setTimeout(() => {
                    onSuccess();
                }, 1300);
            } else {
                gameEffects.accessDenied();
            }
        } else {
            setMessage('문맥이 맞지 않습니다. 편지의 첫머리부터 차례대로 정렬해 보세요.');
        }
    };

    return (
        <View className="w-full max-w-[390px] bg-slate-900 border-2 border-amber-900/80 rounded-2xl p-5 shadow-2xl items-center">
            <View className="flex-row items-center gap-1.5 mb-1">
                <Text className="text-base">{isCleared ? '🔓' : '✉️'}</Text>
                <Text className="text-amber-400 font-black text-sm tracking-wider">
                    찢어진 편지 복원 [어머니의 경고]
                </Text>
            </View>

            <Text
                className={cn(
                    'text-[11px] text-center mb-4 leading-4 font-medium',
                    isCleared ? 'text-emerald-400 font-bold' : 'text-slate-400'
                )}
            >
                {message}
            </Text>

            <View className="w-full gap-2">
                {pieces.map((piece, index) => {
                    const isSelected = selectedIdx === index;

                    return (
                        <Pressable
                            key={piece.id}
                            onPress={() => handlePiecePress(index)}
                            className={cn(
                                'w-full bg-slate-950 border rounded-xl p-3 flex-row items-center justify-between',
                                isSelected
                                    ? 'border-amber-400 bg-amber-950/40'
                                    : 'border-slate-800 active:border-slate-700',
                                isCleared && 'border-emerald-500 bg-emerald-950/30'
                            )}
                        >
                            <Text className="text-slate-200 text-xs font-serif leading-5 flex-1 pr-2">
                                {piece.text}
                            </Text>
                            <View className="bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700">
                                <Text className="text-[10px] text-amber-300 font-mono font-bold">
                                    #{piece.id}
                                </Text>
                            </View>
                        </Pressable>
                    );
                })}
            </View>
        </View>
    );
}