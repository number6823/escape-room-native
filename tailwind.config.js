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
        // 파란 기가 도는 기본 slate 를 따뜻한 먹색·양피지 톤으로 바꿔 배경 그림(고풍 저택)과 어울리게 한다.
        slate: {
          50: '#f7f2e9',
          100: '#ece4d4',
          200: '#dcd0b9',
          300: '#c2b296',
          400: '#9c8c70',
          500: '#76684f',
          600: '#54493a',
          700: '#3b3328',
          800: '#261f17',
          900: '#17120d',
          950: '#0d0a07',
        },
        game: {
          bg: '#0d0a07',          // 칠흑 같은 어둠
          surface: '#120d09',     // 음각 패널 바닥
          wall: '#17120d',        // 벽면 패널
          panel: '#17120d',       // 모달/UI 기본 패널
          terminal: '#1d1610',    // 단말기 본체
          border: '#6b5532',      // 기본 놋쇠 테두리
          borderDark: '#3b3328',  // 어두운 음각 테두리
          borderHard: '#4a3b27',  // 외곽 테두리
          gold: '#e0b04a',        // 앤티크 골드 (단서/중요)
          amber: '#c2751a',       // 호박석/촛불 톤
          cyan: '#38bdf8',        // 독백/CRT 디스플레이
          danger: '#c0392b',      // 오답/경고
          success: '#4f9d78',     // 해제/성공
          floor: '#120d09',       // 저택 마룻바닥 오크 톤
          floorBorder: '#2b1a11', // 마룻바닥 이음새 몰딩
        },
      },
    },
  },
  plugins: [],
};
