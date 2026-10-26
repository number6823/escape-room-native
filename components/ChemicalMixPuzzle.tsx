import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { gameEffects } from '@/utils/gameEffects';
import { cn } from '@/utils/cn';

interface MemoryCard {
    digit: string;
    title: string;
    desc: string;
    icon: string;
}

// 뒤섞인 초기 세 개의 기억 조각 (정답 순서: 4 -> 8 -> 2)
const INITIAL_MEMORIES: MemoryCard[] = [
    {
        digit: '8',
        title: '지켜야 한다는 다짐',
        desc: '두 번째 기억 : 흔들리는 집 안에서 누군가를 보호하려 했던 책임감',
        icon: '🛡️',
    },
    {
        digit: '2',
        title: '끊어진 그날 밤의 그림자',
        desc: '세 번째 기억 : 다급한 목소리와 함께 봉인된 마지막 순간',
        icon: '🌑',
    },
    {
        digit: '4',
        title: '따뜻했던 어린 날의 손길',
        desc: '첫 번째 기억 : 어머니의 미소와 함께 남아 있는 가장 오래된 기억',
        icon: '🧸',
    },
];

const CORRECT_ANSWER = '482';

interface ChemicalMixPuzzleProps {
    onSubmitAnswer: (code: string) => Promise<boolean>;
    onSuccess: () => void;
}

export function ChemicalMixPuzzle({ onSubmitAnswer, onSuccess }: ChemicalMixPuzzleProps) {
    const [memories, setMemories] = useState<MemoryCard[]>(INITIAL_MEMORIES);
    const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
    const [message, setMessage] = useState('기억 조각 2개를 차례로 터치해 올바른 순서로 배열하세요.');
    const [isCleared, setIsCleared] = useState(false);

    const handleCardPress = async (index: number) => {
        if (isCleared) return;

        if (selectedIdx === null) {
            gameEffects.buttonPress();
            setSelectedIdx(index);
            setMessage(`[${memories[index].title}] 선택됨. 위치를 바꿀 기억을 터치하세요.`);
            return;
        }

        if (selectedIdx === index) {
            gameEffects.buttonPress();
            setSelectedIdx(null);
            setMessage('선택을 취소했습니다.');
            return;
        }

        // 위치 교환
        gameEffects.buttonPress();
        const nextMemories = [...memories];
        const temp = nextMemories[selectedIdx];
        nextMemories[selectedIdx] = nextMemories[index];
        nextMemories[index] = temp;

        setMemories(nextMemories);
        setSelectedIdx(null);

        // 정답('482') 판별
        const currentCode = nextMemories.map((m) => m.digit).join('');
        if (currentCode === CORRECT_ANSWER) {
            const isCorrect = await onSubmitAnswer(currentCode);
            if (isCorrect) {
                gameEffects.unlockSuccess();
                setIsCleared(true);
                setMessage('🔓 정답 [482] 일치! 흩어진 [기억의 조각]이 하나로 맞춰졌습니다!');
                setTimeout(() => {
                    onSuccess();
                }, 1300);
            } else {
                gameEffects.accessDenied();
            }
        } else {
            setMessage(`현재 배열 숫자 [${currentCode}] — 기억의 흐름을 다시 확인해 보세요.`);
        }
    };

    return (
        <View className="w-full max-w-[380px] bg-slate-900 border-2 border-cyan-600/80 rounded-2xl p-5 shadow-2xl items-center">
            <View className="flex-row items-center gap-1.5 mb-1">
                <Text className="text-base">{isCleared ? '🔓' : '🧩'}</Text>
                <Text className="text-cyan-400 font-black text-sm tracking-wider">
                    세 개의 기억 [순서 배열]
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

            <View className="w-full gap-2.5">
                {memories.map((item, idx) => {
                    const isSelected = selectedIdx === idx;
                    return (
                        <Pressable
                            key={item.digit}
                            onPress={() => handleCardPress(idx)}
                            className={cn(
                                'w-full bg-slate-950 border-2 rounded-xl p-3 flex-row items-center justify-between',
                                isSelected
                                    ? 'border-cyan-400 bg-cyan-950/40'
                                    : 'border-slate-800 active:border-slate-600',
                                isCleared && 'border-emerald-500 bg-emerald-950/30'
                            )}
                        >
                            <View className="flex-row items-center flex-1 pr-2">
                                <Text className="text-2xl mr-3">{item.icon}</Text>
                                <View className="flex-1">
                                    <Text className="text-slate-100 text-xs font-bold">
                                        {item.title}
                                    </Text>
                                    <Text className="text-slate-400 text-[10px] mt-0.5 leading-4">
                                        {item.desc}
                                    </Text>
                                </View>
                            </View>

                            <View className="bg-slate-800 border border-slate-700 px-2 py-1 rounded">
                                <Text className="text-cyan-300 font-mono text-xs font-black">
                                    #{item.digit}
                                </Text>
                            </View>
                        </Pressable>
                    );
                })}
            </View>
        </View>
    );
}