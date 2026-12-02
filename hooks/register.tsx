import { atom, read, update } from 'claude-code'
import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// 프롬왓 크리스마스: 낮은 눈 덮인 세이지 숲, 밤은 짙은 전나무 숲.
const { theme, problems } = makeColors({
  label: 'Promptwhat Christmas',
  roles: { accent: '#c22f45', danger: '#c43c2c', success: '#2c7a4f', warning: '#b88412', pro: '#86672e' },
  light: {
    gray: {
      anchors: {
        // 사이드바가 이 색을 따라간다.
        'surface-0': '#d2e0cf',
        // 말풍선 색: 배경 하늘에서 이어지는 눈빛 흰색.
        'surface-1': '#eef4ea',
        'surface-2': '#f6f9f2',
        'text-primary': '#1b281f',
        'text-secondary': '#3c4b40',
        'text-muted': '#4b5a4f',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0e1d16',
        'surface-1': '#15271d',
        'surface-2': '#1c3124',
        'surface-3': '#22392b',
        'text-primary': '#f3eadb',
        'text-secondary': '#d2c9b6',
        'text-muted': '#b1a996',
      },
    },
  },
})

// 정해진 씨앗으로 매번 같은 자리에 그린다.
const seeded = (start: number) => {
  let seed = start
  return () => {
    seed = (seed * 9301 + 49297) % 233280
    return seed / 233280
  }
}

// 천천히 흔들리며 내리는 눈. 바깥 g가 떨어지고 안쪽 원이 좌우로 흔들린다.
const rndSnow = seeded(19)
const SNOW = Array.from({ length: 150 }, (_, i) => {
  const x = Math.round(rndSnow() * 400)
  const y = Math.round(rndSnow() * 800)
  const r = (0.9 + rndSnow() * 2.1).toFixed(1)
  const fall = Math.round(16 + rndSnow() * 20)
  const delay = -Math.round(rndSnow() * fall)
  return `<g class="sn" style="animation-duration:${fall}s;animation-delay:${delay}s"><circle class="fk w${i % 3}" cx="${x}" cy="${y}" r="${r}"/></g>`
}).join('')

// 연출용 네온판: 하늘에 반짝이는 네 갈래 별.
const rndSpark = seeded(41)
const SPARK = Array.from({ length: 34 }, () => {
  const x = Math.round(rndSpark() * 380 + 10)
  const y = Math.round(rndSpark() * 560 + 20)
  const k = (0.6 + rndSpark() * 1.1).toFixed(2)
  const d = (1.6 + rndSpark() * 2.4).toFixed(1)
  const delay = -(rndSpark() * 4).toFixed(1)
  return `<g transform="translate(${x} ${y}) scale(${k})"><path class="spk" d="M0 -6 L1.2 -1.2 L6 0 L1.2 1.2 L0 6 L-1.2 1.2 L-6 0 L-1.2 -1.2Z" style="animation-duration:${d}s;animation-delay:${delay}s"/></g>`
}).join('')
// 넓은 창에선 장면 아래쪽만 보이므로, 눈 언덕 위에도 반짝이를 깐다(눈밭 반짝임).
const SPARK_LOW = Array.from({ length: 46 }, () => {
  const x = Math.round(rndSpark() * 390 + 5)
  const y = Math.round(rndSpark() * 230 + 565)
  const k = (0.35 + rndSpark() * 0.6).toFixed(2)
  const d = (1.2 + rndSpark() * 2).toFixed(1)
  const delay = -(rndSpark() * 4).toFixed(1)
  return `<g transform="translate(${x} ${y}) scale(${k})"><path class="spk" d="M0 -6 L1.2 -1.2 L6 0 L1.2 1.2 L0 6 L-1.2 1.2 L-6 0 L-1.2 -1.2Z" style="animation-duration:${d}s;animation-delay:${delay}s"/></g>`
}).join('')

