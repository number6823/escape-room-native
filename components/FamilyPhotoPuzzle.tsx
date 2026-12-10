import React, { useRef, useState } from 'react';
import { Glyph } from '@/components/Glyph';
import { View, Text, Pressable, Animated, Platform } from 'react-native';
import { gameEffects } from '@/utils/gameEffects';
import { cn } from '@/utils/cn';

export interface PhotoItem {
    /** 정답 순서(1~4). 화면에는 노출하지 않는다. */
    id: string;
    title: string;
    caption: string;
    icon: React.ComponentProps<typeof Glyph>["name"];
}

// 일지의 순서: 결혼(1) → 탄생(2) → 청년(3) → 마지막 사진(4). 초기엔 뒤섞여 있다.
const INITIAL_PHOTOS: PhotoItem[] = [
    { id: '3', title: '청년 시절', caption: '교복을 입고 훌쩍 자란 날', icon: 'school-outline' },
    { id: '1', title: '부모님의 결혼', caption: '두 사람이 하나가 되던 날', icon: 'heart-outline' },
    { id: '4', title: '마지막 가족사진', caption: '우리가 함께 찍은 마지막', icon: 'home-outline' },
    { id: '2', title: '나의 탄생', caption: '세상에 태어나 처음 웃던 날', icon: 'happy-outline' },
];

const CORRECT_ANSWER = '1234';
const useNative = Platform.OS !== 'web';

interface FamilyPhotoPuzzleProps {
    onSubmitAnswer: (code: string) => Promise<boolean>;
    onSuccess: () => void;
}

export function FamilyPhotoPuzzle({ onSubmitAnswer, onSuccess }: FamilyPhotoPuzzleProps) {
    const [photos, setPhotos] = useState<PhotoItem[]>(INITIAL_PHOTOS);
    const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
    const [message, setMessage] = useState<string>('일지에 적힌 순서대로 사진 2장을 차례로 터치해 자리를 바꾸세요.');
    const [isCleared, setIsCleared] = useState(false);
    const scales = useRef([0, 1, 2, 3].map(() => new Animated.Value(1))).current;

    // 자리가 바뀐 두 액자가 살짝 튀어 오르는 효과
    const bump = (i: number) => {
        scales[i].setValue(0.86);
        Animated.spring(scales[i], { toValue: 1, friction: 4, tension: 120, useNativeDriver: useNative }).start();
    };

    const handlePhotoPress = async (index: number) => {
        if (isCleared) return;

        if (selectedIdx === null) {
            gameEffects.buttonPress();
            setSelectedIdx(index);
            setMessage(`[${photos[index].title}] 선택됨. 맞바꿀 사진을 터치하세요.`);
            return;
        }

        if (selectedIdx === index) {
            gameEffects.buttonPress();
            setSelectedIdx(null);
            setMessage('선택을 취소했습니다.');
            return;
        }

        gameEffects.buttonPress();
        const nextPhotos = [...photos];
        const temp = nextPhotos[selectedIdx];
        nextPhotos[selectedIdx] = nextPhotos[index];
        nextPhotos[index] = temp;
        bump(selectedIdx);
        bump(index);

        setPhotos(nextPhotos);
        setSelectedIdx(null);

        const currentCode = nextPhotos.map((p) => p.id).join('');

        if (currentCode === CORRECT_ANSWER) {
            const isCorrect = await onSubmitAnswer(currentCode);
            if (isCorrect) {
                gameEffects.unlockSuccess();
                setIsCleared(true);
                setMessage('철컥! 액자 뒤 숨겨진 칸에서 [마스터 열쇠]가 떨어졌습니다!');
                setTimeout(() => {
                    onSuccess();
                }, 1300);
            } else {
                gameEffects.accessDenied();
            }
        } else {
            setMessage('아직 일지의 순서와 맞지 않습니다. 어머니의 편지를 다시 떠올려 보세요.');
        }
    };

    return (
        <View className="w-full max-w-[380px] bg-slate-900 border-2 border-amber-800/80 rounded-md p-5 shadow-2xl items-center">
            <View className="flex-row items-center gap-1.5 mb-1">
                <Glyph name={isCleared ? 'lock-open-outline' : 'images-outline'} size={18} />
                <Text className="text-amber-400 font-black text-sm tracking-widest">
                    가족사진의 시간 [순서 정렬]
                </Text>
            </View>

            <Text
                className={cn(
                    'text-xs text-center mb-4 leading-5 font-medium',
                    isCleared ? 'text-emerald-400 font-bold' : 'text-slate-400'
                )}
            >
                {message}
            </Text>

            {/* 2x2 액자 — 왼쪽 위부터 오른쪽으로 읽는 순서가 곧 배열 순서 */}
            <View className="w-full flex-row flex-wrap justify-between gap-y-3">
                {photos.map((photo, index) => {
                    const isSelected = selectedIdx === index;
                    return (
                        <Animated.View key={photo.id} style={{ width: '48%', transform: [{ scale: scales[index] }] }}>
                            <Pressable
                                onPress={() => handlePhotoPress(index)}
                                style={{
                                    backgroundColor: isCleared ? '#d1fae5' : '#e6d8b8',
                                    borderWidth: 3,
                                    borderColor: isCleared ? '#10b981' : isSelected ? '#f59e0b' : '#7c5a2c',
                                    borderRadius: 6,
                                    padding: 8,
                                    paddingBottom: 12,
                                    shadowColor: isSelected ? '#f59e0b' : '#000',
                                    shadowOpacity: isSelected ? 0.9 : 0.5,
                                    shadowRadius: isSelected ? 10 : 6,
                                    shadowOffset: { width: 0, height: 3 },
                                    elevation: 6,
                                }}
                            >
                                {/* 사진 영역 (세피아) */}
                                <View
                                    style={{
                                        height: 64,
                                        backgroundColor: '#3b2a1a',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                    }}
                                >
                                    <Glyph name={photo.icon} size={32} color="#d6b97b" />
                                    <View style={{ position: 'absolute', top: 3, left: 4 }}>
                                        <Text style={{ fontSize: 10, color: '#d6b97b', fontWeight: '800' }}>
                                            {index + 1}
                                        </Text>
                                    </View>
                                </View>
                                <Text
                                    style={{ color: '#3b2a1a', fontSize: 12, fontWeight: '800', textAlign: 'center', marginTop: 8 }}
                                >
                                    {photo.title}
                                </Text>
                                <Text style={{ color: '#6b5230', fontSize: 10, textAlign: 'center', marginTop: 2 }}>
                                    {photo.caption}
                                </Text>
                            </Pressable>
                        </Animated.View>
                    );
                })}
            </View>
        </View>
    );
}
