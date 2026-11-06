import React from 'react';
import { View, Text } from 'react-native';

export function LabNotesInspect() {
    return (
        <View className="w-full max-w-[360px] bg-slate-900 border-2 border-cyan-500/80 rounded-2xl p-5 shadow-2xl">
            <View className="flex-row items-center justify-between border-b border-slate-700 pb-2 mb-3">
                <Text className="text-cyan-400 font-black text-sm">📋 단서 : 변색된 연구 일지</Text>
                <Text className="text-slate-400 text-[10px] font-mono">LAB LOG</Text>
            </View>

            <View className="bg-slate-950 border border-slate-800 rounded-xl p-4 mb-2">
                <Text style={{ color: '#cbd5e1', fontSize: 13, lineHeight: 22 }}>
                    일부 페이지는 오래되어 글자가 번졌지만, 용액을 만드는 방법만은 또렷하다.{'\n\n'}
                    <Text style={{ color: '#f87171', fontWeight: '800' }}>적색 2방울.</Text>{'\n'}
                    <Text style={{ color: '#60a5fa', fontWeight: '800' }}>청색 3방울.</Text>{'\n'}
                    <Text style={{ color: '#facc15', fontWeight: '800' }}>황색 1방울.</Text>
                    {'\n\n'}
                    <Text style={{ color: '#64748b', fontStyle: 'italic' }}>
                        &quot;관찰 대상의 기억은 서로 다른 셋으로 갈라져 있다.&quot;
                    </Text>
                </Text>
            </View>

            <Text className="text-cyan-400/90 text-xs text-center mt-1 leading-5">
                💡 일지의 배합 순서대로 시약 합성 장치에 방울 수를 맞추세요.
            </Text>
        </View>
    );
}