// 오른쪽 끝에 늘어진 전구 줄.
const BULB = ['#e0444e', '#3fae6a', '#f2c14e', '#4f8fe0']
const GARLAND = [
  '<path class="wire" d="M392 0 Q380 50 392 100 Q404 150 392 200 Q380 250 392 300 Q404 350 392 400 Q380 450 392 500 Q404 550 392 600 Q380 650 392 700 Q404 750 392 800"/>',
  ...Array.from({ length: 32 }, (_, i) => {
    const y = 12 + i * 25
    const x = 392 - Math.sin(((y % 100) / 100) * Math.PI * 2) * 7
    const color = BULB[i % 4]
    const duration = (3.6 + (i % 5) * 0.5).toFixed(1)
    const delay = -((i * 0.9) % 4).toFixed(1)
    return `<g transform="translate(${x.toFixed(1)} ${y})"><circle class="glow" r="9" fill="${color}" style="animation-duration:${duration}s;animation-delay:${delay}s"/><ellipse class="bulb" rx="3" ry="4.4" fill="${color}" style="animation-duration:${duration}s;animation-delay:${delay}s"/></g>`
  }),
].join('')

// 장식 달린 전나무.
const tree = (x: number, base: number, s: number, star: boolean): string => {
  const layer = (w: number, top: number, h: number, cls: string) =>
    `<path class="${cls}" d="M${x} ${top} L${x - w} ${top + h} L${x + w} ${top + h}Z"/>`
  return [
    `<rect class="trk" x="${x - 3 * s}" y="${base - 8 * s}" width="${6 * s}" height="${10 * s}"/>`,
    layer(26 * s, base - 40 * s, 34 * s, 'tr'),
    layer(21 * s, base - 60 * s, 30 * s, 'tr2'),
    layer(15 * s, base - 78 * s, 26 * s, 'tr'),
    `<circle cx="${x - 10 * s}" cy="${base - 14 * s}" r="${2.2 * s}" fill="${BULB[0]}"/>`,
    `<circle cx="${x + 9 * s}" cy="${base - 34 * s}" r="${2.2 * s}" fill="${BULB[2]}"/>`,
    `<circle cx="${x - 5 * s}" cy="${base - 52 * s}" r="${2 * s}" fill="${BULB[3]}"/>`,
    star
      ? `<path class="st" d="M${x} ${base - 90 * s} l${3 * s} ${6 * s} l${7 * s} ${1 * s} l${-5 * s} ${4 * s} l${2 * s} ${7 * s} l${-7 * s} ${-4 * s} l${-7 * s} ${4 * s} l${2 * s} ${-7 * s} l${-5 * s} ${-4 * s} l${7 * s} ${-1 * s}Z"/>`
      : '',
  ].join('')
}

// 바닥: 사이드바 쪽부터 이어지는 눈 언덕과 트리 숲. 화면 아래 기준으로 붙는다.
const GROUND = [
  '<path class="g1" d="M0 662 Q60 640 120 656 T240 650 T400 658 V800 H0Z"/>',
  tree(58, 672, 1.15, true),
  tree(96, 678, 0.8, false),
  tree(126, 684, 0.6, false),
  tree(360, 686, 0.55, false),
  '<path class="g2" d="M0 686 Q80 668 170 684 T330 678 T400 684 V800 H0Z"/>',
].join('')

