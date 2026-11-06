import React from 'react';
import { View, Text } from 'react-native';

export function ResearchInspect() {
    return (
        <View className="w-full max-w-[360px] bg-slate-900 border-2 border-indigo-600/80 rounded-2xl p-5 shadow-2xl">
            {/* 헤더 */}
            <View className="flex-row items-center justify-between border-b border-slate-700 pb-2 mb-3">
                <Text className="text-indigo-400 font-black text-sm">
                    📓 아버지의 마지막 연구 기록
                </Text>
                <Text className="text-slate-400 text-[10px] font-mono">CONFIDENTIAL</Text>
            </View>

            {/* 본문: 인벤토리 아이템 조사를 유도하는 서사 텍스트 */}
            <View className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 mb-2">
                <Text className="text-slate-200 text-xs leading-6 font-serif">
                    &quot;치료라는 명목으로 아들의 기억을 분리하려던 연구는 실패했다.{'\n'}
                    아들의 내면에는 세 가지 자아가 엉켜 있고, 그 진실은 그동안 모아온 물품들 속에 조각나 숨겨져 있다.{'\n\n'}
                    <Text className="text-indigo-300 font-bold">[시스템 안내]</Text>{'\n'}
                    상단 인벤토리 버튼을 열어 <Text className="text-amber-400 font-bold">지금까지 수집한 4가지 기억의 소지품을 각각 정밀 조사</Text>하라.{'\n'}
                    그곳에 적힌 세 숫자를 어머니의 추신 순서대로 조합할 때 비로소 중앙 제어 장치가 가동될 것이다.&quot;
                </Text>
            </View>

            {/* 하단 유저 가이드 */}
            <Text className="text-indigo-400/90 text-[11px] text-center mt-1">
                💡 인벤토리(🎒)에서 소지품들을 터치해 숨겨진 단서 숫자를 확인하세요.
            </Text>
        </View>
    );
}