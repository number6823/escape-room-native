import { tokenStorage } from '@/utils/tokenStorage';
import { getBaseUrl } from '@/api/baseUrl';

const BASE_URL = getBaseUrl();

export interface SolvePuzzleResponse {
    solved: boolean;
    message?: string;
}

export interface UseHintResponse {
    hintId: number;
    hintLevel: number;
    content: string;
    penaltySeconds: number;
}

export interface HintResponse {
    hintId: number;
    hintLevel: number;
    penaltySeconds: number;
}

export interface GameRecordResponse {
    gameRecordId: number;
    email?: string;
    gameStatus?: 'IN_PROGRESS' | 'SUCCESS' | 'FAILED';
    clearTimeSeconds?: number;
    penaltySeconds?: number;
    totalRecordSeconds?: number;
    playTime?: number;
    penaltyTime?: number;
    startTime?: string;
    endTime?: string;
}

export const gameApi = {
    // 1. 퍼즐 정답 제출: POST /rooms/{roomId}/puzzles/{puzzleId}/solve?gameRecordId={id}
    async solvePuzzle(
        roomId: number,
        puzzleId: number,
        gameRecordId: number,
        answer: string
    ): Promise<SolvePuzzleResponse> {
        const token = await tokenStorage.getToken();

        const res = await fetch(
            `${BASE_URL}/rooms/${roomId}/puzzles/${puzzleId}/solve?gameRecordId=${gameRecordId}`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    ...(token ? { Authorization: `Bearer ${token}` } : {}),
                },
                body: JSON.stringify({ answer }),
            }
        );

        if (!res.ok) {
            throw new Error(`Solve API Error: ${res.status}`);
        }
        return res.json();
    },

    // 2. 힌트 목록 조회: GET /hints/puzzle/{puzzleId}
    async getHints(puzzleId: number): Promise<HintResponse[]> {
        const token = await tokenStorage.getToken();

        const res = await fetch(`${BASE_URL}/hints/puzzle/${puzzleId}`, {
            headers: {
                ...(token ? { Authorization: `Bearer ${token}` } : {}),
            },
        });

        if (!res.ok) {
            throw new Error(`Get Hints Error: ${res.status}`);
        }
        return res.json();
    },

    // 3. 힌트 사용 (패널티 부과 및 내용 수신): POST /hints/{hintId}/use?gameRecordId={id}
    async useHint(hintId: number, gameRecordId: number): Promise<UseHintResponse> {
        const token = await tokenStorage.getToken();

        const res = await fetch(
            `${BASE_URL}/hints/${hintId}/use?gameRecordId=${gameRecordId}`,
            {
                method: 'POST',
                headers: {
                    ...(token ? { Authorization: `Bearer ${token}` } : {}),
                },
            }
        );

        if (!res.ok) {
            throw new Error(`Use Hint Error: ${res.status}`);
        }
        return res.json();
    },

    // 4. 진행 중인 게임 세션 조회
    async getInProgressGame() {
        const token = await tokenStorage.getToken();
        const res = await fetch(`${BASE_URL}/games/in-progress`, {
            headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        });
        if (res.status === 204 || !res.ok) return null;
        return res.json();
    },

    // 5. 새 게임 시작
    async startGame() {
        const token = await tokenStorage.getToken();
        const res = await fetch(`${BASE_URL}/games`, {
            method: 'POST',
            headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        });
        return res.json();
    },

    // 6. 게임 최종 기록 조회: GET /games/{gameRecordId}
    async getGameRecord(gameRecordId: number): Promise<GameRecordResponse> {
        const token = await tokenStorage.getToken();
        const res = await fetch(`${BASE_URL}/games/${gameRecordId}`, {
            headers: {
                ...(token ? { Authorization: `Bearer ${token}` } : {}),
            },
        });

        if (!res.ok) {
            throw new Error(`Get Game Record Error: ${res.status}`);
        }
        return res.json();
    },
};