// 썰매 행렬: 순록 두 마리가 왼쪽으로 달리고, 산타는 초록 선물 자루를 싣고 뒤따른다.
const deer = (dx: number, lead: boolean, k: number): string =>
  [
    `<g transform="translate(${dx} 0)"><g class="hop" style="animation-delay:${-k * 0.35}s">`,
    '<path d="M-14 0 C-14 -7 13 -8 16 -1 C14 5 -11 6 -14 0Z" fill="#8a5a36"/>',
    '<path d="M-11 -3 L-17 -11" stroke="#8a5a36" stroke-width="4" stroke-linecap="round"/>',
    '<ellipse cx="-20" cy="-13" rx="4.6" ry="3.6" fill="#8a5a36"/>',
    `<circle cx="-24.2" cy="-12.4" r="${lead ? 1.9 : 1.2}" fill="${lead ? '#ff4b4b' : '#3a2416'}"/>`,
    '<path d="M-19 -16 L-21 -25 M-20.4 -21 L-25 -23 M-18 -16 L-14 -24 M-15 -20.5 L-11 -21.5" stroke="#6b4428" stroke-width="1.3" fill="none" stroke-linecap="round"/>',
    '<circle cx="-14" cy="-6" r="1.8" fill="#f2c14e"/>',
    '<path d="M-8 4 L-13 11 M-4 4 L-2 12 M8 4 L4 11 M12 3 L17 9" stroke="#6b4428" stroke-width="1.7" fill="none" stroke-linecap="round"/>',
    '<path d="M16 -2 L20 -5" stroke="#f4ead6" stroke-width="2.4" stroke-linecap="round"/>',
    '</g></g>',
  ].join('')

const SLEIGH = [
  '<path d="M-78 -8 L-60 -7 M-38 -6 L2 -3" stroke="#e2b85a" stroke-width="0.9" fill="none"/>',
  deer(-46, true, 0),
  deer(-6, false, 1),
  // 썰매 몸통과 금빛 장식, 앞쪽(왼쪽)으로 말린 활주부.
  '<path d="M4 -4 Q6 9 22 9 L40 9 Q47 9 47 1 L47 -12 Q40 -7 31 -9 L10 -9 Q3 -10 4 -4Z" fill="#c22f45"/>',
  '<path d="M8 3 Q22 6 44 2" stroke="#f2c14e" stroke-width="1.1" fill="none"/>',
  '<path d="M12 9 L12 15 M36 9 L36 15" stroke="#e2b85a" stroke-width="1.4"/>',
  '<path d="M50 15 L8 15 Q-1 15 0 8" stroke="#e2b85a" stroke-width="2" fill="none" stroke-linecap="round"/>',
  // 초록 선물 자루와 그 위로 삐져나온 선물 두 개.
  '<path d="M37 -9 Q35 -24 44 -26 Q53 -24 51 -9Z" fill="#2c7a4f"/>',
  '<rect x="38" y="-31" width="7" height="7" fill="#f2c14e"/><rect x="41" y="-31" width="1.6" height="7" fill="#c22f45"/>',
  '<rect x="46" y="-29" width="6" height="5" fill="#4f8fe0"/><rect x="48.4" y="-29" width="1.4" height="5" fill="#f4ead6"/>',
  // 산타: 빨간 외투, 검은 띠, 흰 수염, 뒤로 넘어간 모자.
  '<circle cx="26" cy="-14" r="7.5" fill="#c22f45"/>',
  '<rect x="18.6" y="-12.5" width="14.8" height="2.4" fill="#2a1d17"/><rect x="24.6" y="-12.8" width="3" height="3" fill="#f2c14e"/>',
  '<circle cx="26" cy="-26" r="5" fill="#f3d6bd"/>',
  '<path d="M21.5 -25 Q26 -14 30.5 -25 Q26 -22 21.5 -25Z" fill="#fffaf0"/>',
  '<path d="M21 -28 Q26 -36 33 -33 L36 -27 Q29 -30 21 -28Z" fill="#c22f45"/>',
  '<circle cx="36.5" cy="-26.5" r="2" fill="#fffaf0"/>',
  '<path d="M21 -28.5 L31 -28.5" stroke="#fffaf0" stroke-width="2.2" stroke-linecap="round"/>',
  '<path d="M20 -15 L13 -9" stroke="#c22f45" stroke-width="3.6" stroke-linecap="round"/><circle cx="12" cy="-8.4" r="1.9" fill="#f3d6bd"/>',
].join('')

