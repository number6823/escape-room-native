import React from 'react';
import { View, Text } from 'react-native';

export function BookInspect() {
    return (
        <View className="w-full max-w-[360px] bg-slate-900 border-2 border-amber-500/80 rounded-2xl p-5 shadow-2xl">
            <View className="flex-row items-center justify-between border-b border-slate-700 pb-2 mb-3">
                <Text className="text-amber-400 font-black text-sm">
                    ✉️ 단서 : 어머니의 편지
                </Text>
                <Text className="text-slate-400 text-[10px] font-mono">CLUE #02</Text>
            </View>

            <View className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 mb-2">
                <Text className="text-slate-200 text-xs leading-6">
                    &quot;우리 가족의 시간은 늘 같은 자리에 머물러 있단다.{'\n'}
                    처음 두 사람이 하나가 되던 날(<Text className="text-amber-400 font-bold">결혼</Text>),{'\n'}
                    네가 세상에 태어나 처음 웃던 날(<Text className="text-amber-400 font-bold">탄생</Text>),{'\n'}
                    교복을 입고 훌쩍 자란 날(<Text className="text-amber-400 font-bold">청년</Text>),{'\n'}
                    그리고 우리가 함께 찍은 <Text className="text-amber-400 font-bold">마지막 사진</Text>까지...{'\n'}
                    시간의 흐름대로 사진을 두면 감춰진 숫자가 보일 거야.&quot;
                </Text>
            </View>

            <Text className="text-amber-400/90 text-[11px] text-center mt-1">
                💡 사진을 시간순으로 배열하여 숨겨진 4자리 숫자를 찾으세요.
            </Text>
        </View>
    );
}