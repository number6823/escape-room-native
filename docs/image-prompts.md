# 이미지 생성 프롬프트 (Midjourney / DALL·E / Stable Diffusion / Firefly 등)

게임 `ESCAPE ROOM : 탈출해야 하는 것은 저택일까, 아니면 나 자신일까?`용 에셋 프롬프트입니다.
프롬프트는 영어가 결과가 안정적이라 영어로 썼고, 한국어 설명을 같이 붙였습니다.

## 0. 공통 스타일 (모든 프롬프트 끝에 붙이기)

```
dark gothic mystery, 1900s manor interior, cinematic low-key lighting, heavy shadows, muted desaturated palette, subtle film grain, painterly digital illustration, no text, no watermark, no people, no UI
```

공통 네거티브(지원하는 도구에서): `text, letters, logo, watermark, person, face, hands, bright, cartoon, anime, oversaturated`

## 1. 방 배경 5장

- **비율**: 세로 9:16 (예: 1080×1920). Midjourney는 `--ar 9:16`
- **구도 규칙**: 게임 화면 위에 UI가 올라가므로
  - 위쪽 약 15%는 비교적 어둡고 단순하게 (상단 HUD가 올라감)
  - 아래쪽 약 30%는 어둡게 비워 둘 것 (하단 대사창이 올라감)
  - 가운데 40%에 오브젝트를 배치. 핫스팟 아이콘이 가운데에 올라감
  - 사람은 그리지 않기
- 파일은 `assets/rooms/room1.png` ~ `room5.png`로 저장

### ROOM 1 — 오래된 거실

촛불 앰버 톤. 왼쪽에 멈춘 괘종시계, 오른쪽에 서랍장.

```
dim old manor living room at night, tall grandfather clock on the left wall stopped at ten fifteen, antique wooden dresser with drawers on the right, dusty velvet sofa in shadow, faded floral wallpaper, a single candle glow casting warm amber light, floating dust motes, worn oak floor, vertical composition, empty dark foreground
```
+ 공통 스타일

### ROOM 2 — 2층 서재

차갑고 어두운 청회색 + 황동 포인트. 책장, 가족사진 액자들.

```
abandoned manor study on the second floor, floor-to-ceiling bookshelves with dusty leather books, a large wall covered with old framed family photographs in sepia, heavy oak desk with an open old journal, faint moonlight through a tall window, brass lamp, a bookshelf in the corner with a subtle gap hinting at a hidden passage, vertical composition, empty dark foreground
```
+ 공통 스타일

### ROOM 3 — 지하 화학 실험실

푸른 형광빛. 시약병, 합성 장치, 녹슨 철창.

```
underground chemistry laboratory beneath a manor, stone walls, wooden lab bench with glass flasks of red, blue and yellow liquids, a complicated brass and glass reagent synthesis apparatus, a worn stained research journal on the bench, rusty iron bars blocking a passage at the back, eerie cyan glowing liquid light, sulfur haze, vertical composition, empty dark foreground
```
+ 공통 스타일

### ROOM 4 — 잠긴 방

차갑고 붉은 기운. 오래 방치된 방, 책상 위 찢어진 편지 조각.

```
a small sealed room long untouched, dusty desk with scattered torn pieces of an old handwritten letter, an old wooden chest of drawers, faded curtains, cold dim light with a faint crimson tint, cobwebs in the corners, an unsettling quiet atmosphere, vertical composition, empty dark foreground
```
+ 공통 스타일

### ROOM 5 — 지하 연구실

남보라 CRT 빛. 진실의 중심. 기록물, 장비, 벽면 기록.

```
deep underground research laboratory, old analog equipment and cathode-ray monitors glowing deep indigo, walls covered with pinned documents and diagrams, a central control console with a keypad, stacks of case files, cold violet and blue light, dust in the air, heavy ominous atmosphere, vertical composition, empty dark foreground
```
+ 공통 스타일

## 2. 아이템 아이콘 8종

- **비율**: 정사각형 1:1 (1024×1024), 배경은 단색 어두운 배경 (나중에 투명 처리하기 쉽게)
- **스타일 보조**: 모든 아이콘 프롬프트 끝에 아래를 붙이세요.