// 메시지를 보낼 때 잠깐 쏟아지는 굵은 눈. 한 번만 떨어지고 화면 아래로 사라진다.
const BURST_MS = 6000
const burst = atom({ plugin: 'christmas-theme', key: 'burst' } as const, 0, { shape: 'burst-1' })
const rndBurst = seeded(77)
const BURST = [
  '<style>.bf{fill:#ffffff;stroke:#ffe9a8;stroke-width:.6;animation-name:pour;animation-timing-function:ease-in;animation-iteration-count:1;animation-fill-mode:both}',
  '@keyframes pour{from{transform:translate(0,0)}to{transform:translate(var(--d),860px)}}',
  '@media (prefers-reduced-motion:reduce){.bf{display:none}}</style>',
  ...Array.from({ length: 90 }, () => {
    const x = Math.round(rndBurst() * 400)
    const r = (1.6 + rndBurst() * 2.6).toFixed(1)
    const duration = (2.6 + rndBurst() * 1.8).toFixed(2)
    const delay = (rndBurst() * 1.2).toFixed(2)
    const drift = Math.round(rndBurst() * 40 - 20)
    return `<circle class="bf" cx="${x}" cy="-12" r="${r}" style="--d:${drift}px;animation-duration:${duration}s;animation-delay:${delay}s"/>`
  }),
].join('')

