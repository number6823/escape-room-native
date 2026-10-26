import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { gameEffects } from '@/utils/gameEffects';
import { cn } from '@/utils/cn';

export interface PhotoItem {
    id: string;
    digit: string;
    title: string;
    year: string;
    icon: string;
}

// 초기 뒤섞인 사진 배치 (시간순으로 정렬하면 1975(7) -> 1985(3) -> 1998(9) -> 2010(1) 순서)
const INITIAL_PHOTOS: PhotoItem[] = [
    { id: '3', digit: '9', title: '청년 시절', year: '1998년', icon: '🎓' },
    { id: '1', digit: '7', title: '부모님의 결혼', year: '1975년', icon: '👰🤵' },
    { id: '4', digit: '1', title: '마지막 가족사진', year: '2010년', icon: '🏡' },
    { id: '2', digit: '3', title: '나의 탄생', year: '1985년', icon: '👶' },
];

const CORRECT_ANSWER = '7391';

interface FamilyPhotoPuzzleProps {
    onSubmitAnswer: (code: string) => Promise<boolean>;
    onSuccess: () => void;
}

export function FamilyPhotoPuzzle({ onSubmitAnswer, onSuccess }: FamilyPhotoPuzzleProps) {
    const [photos, setPhotos] = useState<PhotoItem[]>(INITIAL_PHOTOS);
    const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
    const [message, setMessage] = useState<string>('사진 2장을 차례로 터치해 시간 순서대로 정렬하세요.');
    const [isCleared, setIsCleared] = useState(false);

    const handlePhotoPress = async (index: number) => {
        if (isCleared) return;

        // 1. 첫 번째 사진 선택
        if (selectedIdx === null) {
            gameEffects.buttonPress();
            setSelectedIdx(index);
            setMessage(`[${photos[index].title}] 선택됨. 맞바꿀 사진을 터치하세요.`);
            return;
        }

        // 2. 같은 사진 다시 터치 시 선택 취소
        if (selectedIdx === index) {
            gameEffects.buttonPress();
            setSelectedIdx(null);
            setMessage('선택을 취소했습니다.');
            return;
        }

        // 3. 사진 위치 교환 (Swap) 및 조작 효과음
        gameEffects.buttonPress();
        const nextPhotos = [...photos];
        const temp = nextPhotos[selectedIdx];
        nextPhotos[selectedIdx] = nextPhotos[index];
        nextPhotos[index] = temp;

        setPhotos(nextPhotos);
        setSelectedIdx(null);

        // 4. 정렬된 사진들의 모서리 암호 숫자 조합 (예: 7, 3, 9, 1 순서가 되면 '7391')
        const currentAnswerCode = nextPhotos.map((p) => p.digit).join('');

        if (currentAnswerCode === CORRECT_ANSWER) {
            const isCorrect = await onSubmitAnswer(currentAnswerCode);
            if (isCorrect) {
                gameEffects.unlockSuccess();
                setIsCleared(true);
                setMessage('🔓 철컥! 액자가 맞춰지며 홈 뒤에서 [오래된 사진첩]이 떨어졌습니다!');
                setTimeout(() => {
                    onSuccess();
                }, 1300);
            } else {
                gameEffects.accessDenied();
            }
        } else {
            setMessage('순서가 아직 맞지 않습니다. 과거부터 현재 순으로 맞춰보세요.');
        }
    };

    return (
        <View className="w-full max-w-[380px] bg-slate-900 border-2 border-amber-800/80 rounded-2xl p-5 shadow-2xl items-center">
            {/* 타이틀 헤더 */}
            <View className="flex-row items-center gap-1.5 mb-1">
                <Text className="text-base">{isCleared ? '🔓' : '🖼️'}</Text>
                <Text className="text-amber-400 font-black text-sm tracking-widest">
                    가족사진의 시간 [암호 정렬]
                </Text>
            </View>

            {/* 상태 가이드 메시지 */}
            <Text
                className={cn(
                    'text-[11px] text-center mb-4 leading-4 font-medium',
                    isCleared ? 'text-emerald-400 font-bold' : 'text-slate-400'
                )}
            >
                {message}
            </Text>

            {/* 2x2 격자 사진 배치 */}
            <View className="w-full flex-row flex-wrap justify-between gap-y-3">
                {photos.map((photo, index) => {
                    const isSelected = selectedIdx === index;

                    return (
                        <Pressable
                            key={photo.id}
                            onPress={() => handlePhotoPress(index)}
                            className={cn(
                                'w-[48%] bg-slate-950 border-2 rounded-xl p-3 items-center justify-center relative',
                                isSelected
                                    ? 'border-amber-400 bg-amber-950/50'
                                    : 'border-slate-800 active:border-slate-600',
                                isCleared && 'border-emerald-500 bg-emerald-950/40'
                            )}
                        >
                            {/* 모서리에 숨겨진 암호 숫자 표시 */}
                            <View className="absolute top-2 right-2 bg-slate-800/80 border border-slate-700 rounded px-1.5 py-0.5">
                                <Text className="text-[10px] text-amber-300 font-mono font-bold">
                                    #{photo.digit}
                                </Text>
                            </View>

                            <Text className="text-3xl mb-1 mt-1">{photo.icon}</Text>
                            <Text className="text-slate-200 text-xs font-bold text-center">
                                {photo.title}
                            </Text>
                            <Text className="text-amber-500/80 text-[10px] font-mono mt-0.5">
                                {photo.year}
                            </Text>
                        </Pressable>
                    );
                })}
            </View>
        </View>
    );
}