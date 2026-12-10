import React from 'react';
import { View, Text, Pressable, Modal, ActivityIndicator } from 'react-native';
import { UseHintResponse } from '@/api/gameApi';
import { Frame } from '@/components/Frame';

interface HintModalProps {
    visible: boolean;
    hintData: UseHintResponse | null;
    loading: boolean;
    onClose: () => void;
    onRequestHint: () => void;
}

export function HintModal({
                              visible,
                              hintData,
                              loading,
                              onClose,
                              onRequestHint,
                          }: HintModalProps) {
    return (
        <Modal visible={visible} transparent animationType="fade">
            <View className="flex-1 bg-black/85 items-center justify-center p-4">
                <Frame style={{ width: '100%', maxWidth: 340 }}>
                <View className="p-5">

                    {/* 모달 헤더 */}
                    <View className="flex-row items-center justify-between border-b border-slate-700/80 pb-2.5 mb-3">
                        <Text className="text-amber-400 font-black text-sm">
                            💡 단서 힌트 시스템
                        </Text>
                        {hintData && (
                            <View className="bg-amber-950 px-2 py-0.5 rounded border border-amber-600/60">
                                <Text className="text-amber-400 text-[10px] font-bold">
                                    LEVEL {hintData.hintLevel}
                                </Text>
                            </View>
                        )}
                    </View>

                    {/* 모달 본문 */}
                    {hintData ? (
                        <View className="gap-2 mb-4">
                            <View className="bg-slate-950 border border-slate-800 rounded-md p-3.5">
                                <Text className="text-slate-200 text-xs leading-5">
                                    {hintData.content}
                                </Text>
                            </View>
                            <Text className="text-rose-400 text-[11px] text-right font-medium">
                                ⚠️ 패널티 누적: +{hintData.penaltySeconds}초
                            </Text>
                            {hintData.hintLevel < 3 && (
                                <Pressable
                                    disabled={loading}
                                    onPress={onRequestHint}
                                    className="w-full py-2 bg-amber-900/70 border border-amber-600/70 rounded-md items-center active:opacity-90 mt-1"
                                >
                                    {loading ? (
                                        <ActivityIndicator size="small" color="#fbbf24" />
                                    ) : (
                                        <Text className="text-amber-300 font-bold text-xs">
                                            다음 단계 힌트 보기 (패널티 추가)
                                        </Text>
                                    )}
                                </Pressable>
                            )}
                        </View>
                    ) : (
                        <View className="py-4 items-center">
                            <Text className="text-slate-300 text-xs text-center leading-5 mb-4">
                                퍼즐이 풀리지 않나요?{'\n'}
                                힌트를 열람하면 탈출 기록에 패널티 시간이 부과됩니다.
                            </Text>

                            <Pressable
                                disabled={loading}
                                onPress={onRequestHint}
                                className="w-full py-2.5 bg-amber-600 rounded-md items-center active:opacity-90"
                            >
                                {loading ? (
                                    <ActivityIndicator size="small" color="#000000" />
                                ) : (
                                    <Text className="text-slate-950 font-black text-xs">
                                        힌트 확인하기 (패널티 동의)
                                    </Text>
                                )}
                            </Pressable>
                        </View>
                    )}

                    {/* 닫기 버튼 */}
                    <Pressable
                        onPress={onClose}
                        className="w-full py-2 bg-slate-800 rounded-md items-center border border-slate-700 active:opacity-80 mt-2"
                    >
                        <Text className="text-white text-xs font-bold">닫기</Text>
                    </Pressable>
                </View>
                </Frame>
            </View>
        </Modal>
    );
}