const SCENE = [
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 800" preserveAspectRatio="xMidYMax slice">',
  '<defs>',
  '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop class="k0" offset="0"/><stop class="k1" offset="1"/></linearGradient>',
  '<linearGradient id="edge" x1="0" y1="0" x2="1" y2="0"><stop class="e0" offset="0"/><stop class="e0" offset="1" stop-opacity="0"/></linearGradient>',
  '<filter id="neon" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>',
  '<radialGradient id="aur1"><stop offset="0" stop-color="#2bffb1" stop-opacity=".55"/><stop offset="1" stop-color="#2bffb1" stop-opacity="0"/></radialGradient>',
  '<radialGradient id="aur2"><stop offset="0" stop-color="#c45bff" stop-opacity=".45"/><stop offset="1" stop-color="#c45bff" stop-opacity="0"/></radialGradient>',
  '</defs>',
  '<style>',
  '.k0{stop-color:#e4ede2}.k1{stop-color:#d2e0cf}.e0{stop-color:#d2e0cf}',
  '.fk{fill:#ffffff;stroke:#9fb6c4;stroke-width:.5;opacity:.55}',
  '.wire{fill:none;stroke:#b88a2a;stroke-width:1}.glow{opacity:.45}.spk{fill:#fff7d6}.aur{opacity:.55}',
  '.g1{fill:#eef4ec}.g2{fill:#f8fbf6}.tr{fill:#2f6b48}.tr2{fill:#3d7d57}.trk{fill:#6b4a32}.st{fill:#e2a92b}',
  '@media (prefers-color-scheme: dark){.k0{stop-color:#040816}.k1{stop-color:#0a1d26}.e0{stop-color:#0a1d26}.fk{fill:#ffffff;stroke:none;opacity:.85}.wire{stroke:#ffcf5a;stroke-width:1.2}.glow{opacity:.85}.g1{fill:#0f2530}.g2{fill:#132e38}.tr{fill:#0e3b2c;stroke:#4dffa6;stroke-width:1.3}.tr2{fill:#11473a;stroke:#4dffa6;stroke-width:1.3}.trk{fill:#3b2a1d}.st{fill:#ffe27a}.spk{fill:#ffffff}.aur{opacity:1}}',
  '.sn{animation-name:sink;animation-timing-function:linear;animation-iteration-count:infinite}',
  '@keyframes sink{from{transform:translateY(-820px)}to{transform:translateY(820px)}}',
  '.w0{animation:sway 6s ease-in-out infinite alternate}.w1{animation:sway 8s ease-in-out -3s infinite alternate}.w2{animation:sway 10s ease-in-out -5s infinite alternate}',
  '@keyframes sway{from{transform:translateX(-12px)}to{transform:translateX(12px)}}',
  '.bulb,.glow{animation-name:twinkle;animation-timing-function:ease-in-out;animation-iteration-count:infinite;animation-direction:alternate}',
  '@keyframes twinkle{from{fill-opacity:1}to{fill-opacity:.15}}',
  '.spk{transform-box:fill-box;transform-origin:center;animation:sparkle 2s ease-in-out infinite alternate}',
  '@keyframes sparkle{from{opacity:.15;transform:scale(.4) rotate(0deg)}to{opacity:1;transform:scale(1.15) rotate(45deg)}}',
  '.aur{animation:aur 7s ease-in-out infinite alternate}',
  '@keyframes aur{from{transform:translateX(-30px)}to{transform:translateX(30px)}}',
  '.ride{animation:glide 66s linear -30s infinite}',
  '@keyframes glide{0%{transform:translate(300px,-18px)}50%{transform:translate(20px,-36px)}100%{transform:translate(-280px,-12px)}}',
  '.hop{animation:hop 1.3s ease-in-out infinite}',
  '@keyframes hop{0%,100%{transform:translateY(0)}50%{transform:translateY(-2.5px)}}',
  '@media (prefers-reduced-motion:reduce){.sn,.fk,.ride,.hop,.bulb,.glow,.spk,.aur{animation:none}}',
  '</style>',
  '<rect width="400" height="800" fill="url(#sky)"/>',
  '<g class="aur"><ellipse cx="120" cy="260" rx="230" ry="90" fill="url(#aur1)"/><ellipse cx="300" cy="360" rx="200" ry="80" fill="url(#aur2)"/><ellipse cx="110" cy="600" rx="170" ry="34" fill="url(#aur1)"/><ellipse cx="290" cy="640" rx="170" ry="30" fill="url(#aur2)"/></g>',
  `<g filter="url(#neon)">${SPARK}</g>`,
  `<g filter="url(#neon)">${SNOW}</g>`,
  `<g filter="url(#neon)">${GARLAND}</g>`,
  `<g filter="url(#neon)">${GROUND}</g>`,
  `<g filter="url(#neon)">${SPARK_LOW}</g>`,
  '<rect x="0" y="0" width="40" height="800" fill="url(#edge)"/>',
  `<g transform="translate(220 560) scale(1.2)" opacity=".75" filter="url(#neon)"><g class="ride">${SLEIGH}</g></g>`,
  '</svg>',
].join('')

// 보낸 말풍선 테두리 전구: 한 칸(16pt)에 두 알씩 담아 그 크기 그대로 반복한다. 말풍선이 작아도 전구가 눌리지 않는다.
const dot = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
// 전구 색은 이름 붙은 색으로 둬서 라이트·다크를 따라간다: 낮엔 불 끈 깊은 색 유리알, 밤엔 밝게 켜진 전구.
// 파랑은 이름 붙은 색이 없어 두 모드에 다 어울리는 중간 파랑 하나로 둔다.
const RED = { glow: 'bg-accent', core: 'fill-accent' } as const
const GREEN = { glow: 'bg-success', core: 'fill-success' } as const
const GOLD = { glow: 'bg-warning', core: 'fill-warning' } as const
const BLUE = { glow: '#4f8fe033', core: '#4f8fe0' } as const
type Bulb = typeof RED | typeof GREEN | typeof GOLD | typeof BLUE
const bulb = (x: number, y: number, c: Bulb) => [
  { d: dot(x, y, 3.6), color: c.glow },
  { d: dot(x, y, 2.2), color: c.core },
]
const LIGHTS = [
  ...bulb(20, 4, RED), ...bulb(28, 4, GREEN),
  ...bulb(20, 44, GOLD), ...bulb(28, 44, BLUE),
  ...bulb(4, 20, BLUE), ...bulb(4, 28, GOLD),
  ...bulb(44, 20, GREEN), ...bulb(44, 28, RED),
  ...bulb(6.5, 6.5, GOLD), ...bulb(41.5, 6.5, BLUE),
  ...bulb(6.5, 41.5, GREEN), ...bulb(41.5, 41.5, RED),
]

