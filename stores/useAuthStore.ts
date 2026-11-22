import { create } from 'zustand';
import axios from 'axios';
import { authApi } from '@/api/authApi';
import { gameApi } from '@/api/gameApi';
import { tokenStorage } from '@/utils/tokenStorage';
import { gameEffects } from '@/utils/gameEffects';

export type AuthMode = 'LOGIN' | 'SIGNUP';

interface AuthState {
    // 1. 상태(State): 입력 폼 및 단말기 CRT 상태
    mode: AuthMode;
    email: string;
    password: string;
    nickname: string;
    dialValues: [number, number, number];
    statusMsg: string;
    isError: boolean;
    loading: boolean;

    // 2. 입력 액션(Action): 입력 필드 업데이트
    setMode: (mode: AuthMode) => void;
    setEmail: (email: string) => void;
    setPassword: (password: string) => void;
    setNickname: (nickname: string) => void;
    rotateDial: (index: number) => void;

    // 3. 비즈니스 액션: 백엔드 인증 및 세션 생성
    submitAuth: (onSuccess: (gameRecordId: number) => void) => Promise<void>;
    resetForm: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
    // 초기값
    mode: 'LOGIN',
    email: '',
    password: '',
    nickname: '',
    dialValues: [0, 0, 0],
    statusMsg: 'SYSTEM READY : 신원을 증명하십시오.',
    isError: false,
    loading: false,

    setMode: (mode) => {
        gameEffects.buttonPress();
        set({
            mode,
            isError: false,
            statusMsg:
                mode === 'LOGIN'
                    ? 'SYSTEM READY : 기존 실험체 코드로 접속합니다.'
                    : 'RESTRICTED : 일지의 암호를 맞추고 닉네임(2자↑), 비밀번호(8자↑)를 입력하십시오.',
        });
    },

    setEmail: (email) => set({ email }),
    setPassword: (password) => set({ password }),
    setNickname: (nickname) => set({ nickname }),

    // 퍼즐 다이얼 회전 (0~9 순환)
    rotateDial: (index) => {
        gameEffects.buttonPress();
        set((state) => {
            const next = [...state.dialValues] as [number, number, number];
            next[index] = (next[index] + 1) % 10;
            return { dialValues: next };
        });
    },

    resetForm: () =>
        set({
            email: '',
            password: '',
            nickname: '',
            dialValues: [0, 0, 0],
            isError: false,
            statusMsg: 'SYSTEM READY : 신원을 증명하십시오.',
        }),

    // 백엔드 통신 및 인증 전체 처리
    submitAuth: async (onSuccess) => {
        const { mode, email, password, nickname, dialValues } = get();
        const trimmedEmail = email.trim();
        const trimmedNick = nickname.trim();

        // 1) 이메일 형식 검증
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!trimmedEmail || !emailRegex.test(trimmedEmail)) {
            gameEffects.accessDenied();
            set({ isError: true, statusMsg: 'ERROR : 올바른 이메일 형식을 입력하십시오.' });
            return;
        }

        // 2) 비밀번호 길이 검증 (최소 8자)
        if (password.length < 8) {
            gameEffects.accessDenied();
            set({ isError: true, statusMsg: 'ERROR : 보안 암호는 최소 8자리 이상이어야 합니다.' });
            return;
        }

        // 3) 회원가입 전용 검증
        if (mode === 'SIGNUP') {
            if (trimmedNick.length < 2) {
                gameEffects.accessDenied();
                set({ isError: true, statusMsg: 'ERROR : 닉네임은 최소 2글자 이상이어야 합니다.' });
                return;
            }
            const isPuzzleSolved = dialValues[0] === 7 && dialValues[1] === 3 && dialValues[2] === 9;
            if (!isPuzzleSolved) {
                gameEffects.accessDenied();
                set({ isError: true, statusMsg: 'LOCKED : 다이얼 일지 암호가 일치하지 않습니다. 일지 첫 줄을 다시 읽어 보세요.' });
                return;
            }
        }

        gameEffects.buttonPress();
        set({ loading: true, isError: false });

        try {
            // [회원가입 분기]
            if (mode === 'SIGNUP') {
                set({ statusMsg: 'REGISTERING : 피험자 데이터를 기록 중...' });
                await authApi.signup({
                    email: trimmedEmail,
                    password,
                    nickname: trimmedNick,
                });
                gameEffects.unlockSuccess();
                set({
                    mode: 'LOGIN',
                    loading: false,
                    statusMsg: 'SUCCESS : 피험자 등록 완료. 이제 [로그인] 탭에서 접속하십시오.',
                });
                return;
            }

            // [로그인 분기]
            set({ statusMsg: 'AUTHENTICATING : 보안 토큰 발급 중...' });
            const loginRes = await authApi.login({ email: trimmedEmail, password });
            await tokenStorage.saveToken(loginRes.token);

            // 세션 연결
            set({ statusMsg: 'CONNECTING : 저택 기억 실험 세션 동기화 중...' });
            let activeGame = await gameApi.getInProgressGame();
            if (!activeGame) {
                activeGame = await gameApi.startGame();
            }

            gameEffects.unlockSuccess();
            set({ statusMsg: `ACCESS GRANTED : 세션 #${activeGame.gameRecordId} 연결 완료.` });

            // 화면 이동 콜백 실행
            onSuccess(activeGame.gameRecordId);
        } catch (error: unknown) {
            gameEffects.accessDenied();
            set({ isError: true });

            if (axios.isAxiosError(error)) {
                const statusCode = error.response?.status;
                const serverMsg = (error.response?.data as { message?: string })?.message;

                if (statusCode === 409) {
                    set({ statusMsg: 'CONFLICT(409) : 이미 존재하는 계정입니다. [로그인]으로 전환하십시오.' });
                } else {
                    set({ statusMsg: `ACCESS DENIED : ${serverMsg || '인증 실패 또는 규격 불일치'}` });
                }
            } else {
                set({ statusMsg: 'ERROR : 시스템 연결 오류가 발생했습니다.' });
            }
        } finally {
            set({ loading: false });
        }
    },
}));