```
single object centered, isolated on plain dark background, studio product shot, dramatic side lighting, painterly, detailed, no text, no watermark
```

| 파일명 | 아이템 | 프롬프트 |
|---|---|---|
| `childhood_toy.png` | 어린 시절의 장난감 | `a worn vintage child's wooden toy bear, faded paint, one button eye missing, hand-carved marks on the underside` |
| `photo_album.png` | 오래된 사진첩 | `an old leather-bound family photo album, cracked cover, faded gold trim, yellowed paper corner peeking out` |
| `silver_key.png` | 은색 열쇠 | `an ornate antique silver key, worn grip, tarnished, long shaft with detailed bit` |
| `master_key.png` | 마스터 열쇠 | `a heavy ornate brass master key with an intricate bow, aged patina, engraved details` |
| `acid_solution.png` | 강산성 용액 | `a small glass laboratory flask filled with glowing toxic green liquid, cork stopper, faint vapor, scratched glass` |
| `memory_piece.png` | 기억의 조각 | `a cold crystalline shard of glass with a faint blue inner glow, sharp edges, tiny numerals scratched on its back` |
| `torn_letter.png` | 찢어진 편지 조각 | `a torn piece of old handwritten letter on yellowed paper, faded ink cursive lines (illegible), burnt ragged edges` |
| `research_record.png` | 연구 기록 수첩 | `a thick worn black research notebook with elastic band, stained cover, loose papers sticking out` |

## 3. 선택: 타이틀/프롤로그용 배경 (1장)

- 비율: 세로 9:16, 파일명 `assets/title.png`

```
exterior of a decaying gothic manor at night, lone lit window on the second floor, thick fog around iron gate, bare trees, moonless sky, ominous stillness, vertical composition, dark empty sky at the top
```
+ 공통 스타일

## 4. 넣는 방법

1. 방 배경: `assets/rooms/room1.png` ~ `room5.png`로 저장
2. `constants/roomAssets.ts`의 `ROOM_BACKGROUNDS`에 등록

```ts
export const ROOM_BACKGROUNDS = {
    1: require('@/assets/rooms/room1.png'),
    2: require('@/assets/rooms/room2.png'),
    // ...
};
```

- 제미나이로 만든 그림은 오른쪽 아래에 ✦ 표시가 붙습니다. 그림 아래쪽 10%를 잘라내고(번들 용량을 줄이려 폭 1080 JPG로 저장) 쓰세요. 원본은 `art-source/`에 보관합니다(git 제외).
- 그림마다 밝기가 다르면 `constants/roomAssets.ts`의 `ROOM_IMAGE_GRADE`로 방별 보정(어둡게/색 덮기)을 하고, 그림 속 물건 위치는 `ROOM_IMAGE_MAPS`에 원본 픽셀 좌표로 등록합니다.

3. 등록한 방은 코드로 그린 배경 대신 이미지가 나오고, 조명/먼지 효과와 비네트는 그 위에 겹쳐집니다.
4. 아이템 아이콘과 타이틀 이미지: `assets/items/`에 아이콘을, `assets/title.png`에 타이틀을 저장하고 `constants/itemAssets.ts`에 등록합니다. 등록하지 않은 아이템은 이모지로 계속 표시됩니다.

```ts
export const ITEM_IMAGES = {
    childhood_toy: require('@/assets/items/childhood_toy.png'),
    silver_key: require('@/assets/items/silver_key.png'),
    // ...
};
export const TITLE_BACKGROUND = require('@/assets/title.png');
```

아이콘은 소지품 목록/상세와 5번 방 최종 퍼즐의 아이템 칸에 쓰입니다.

## 5. 팁

- 5장이 같은 저택으로 보이게 하려면 같은 도구, 같은 공통 스타일 문구, 같은 시드(seed)를 쓰세요. Midjourney는 첫 결과를 `--sref`로 스타일 참조하면 통일감이 좋아집니다.
- 결과에 글자나 사람이 들어가면 다시 뽑거나 편집해서 지우세요.
- 너무 밝으면 게임 UI가 안 읽힙니다. 어두운 편이 낫습니다. 코드 쪽에서도 어두운 오버레이를 얹을 수 있습니다.