// 말풍선 테두리 금색: 낮엔 진한 금색 실선, 밤엔 밝은 금빛 네온. 모드별로 색을 줄 수 있는 칸이
// 메시지 색 넷뿐이라 쓰지 않는 bg-assistant-message 칸에 담고, 답변 쪽엔 투명 규칙을 따로 둔다.
theme.inputs = {
  ...theme.inputs,
  light: { ...theme.inputs?.light, 'bg-assistant-message': '#9a6f1f' },
  dark: { ...theme.inputs?.dark, 'bg-assistant-message': '#ffd56b' },
}

const LOOK: ThemeSetArgs = {
  colors: theme,
  // 대화창 전체에 테두리 없는 눈 안개를 고르게 깔아, 상자 없이도 글이 읽히게 한다.
  backdrop: { scene: 'promptwhat-christmas-neon', glass: { blur: 0, opacity: 0.75 } },
}

const STYLED: ThemeSetArgs = {
  ...LOOK,
  style: {
    // 상자 없이 읽히도록 글자를 한 단계 굵게.
    Text: { fontWeight: 'medium' },
    // 답변은 상자 없이 그대로: 테두리 금색을 담아 둔 칸이 답변 바탕으로 번지지 않게 막는다.
    AssistantMessage: { backgroundColor: 'transparent' },
    // 보낸 말풍선: 금빛 네온 선을 따라 크리스마스 전구가 둘러진 테두리, 둘레엔 은은한 빛 번짐.
    UserMessage: {
      backgroundColor: 'surface-1',
      padding: 16,
      shadow: { blur: 14, color: 'bg-warning' },
      fill: {
        vector: {
          viewBox: 48,
          repeat: true,
          slice: 16,
          paths: [
            { d: 'M10 4H38Q44 4 44 10V38Q44 44 38 44H10Q4 44 4 38V10Q4 4 10 4Z', color: 'surface-1' },
            { d: 'M10 4H38Q44 4 44 10V38Q44 44 38 44H10Q4 44 4 38V10Q4 4 10 4Z', color: 'bg-assistant-message', strokeWidth: 1.4 },
            ...LIGHTS,
          ],
        },
      },
    },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    try {
      await $.theme.set(STYLED)
    } catch (error) {
      // 이 앱 판이 style을 받지 않으면 색·배경만이라도 입힌다.
      $.ui.log(String(error))
      await $.theme.set(LOOK)
    }
    // 방이 막 열릴 땐 앱이 아직 안 붙어 있을 수 있다. 그 이유 문구는 상태줄에 띄우지 않는다.
    $.ui.status(undefined)

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, async ($, e, next) => {
    if (e.surface !== 'desktop') {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)
    const id = await read($, burst)
    const source = id > 0 ? SCENE.replace('</svg>', `<g id="b${id}" filter="url(#neon)">${BURST}</g></svg>`) : SCENE

    return <Svg source={source} alt="눈 내리는 크리스마스 숲 위로 썰매가 지나간다" isInteractive />
  })

  // 데스크톱 입력창은 글자 칠하기를 받지 않아서, 대신 보내는 순간 눈이 한바탕 쏟아진다.
  on('prompt.submit', async ($, e, next) => {
    const result = await next(e)

    if (e.origin.kind === 'composer') {
      const id = Math.round(await $.clock.now()) % 1000000

      await update($, burst, () => id)
      $.clock.after(BURST_MS, async () => {
        await update($, burst, current => (current === id ? 0 : current))
      })
    }

    return result
  })
}
