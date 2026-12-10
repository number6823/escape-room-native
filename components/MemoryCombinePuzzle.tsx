import React, { useState } from 'react';
import { Glyph } from '@/components/Glyph';
import { View, Text, Pressable } from 'react-native';
import { gameEffects } from '@/utils/gameEffects';
import { cn } from '@/utils/cn';
import { ItemIcon } from '@/components/ItemIcon';
import { InventoryItem } from '@/types/gameType';

interface MemoryCombinePuzzleProps {
    inventory: InventoryItem[]; // 👈 인벤토리 목록 전달 받기
    onSubmitAnswer: (code: string) => Promise<boolean>;
    onSuccess: () => void;
}

export function MemoryCombinePuzzle({ inventory, onSubmitAnswer, onSuccess }: MemoryCombinePuzzleProps) {
    const [inputCode, setInputCode] = useState('');
    const [message, setMessage] = useState('아래 [소지품 확인]의 단서 노트에서 숫자를 모아 3자리 코드를 입력하세요.');
    const [isCleared, setIsCleared] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // 인벤토리에 핵심 아이템 4종이 모두 있는지 확인
    const hasToy = inventory.some((i) => i.id === 'childhood_toy');
    const hasPhoto = inventory.some((i) => i.id === 'photo_album');
    const hasPiece = inventory.some((i) => i.id === 'memory_piece');
    const hasLetter = inventory.some((i) => i.id === 'torn_letter');

    // 키패드 숫자 입력 핸들러
    const handleDigitPress = (digit: string) => {
        if (isCleared || isSubmitting || inputCode.length >= 3) return;
        gameEffects.buttonPress();
        setInputCode((prev) => prev + digit);
    };

    // 마지막 한 자리 삭제 핸들러
    const handleDelete = () => {
        if (isCleared || isSubmitting) return;
        gameEffects.buttonPress();
        setInputCode((prev) => prev.slice(0, -1));
    };

    // 정답 제출 핸들러
    const handleExecute = async () => {
        if (isCleared || isSubmitting) return;

        if (inputCode.length !== 3) {
            setMessage('3자리 코드를 모두 입력해야 합니다.');
            return;
        }

        setIsSubmitting(true);
        try {
            const isCorrect = await onSubmitAnswer(inputCode);

            if (isCorrect) {
                gameEffects.unlockSuccess();
                setIsCleared(true);
                setMessage('기억 결합 완료! 최종 봉인이 해제되었습니다.');
                setTimeout(() => {
                    onSuccess();
                }, 1300);
            } else {
                gameEffects.accessDenied();
                setMessage('코드가 일치하지 않습니다. 소지품을 다시 정밀 조사하세요.');
                setInputCode('');
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <View className="w-full max-w-[370px] bg-slate-900 border-2 border-indigo-500 rounded-md p-5 shadow-2xl items-center">
            {/* 타이틀 헤더 */}
            <View className="flex-row items-center gap-1.5 mb-1">
                <Glyph name={isCleared ? 'lock-open-outline' : 'flash-outline'} size={18} color="#a5b4fc" />
                <Text className="text-indigo-400 font-black text-sm tracking-wider">
                    중앙 제어 장치 : 기억의 결합
                </Text>
            </View>

            {/* 상태 및 안내 메시지 */}
            <Text
                className={cn(
                    'text-[11px] text-center mb-3 leading-4 font-medium',
                    isCleared ? 'text-emerald-400 font-bold' : 'text-slate-400'
                )}
            >
                {message}
            </Text>

            {/* 수집된 기억 아이템 4종 공명 슬롯 (보유 여부에 따라 시각적 활성화) */}
            <View className="w-full flex-row justify-between mb-4 bg-slate-950 p-2.5 rounded-md border border-indigo-950">
                <View className={cn('items-center', hasToy ? 'opacity-100' : 'opacity-30')}>
                    <ItemIcon id="childhood_toy" fallback="🧸" size={26} />
                    <Text className="text-[9px] text-amber-400 mt-0.5">유년의 장난감</Text>
                </View>
                <View className={cn('items-center', hasPhoto ? 'opacity-100' : 'opacity-30')}>
                    <ItemIcon id="photo_album" fallback="📔" size={26} />
                    <Text className="text-[9px] text-amber-400 mt-0.5">오래된 사진첩</Text>
                </View>
                <View className={cn('items-center', hasPiece ? 'opacity-100' : 'opacity-30')}>
                    <ItemIcon id="memory_piece" fallback="🧩" size={26} />
                    <Text className="text-[9px] text-cyan-400 mt-0.5">기억의 조각</Text>
                </View>
                <View className={cn('items-center', hasLetter ? 'opacity-100' : 'opacity-30')}>
                    <ItemIcon id="torn_letter" fallback="📄" size={26} />
                    <Text className="text-[9px] text-rose-400 mt-0.5">어머니의 편지</Text>
                </View>
            </View>

            {/* 입력 디스플레이 (3자리 고정) */}
            <View className="w-full bg-black/80 border-2 border-indigo-700/80 rounded-md py-3 px-4 mb-4 items-center">
                <Text className="text-indigo-300 font-mono text-3xl font-black tracking-[14px]">
                    {inputCode.padEnd(3, '—')}
                </Text>
            </View>

            {/* 가상 텐키 키패드 */}
            <View className="w-full gap-2">
                <View className="flex-row gap-2">
                    {['1', '2', '3'].map((d) => (
                        <Pressable
                            key={d}
                            disabled={isCleared || isSubmitting}
                            onPress={() => handleDigitPress(d)}
                            className="flex-1 py-2.5 bg-slate-800 rounded-lg items-center active:bg-slate-700"
                        >
                            <Text className="text-white text-base font-bold">{d}</Text>
                        </Pressable>
                    ))}
                </View>
                <View className="flex-row gap-2">
                    {['4', '5', '6'].map((d) => (
                        <Pressable
                            key={d}
                            disabled={isCleared || isSubmitting}
                            onPress={() => handleDigitPress(d)}
                            className="flex-1 py-2.5 bg-slate-800 rounded-lg items-center active:bg-slate-700"
                        >
                            <Text className="text-white text-base font-bold">{d}</Text>
                        </Pressable>
                    ))}
                </View>
                <View className="flex-row gap-2">
                    {['7', '8', '9'].map((d) => (
                        <Pressable
                            key={d}
                            disabled={isCleared || isSubmitting}
                            onPress={() => handleDigitPress(d)}
                            className="flex-1 py-2.5 bg-slate-800 rounded-lg items-center active:bg-slate-700"
                        >
                            <Text className="text-white text-base font-bold">{d}</Text>
                        </Pressable>
                    ))}
                </View>
                <View className="flex-row gap-2">
                    <Pressable
                        disabled={isCleared || isSubmitting}
                        onPress={handleDelete}
                        className="flex-1 py-2.5 bg-rose-950/80 rounded-lg items-center active:bg-rose-900"
                    >
                        <Text className="text-rose-300 font-bold text-xs">지우기</Text>
                    </Pressable>
                    <Pressable
                        disabled={isCleared || isSubmitting}
                        onPress={() => handleDigitPress('0')}
                        className="flex-1 py-2.5 bg-slate-800 rounded-lg items-center active:bg-slate-700"
                    >
                        <Text className="text-white text-base font-bold">0</Text>
                    </Pressable>
                    <Pressable
                        disabled={isCleared || isSubmitting}
                        onPress={handleExecute}
                        className={cn(
                            'flex-1 py-2.5 rounded-lg items-center',
                            isCleared ? 'bg-emerald-600' : 'bg-indigo-600 active:bg-indigo-500'
                        )}
                    >
                        <Text className="text-white font-black text-xs">
                            {isCleared ? '성공' : '실행'}
                        </Text>
                    </Pressable>
                </View>
            </View>
        </View>
    );
}