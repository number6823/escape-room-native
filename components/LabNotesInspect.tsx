import React from 'react';
import { View, Text } from 'react-native';

export function LabNotesInspect() {
    return (
        <View className="w-full max-w-[360px] bg-slate-900 border-2 border-cyan-500/80 rounded-2xl p-5 shadow-2xl">
            <View className="flex-row items-center justify-between border-b border-slate-700 pb-2 mb-3">
                <Text className="text-cyan-400 font-black text-sm">
                    🪞 단서 : 나는 하나가 아니었다
                </Text>
                <Text className="text-slate-400 text-[10px] font-mono">MEMORY LOG</Text>
            </View>

            <View className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 mb-2">
                <Text className="text-slate-200 text-xs leading-6">
                    기억의 조각 사이에서 나 자신을 여러 모습으로 인식했던 흔적이 발견된다.{'\n\n'}
                    1. <Text className="text-amber-300 font-bold">[첫 번째 기억]</Text> 어머니의 따뜻한 품을 기억하는 어린 날의 나.{'\n'}
                    2. <Text className="text-cyan-300 font-bold">[두 번째 기억]</Text> 불안한 저택에서 가족을 지켜야만 한다고 다짐하던 나.{'\n'}
                    3. <Text className="text-rose-400 font-bold">[세 번째 기억]</Text> 모든 것이 무너지던 밤, 끝내 외면해버린 마지막 순간의 흔적.
                </Text>
            </View>

            <Text className="text-cyan-400/90 text-[11px] text-center mt-1">
                💡 세 개의 기억 조각을 첫 번째부터 순서대로 배열하세요.
            </Text>
        </View>
    );
}