/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        game: {
          bg: '#030508',          // 칠흑 같은 어둠
          surface: '#090d16',     // 음각 패널 바닥
          wall: '#0c101a',        // 벽면 패널
          panel: '#0f172a',       // 모달/UI 기본 패널
          terminal: '#111622',    // 강철 단말기 본체
          border: '#334155',      // 기본 강철 테두리
          borderDark: '#1e293b',  // 어두운 음각 테두리
          borderHard: '#262d3d',  // 단말기 외곽 테두리
          gold: '#fbbf24',        // 앤티크 골드 (단서/중요)
          amber: '#d97706',       // 호박석/촛불 톤
          cyan: '#38bdf8',        // 독백/CRT 디스플레이
          danger: '#ef4444',      // 오답/경고
          success: '#10b981',     // 해제/성공
          floor: '#120d09',       // 저택 마룻바닥 오크 톤
          floorBorder: '#2b1a11', // 마룻바닥 이음새 몰딩
        },
      },
    },
  },
  plugins: [],
};