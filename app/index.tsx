import React, { useState } from 'react';
import { CinematicSequence } from '@/components/CinematicSequence';
import { PROLOGUE_PAGES } from '@/constants/story';
import { TITLE_BACKGROUND } from '@/constants/itemAssets';
import {
    View,
    Text,
    TextInput,
    Pressable,
    ActivityIndicator,
    Image,
    StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '@/stores/useAuthStore';
import { useGameStore } from '@/stores/useGameStore'; // 👈 인벤토리 초기화 스토어 임포트 추가
import { cn } from '@/utils/cn';

export default function ManorGateAuthScreen() {
    const router = useRouter();

    const {
        mode,
        email,
        password,
        nickname,
        dialValues,
        statusMsg,
        isError,
        loading,
        setMode,
        setEmail,
        setPassword,
        setNickname,
        rotateDial,
        submitAuth,
    } = useAuthStore();

    const isPuzzleSolved =
        dialValues[0] === 7 && dialValues[1] === 3 && dialValues[2] === 9;

    // 로그인 성공 → 프롤로그 시네마틱 → 1번 방
    const [prologueGameId, setPrologueGameId] = useState<number | null>(null);

    const handleLoginSuccess = (gameRecordId: number) => {
        // 🌟 새로운 게임 세션 진입 전, 이전 판에 남아있던 인벤토리와 방 상태 완벽 초기화!
        useGameStore.getState().resetRoomState();

        setTimeout(() => {
            setPrologueGameId(gameRecordId);
        }, 500);
    };

    const handlePrologueFinish = () => {
        const id = prologueGameId;
        setPrologueGameId(null);
        router.push({
            pathname: '/room/1' as never,
            params: { gameRecordId: String(id ?? 10) },
        });
    };

    return (
        <View className="flex-1 bg-game-bg items-center justify-center p-5">
            <CinematicSequence
                visible={prologueGameId !== null}
                pages={PROLOGUE_PAGES}
                tone="prologue"
                onFinish={handlePrologueFinish}
                finishLabel="저택을 둘러본다 ›"
            />

            {/* 타이틀 배경 이미지 (constants/itemAssets.ts 에 등록한 경우에만 표시) */}
            {TITLE_BACKGROUND ? (
                <>
                    <Image
                        source={TITLE_BACKGROUND}
                        style={StyleSheet.absoluteFill}
                        resizeMode="cover"
                    />
                    <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(3,5,8,0.7)' }]} />
                </>
            ) : null}
            {/* 상단 저택 타이틀 섹션 */}
            <View className="items-center mb-6">
                <Text className="text-game-amber text-xs font-extrabold tracking-widest">
                    PROJECT : DARK MANOR
                </Text>
                <Text className="text-slate-100 text-3xl font-black tracking-widest mt-1">
                    ESCAPE ROOM
                </Text>
                <Text className="text-slate-400 text-xs italic mt-1.5">
                    &quot;탈출해야 하는 것은 저택일까, 아니면 나 자신일까?&quot;
                </Text>
            </View>

            {/* 강철 보안 인증 단말기 본체 */}
            <View className="w-full max-w-sm bg-game-terminal rounded-2xl border-4 border-game-borderHard border-b-game-bg border-r-game-bg p-5 shadow-2xl">
                {/* 상단 모드 전환 탭 */}
                <View className="flex-row mb-4 gap-2">
                    <Pressable
                        className={cn(
                            'flex-1 py-2.5 rounded-lg border items-center',
                            mode === 'LOGIN'
                                ? 'bg-game-panel border-game-amber'
                                : 'bg-game-surface border-game-borderDark'
                        )}
                        onPress={() => setMode('LOGIN')}
                    >
                        <Text
                            className={cn(
                                'text-xs font-bold',
                                mode === 'LOGIN' ? 'text-game-gold' : 'text-slate-500'
                            )}
                        >
                            🔐 실험체 접속 (LOGIN)
                        </Text>
                    </Pressable>

                    <Pressable
                        className={cn(
                            'flex-1 py-2.5 rounded-lg border items-center',
                            mode === 'SIGNUP'
                                ? 'bg-game-panel border-game-amber'
                                : 'bg-game-surface border-game-borderDark'
                        )}
                        onPress={() => setMode('SIGNUP')}
                    >
                        <Text
                            className={cn(
                                'text-xs font-bold',
                                mode === 'SIGNUP' ? 'text-game-gold' : 'text-slate-500'
                            )}
                        >
                            📝 피험자 등록 (SIGNUP)
                        </Text>
                    </Pressable>
                </View>

                {/* CRT 상태 모니터 */}
                <View
                    className={cn(
                        'rounded-lg border-2 p-3 mb-4 overflow-hidden relative',
                        isError
                            ? 'bg-red-950/60 border-game-danger'
                            : 'bg-game-bg border-game-borderDark'
                    )}
                >
                    <Text
                        className={cn(
                            'text-xs font-bold font-mono',
                            isError ? 'text-game-danger' : 'text-game-cyan'
                        )}
                    >
                        {statusMsg}
                    </Text>
                </View>

                {/* 회원가입 전용 기어 다이얼 퍼즐 */}
                {mode === 'SIGNUP' && (
                    <View className="bg-game-surface rounded-lg border border-game-border p-3 mb-4 items-center">
                        <Text className="text-game-gold text-xs font-bold mb-2.5">
                            🔒 아버지의 일지 암호: [ {dialValues[0]} - {dialValues[1]} - {dialValues[2]} ]
                        </Text>
                        <Text className="text-slate-400 text-[11px] italic text-center mb-2.5 leading-4">
                            일지 첫 줄 — &quot;일곱 번 닫고, 세 번 잠그고, 아홉 번 확인했다.&quot;
                        </Text>

                        <View className="flex-row gap-3 mb-2">
                            {[0, 1, 2].map((i) => (
                                <Pressable
                                    key={i}
                                    className="w-12 h-12 bg-game-panel rounded-md border border-game-border border-b-4 border-b-game-bg items-center justify-center active:border-b"
                                    onPress={() => rotateDial(i)}
                                >
                                    <Text className="text-game-cyan text-lg font-black">
                                        {dialValues[i]}
                                    </Text>
                                    <Text className="text-slate-500 text-[9px]">회전 ↻</Text>
                                </Pressable>
                            ))}
                        </View>

                        <Text
                            className={cn(
                                'text-[11px] font-bold',
                                isPuzzleSolved ? 'text-game-success' : 'text-slate-400'
                            )}
                        >
                            {isPuzzleSolved
                                ? '🟢 동기화 성공: 등록 레버 해제됨'
                                : '🔴 상태: 보안 다이얼 잠김'}
                        </Text>
                    </View>
                )}

                {/* 이메일 입력칸 */}
                <View className="mb-3.5">
                    <Text className="text-slate-400 text-[10px] font-extrabold tracking-wider mb-1.5">
                        SUBJECT EMAIL (이메일 주소)
                    </Text>
                    <TextInput
                        className="bg-game-bg border border-game-border rounded-lg px-3 py-2.5 text-slate-100 text-sm font-semibold"
                        value={email}
                        onChangeText={setEmail}
                        placeholder="player1@test.com"
                        placeholderTextColor="#475569"
                        autoCapitalize="none"
                        keyboardType="email-address"
                    />
                </View>

                {/* 회원가입 전용 닉네임 입력칸 */}
                {mode === 'SIGNUP' && (
                    <View className="mb-3.5">
                        <Text className="text-slate-400 text-[10px] font-extrabold tracking-wider mb-1.5">
                            CODE NAME (닉네임 2글자 이상)
                        </Text>
                        <TextInput
                            className="bg-game-bg border border-game-border rounded-lg px-3 py-2.5 text-slate-100 text-sm font-semibold"
                            value={nickname}
                            onChangeText={setNickname}
                            placeholder="피험자77"
                            placeholderTextColor="#475569"
                        />
                    </View>
                )}

                {/* 비밀번호 입력칸 */}
                <View className="mb-3.5">
                    <Text className="text-slate-400 text-[10px] font-extrabold tracking-wider mb-1.5">
                        SECURITY PASSCODE (비밀번호 8자리 이상)
                    </Text>
                    <TextInput
                        className="bg-game-bg border border-game-border rounded-lg px-3 py-2.5 text-slate-100 text-sm font-semibold"
                        value={password}
                        onChangeText={setPassword}
                        placeholder="8자리 이상 입력"
                        placeholderTextColor="#475569"
                        secureTextEntry
                    />
                </View>

                {/* 하단 실행 레버 버튼 */}
                <Pressable
                    className={cn(
                        'mt-1.5 rounded-lg border py-3.5 items-center',
                        mode === 'SIGNUP' && !isPuzzleSolved
                            ? 'bg-game-borderDark border-game-border'
                            : 'bg-game-amber border-game-gold border-b-4 border-b-amber-950 active:border-b active:translate-y-0.5'
                    )}
                    onPress={() => submitAuth(handleLoginSuccess)}
                    disabled={loading || (mode === 'SIGNUP' && !isPuzzleSolved)}
                >
                    {loading ? (
                        <ActivityIndicator color="#ffffff" />
                    ) : (
                        <Text className="text-white text-xs font-black tracking-widest">
                            {mode === 'LOGIN'
                                ? '저택 진입하기 [ENTER MANOR]'
                                : isPuzzleSolved
                                    ? '피험자 등록하기 [UNLOCKED]'
                                    : '🔒 다이얼을 먼저 푸십시오'}
                        </Text>
                    )}
                </Pressable>
            </View>
        </View>
    );
}