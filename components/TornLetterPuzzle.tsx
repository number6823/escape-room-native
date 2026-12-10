import React, { useState } from 'react';
import { Glyph } from '@/components/Glyph';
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
                setMessage('편지 복원 성공! [찢어진 편지 조각]을 획득했습니다.');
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
        <View className="w-full max-w-[390px] bg-slate-900 border-2 border-amber-900/80 rounded-md p-5 shadow-2xl items-center">
            <View className="flex-row items-center gap-1.5 mb-1">
                <Glyph name={isCleared ? 'lock-open-outline' : 'mail-outline'} size={18} />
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
                            style={{
                                backgroundColor: isCleared ? '#d1fae5' : '#e8dcc0',
                                borderLeftWidth: 4,
                                borderLeftColor: isCleared ? '#10b981' : isSelected ? '#f59e0b' : '#8b6b3a',
                                borderRadius: 4,
                                paddingHorizontal: 14,
                                paddingVertical: 12,
                                transform: [{ rotate: `${(index % 2 === 0 ? -0.6 : 0.6)}deg` }],
                                shadowColor: isSelected ? '#f59e0b' : '#000',
                                shadowOpacity: isSelected ? 0.9 : 0.4,
                                shadowRadius: isSelected ? 8 : 4,
                                shadowOffset: { width: 0, height: 2 },
                                elevation: 4,
                            }}
                        >
                            <Text style={{ color: '#3b2a1a', fontSize: 13, lineHeight: 21, fontStyle: 'italic' }}>
                                {piece.text}
                            </Text>
                        </Pressable>
                    );
                })}
            </View>
        </View>
    );
}