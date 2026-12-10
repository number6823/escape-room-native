import React, { useMemo, useState } from 'react';
import { Glyph } from '@/components/Glyph';
import { View, Text, Pressable } from 'react-native';
import { gameEffects } from '@/utils/gameEffects';
import { cn } from '@/utils/cn';

interface Reagent {
    key: 'red' | 'blue' | 'yellow';
    name: string;
    rgb: [number, number, number];
}

// 코드 자릿수 순서 = 적색, 청색, 황색 (연구 일지의 배합 순서)
const REAGENTS: Reagent[] = [
    { key: 'red', name: '적색 시약', rgb: [239, 68, 68] },
    { key: 'blue', name: '청색 시약', rgb: [59, 130, 246] },
    { key: 'yellow', name: '황색 시약', rgb: [234, 179, 8] },
];

const CORRECT_ANSWER = '231';
const MAX_DROPS = 9;

interface ChemicalMixPuzzleProps {
    onSubmitAnswer: (code: string) => Promise<boolean>;
    onSuccess: () => void;
}

/** 시약 합성 장치: 연구 일지의 배합식대로 방울 수를 맞춰 합성한다. */
export function ChemicalMixPuzzle({ onSubmitAnswer, onSuccess }: ChemicalMixPuzzleProps) {
    const [drops, setDrops] = useState<number[]>([0, 0, 0]);
    const [message, setMessage] = useState('연구 일지의 배합식대로 시약을 넣고 합성 장치를 가동하세요.');
    const [isCleared, setIsCleared] = useState(false);
    const [isBusy, setIsBusy] = useState(false);

    const total = drops.reduce((a, b) => a + b, 0);

    // 넣은 방울 비율대로 섞인 용액 색
    const mixColor = useMemo(() => {
        if (total === 0) return '#1e293b';
        const rgb = [0, 1, 2].map((c) =>
            Math.round(REAGENTS.reduce((sum, r, i) => sum + r.rgb[c] * drops[i], 0) / total)
        );
        return `rgb(${rgb[0]},${rgb[1]},${rgb[2]})`;
    }, [drops, total]);

    const change = (i: number, delta: number) => {
        if (isCleared || isBusy) return;
        gameEffects.buttonPress();
        setDrops((prev) => {
            const next = [...prev];
            next[i] = Math.min(MAX_DROPS, Math.max(0, next[i] + delta));
            return next;
        });
    };

    const handleSynthesize = async () => {
        if (isCleared || isBusy) return;
        if (total === 0) {
            setMessage('아직 아무 시약도 넣지 않았습니다.');
            return;
        }
        setIsBusy(true);
        try {
            const code = drops.join('');
            const ok = await onSubmitAnswer(code);
            if (ok) {
                gameEffects.unlockSuccess();
                setIsCleared(true);
                setMessage('합성 성공! 용액이 부글거리며 [강산성 용액]으로 변했습니다.');
                setTimeout(onSuccess, 1300);
            } else {
                gameEffects.accessDenied();
                setMessage('용액이 불안정하게 끓어오릅니다. 일지의 배합과 다른 것 같습니다.');
                setDrops([0, 0, 0]);
            }
        } finally {
            setIsBusy(false);
        }
    };

    const fillPercent = Math.min(100, (total / 18) * 100);

    return (
        <View className="w-full max-w-[380px] bg-slate-900 border-2 border-amber-700/80 rounded-md p-5 shadow-2xl items-center">
            <View className="flex-row items-center gap-1.5 mb-1">
                <Glyph name={isCleared ? 'lock-open-outline' : 'flask-outline'} size={18} color="#e0b04a" />
                <Text className="text-amber-400 font-black text-sm tracking-wider">시약 합성 장치</Text>
            </View>

            <Text
                className={cn(
                    'text-xs text-center mb-4 leading-5 font-medium',
                    isCleared ? 'text-emerald-400 font-bold' : 'text-slate-400'
                )}
            >
                {message}
            </Text>

            {/* 플라스크 */}
            <View
                style={{
                    width: 96,
                    height: 112,
                    borderRadius: 18,
                    borderWidth: 3,
                    borderColor: '#6b5532',
                    backgroundColor: '#120d09',
                    overflow: 'hidden',
                    justifyContent: 'flex-end',
                    marginBottom: 14,
                }}
            >
                <View style={{ height: `${fillPercent}%`, backgroundColor: mixColor, opacity: 0.9 }} />
                <Text
                    style={{
                        position: 'absolute',
                        top: 8,
                        alignSelf: 'center',
                        color: '#a8946e',
                        fontSize: 11,
                        fontWeight: '700',
                    }}
                >
                    {total} 방울
                </Text>
            </View>

            {/* 시약 3종 */}
            <View className="w-full gap-2.5 mb-4">
                {REAGENTS.map((reagent, i) => (
                    <View
                        key={reagent.key}
                        className="flex-row items-center justify-between bg-slate-950 border border-slate-800 rounded-md px-3 py-2"
                    >
                        <View className="flex-row items-center gap-2">
                            <View
                                style={{
                                    width: 14,
                                    height: 14,
                                    borderRadius: 7,
                                    backgroundColor: `rgb(${reagent.rgb.join(',')})`,
                                }}
                            />
                            <Text style={{ color: '#e2e8f0', fontSize: 13, fontWeight: '700' }}>{reagent.name}</Text>
                        </View>

                        <View className="flex-row items-center gap-3">
                            <Pressable
                                onPress={() => change(i, -1)}
                                className="w-9 h-9 rounded-lg bg-slate-800 items-center justify-center active:bg-slate-700"
                            >
                                <Text style={{ color: '#e2e8f0', fontSize: 18, fontWeight: '900' }}>−</Text>
                            </Pressable>
                            <Text
                                style={{
                                    color: '#f0cf85',
                                    fontSize: 20,
                                    fontWeight: '900',
                                    width: 22,
                                    textAlign: 'center',
                                }}
                            >
                                {drops[i]}
                            </Text>
                            <Pressable
                                onPress={() => change(i, 1)}
                                className="w-9 h-9 rounded-lg bg-slate-800 items-center justify-center active:bg-slate-700"
                            >
                                <Text style={{ color: '#e2e8f0', fontSize: 18, fontWeight: '900' }}>＋</Text>
                            </Pressable>
                        </View>
                    </View>
                ))}
            </View>

            <Pressable
                disabled={isCleared || isBusy}
                onPress={handleSynthesize}
                className={cn(
                    'w-full py-3 rounded-md items-center border',
                    isCleared
                        ? 'bg-emerald-700 border-emerald-400'
                        : 'bg-amber-800 border-amber-400 active:bg-amber-700'
                )}
            >
                <Text style={{ color: 'white', fontWeight: '900', fontSize: 14 }}>
                    {isCleared ? '합성 완료' : '합성 장치 가동'}
                </Text>
            </Pressable>
        </View>
    );
}
