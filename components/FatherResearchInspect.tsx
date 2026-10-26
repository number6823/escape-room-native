import React from 'react';
import { View, Text } from 'react-native';

export function FatherResearchInspect() {
    return (
        <View className="w-full max-w-[360px] bg-slate-900 border-2 border-rose-900/80 rounded-2xl p-5 shadow-2xl">
            <View className="flex-row items-center justify-between border-b border-slate-700 pb-2 mb-3">
                <Text className="text-rose-400 font-black text-sm">
                    📑 아버지의 실험 기록 [발췌본]
                </Text>
                <Text className="text-slate-400 text-[10px] font-mono">SUBJECT-01</Text>
            </View>

            <View className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 mb-2">
                <Text className="text-slate-200 text-xs leading-6">
                    &quot;피실험자는 비극적인 사건 이후 자아를 세 갈래로 분절시켰다.{'\n'}
                    그것은 죄책감을 피하기 위한 방어기제다.{'\n'}
                    아내는 내 실험이 아이를 망친다고 반대하지만,{'\n'}
                    기억을 온전히 되돌리기 위해선 지하실의 통제 장치를 가동해야만 한다.&quot;
                </Text>
            </View>

            <Text className="text-rose-400/90 text-[11px] text-center mt-1">
                💡 바닥에 떨어진 찢어진 편지를 문맥에 맞게 순서대로 복원하세요.
            </Text>
        </View>
    );
}