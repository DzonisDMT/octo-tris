// Skin catalogue and canvas theme drawing for OCTO-TRIS.
// Piece order matches the live shapes: I, O, T, S, Z, J, L.

export const PIECE_NAMES = ['I', 'O', 'T', 'S', 'Z', 'J', 'L'];

const CLASSIC_DARK = '#0F380F';
const CLASSIC_MID = '#306230';
const CLASSIC_LIGHT = '#9BBC0F';

function piece(body, extra = {}) {
  return { body, ...extra };
}

function shell(fields) {
  return fields;
}

export const SKINS = [
  {
    id: 'classic-grey',
    name: 'Classic Grey',
    rarity: 'Starter',
    unlock: 0,
    blurb: '4-shade green bricks with a centre glyph on each piece',
    wordmark: 'OCTO-TRIS',
    shape: 'classic',
    brick: 'bevel',
    clear: 'blink',
    mono: true,
    sevenSeg: false,
    scoreSize: 16,
    scanlines: false,
    ghostOutlineOnly: false,
    lcd: '#9BBC0F',
    playfield: '#8BAC0F',
    ink: CLASSIC_DARK,
    octavio: CLASSIC_DARK,
    grid: 'rgba(15,56,15,0.27)',
    ghost: CLASSIC_DARK,
    highlight: CLASSIC_LIGHT,
    particle: CLASSIC_LIGHT,
    glow: 'transparent',
    pageBg: '#3A3C34',
    edge: '#3A3C34',
    shell: shell({
      body: '#D7D2C2', chrome: '#1A120C', bezel: '#3A3830',
      btn: '#5E3E86', btnInk: '#F7F0FC', btnShadow: '#3A2458',
      dpad: '#2E2E2E', dpadInk: '#E6E6E6',
      small: '#5C5648', smallInk: '#F3EFE2', shadow: '#8A8474'
    }),
    pieces: {
      I: piece(CLASSIC_DARK, { glyph: 'bar' }),
      O: piece(CLASSIC_MID, { glyph: 'ring' }),
      T: piece(CLASSIC_DARK, { glyph: 'stem' }),
      S: piece(CLASSIC_MID, { glyph: 'bars' }),
      Z: piece(CLASSIC_DARK, { glyph: 'plus' }),
      J: piece(CLASSIC_MID, { glyph: 'dots' }),
      L: piece(CLASSIC_DARK, { glyph: 'diag' })
    }
  },
  {
    id: 'color-lime',
    name: 'Color Lime',
    rarity: 'Common',
    unlock: 500,
    blurb: 'Bright bricks on a pale lime field',
    wordmark: 'OCTO-TRIS',
    shape: 'lime',
    brick: 'round',
    clear: 'dots',
    mono: false,
    sevenSeg: false,
    scoreSize: 16,
    scanlines: false,
    ghostOutlineOnly: false,
    lcd: '#C8E86A',
    playfield: '#D8F08A',
    ink: '#1A120C',
    octavio: '#3A5814',
    grid: 'rgba(26,58,26,0.20)',
    ghost: '#1A120C',
    highlight: '#FFFFFF',
    particle: '#1A120C',
    glow: 'transparent',
    pageBg: '#B8C83C',
    edge: '#B8C83C',
    shell: shell({
      body: '#C5D64A', chrome: '#1A120C', bezel: '#3E4E14',
      btn: '#E0B020', btnInk: '#1A120C', btnShadow: '#8A6A08',
      dpad: '#2A2A2A', dpadInk: '#F0F0F0',
      small: '#3E4E14', smallInk: '#F3F6D4', shadow: '#6A8018'
    }),
    pieces: {
      I: piece('#E83020'), O: piece('#2070E8'), T: piece('#9030C8'),
      S: piece('#20B848'), Z: piece('#E8C020'), J: piece('#E85810'), L: piece('#18C0C8')
    }
  },
  {
    id: 'blackout-sp',
    name: 'Blackout SP',
    rarity: 'Rare',
    unlock: 10000,
    blurb: 'Backlit dark field, neon bricks, faint grid',
    wordmark: 'BLACKOUT',
    shape: 'clamshell',
    brick: 'neon',
    clear: 'flash',
    mono: false,
    sevenSeg: false,
    scoreSize: 16,
    scanlines: false,
    ghostOutlineOnly: false,
    lcd: '#0A1018',
    playfield: '#070A10',
    ink: '#EFE9D6',
    octavio: '#7AB8C8',
    grid: 'rgba(50,160,190,0.20)',
    ghost: '#3DFFCE',
    highlight: '#FFFFFF',
    particle: '#EFE9D6',
    glow: 'rgba(50,160,190,0.55)',
    pageBg: '#070A10',
    edge: '#1A4A58',
    shell: shell({
      body: '#12151C', chrome: '#EFE9D6', bezel: '#07080C',
      btn: '#E07A28', btnInk: '#1A120C', btnShadow: '#6A2E08',
      dpad: '#2A2E36', dpadInk: '#EFE9D6',
      small: '#243038', smallInk: '#EFE9D6', shadow: '#050608'
    }),
    pieces: {
      I: piece('#FF3B7A'), O: piece('#3DFFCE'), T: piece('#FF8A2A'),
      S: piece('#7A5CFF'), Z: piece('#FFE14A'), J: piece('#2AD0FF'), L: piece('#C6FF4A')
    }
  },
  {
    id: 'clear-purple',
    name: 'Clear Purple',
    rarity: 'Legendary',
    unlock: 50000,
    blurb: 'Glassy bricks over circuit lines',
    wordmark: 'OCTO-TRIS',
    shape: 'glass',
    brick: 'glass',
    clear: 'shards',
    mono: false,
    sevenSeg: false,
    scoreSize: 16,
    scanlines: false,
    ghostOutlineOnly: false,
    lcd: '#2A1848',
    playfield: '#24143E',
    ink: '#EFE9D6',
    octavio: '#C8B0F0',
    grid: 'rgba(155,122,212,0.16)',
    ghost: '#E0D0FF',
    highlight: '#FFFFFF',
    particle: '#E0D0FF',
    glow: 'transparent',
    pageBg: '#2A1848',
    edge: '#2A1848',
    shell: shell({
      body: '#2A1848', chrome: '#EFE9D6', bezel: '#140A24',
      btn: '#C8B0F0', btnInk: '#1A1028', btnShadow: '#6A5098',
      dpad: '#1A1028', dpadInk: '#EFE9D6',
      small: '#3A2860', smallInk: '#EFE9D6', shadow: '#140A24'
    }),
    pieces: {
      I: piece('#E070FF'), O: piece('#70D0FF'), T: piece('#C090FF'),
      S: piece('#A0FFC0'), Z: piece('#FFB0E0'), J: piece('#FF90B0'), L: piece('#F0E080')
    }
  },
  {
    id: 'brick-classic',
    name: 'Brick Classic',
    rarity: 'Common',
    unlock: 1000,
    blurb: 'Mono LCD, patterned bricks, 7-segment score',
    wordmark: 'OCTO BRICK',
    shape: 'brick',
    brick: 'pattern',
    clear: 'hollow',
    mono: true,
    sevenSeg: true,
    scoreSize: 16,
    scanlines: false,
    ghostOutlineOnly: false,
    lcd: '#A8B090',
    playfield: '#9AAA80',
    ink: '#1A120C',
    octavio: '#2A3020',
    grid: 'rgba(26,30,20,0.31)',
    ghost: '#1A120C',
    highlight: '#E4E0D0',
    particle: '#1A120C',
    glow: 'transparent',
    pageBg: '#F0EBE0',
    edge: '#F0EBE0',
    shell: shell({
      body: '#E4E0D4', chrome: '#1A120C', bezel: '#6A685C',
      btn: '#2A4E9A', btnInk: '#F4F7FF', btnShadow: '#142858',
      dpad: '#2C2C2C', dpadInk: '#EEEEEE',
      small: '#6A685C', smallInk: '#F7F4EA', shadow: '#8A8678'
    }),
    pieces: {
      I: piece('#1A120C', { pattern: 'solid' }),
      O: piece('#1A120C', { pattern: 'hollow' }),
      T: piece('#1A120C', { pattern: 'vhatch' }),
      S: piece('#1A120C', { pattern: 'hhatch' }),
      Z: piece('#1A120C', { pattern: 'plus' }),
      J: piece('#1A120C', { pattern: 'dots' }),
      L: piece('#1A120C', { pattern: 'diag' })
    }
  },
  {
    id: 'pastel-lilac',
    name: 'Pastel Lilac',
    rarity: 'Uncommon',
    unlock: 2500,
    blurb: 'Pastel bricks and pixel stars',
    wordmark: 'OCTO-TRIS',
    shape: 'lilac',
    brick: 'round',
    clear: 'stars',
    mono: false,
    sevenSeg: false,
    scoreSize: 16,
    scanlines: false,
    ghostOutlineOnly: false,
    lcd: '#E8DCF0',
    playfield: '#F2EAF8',
    ink: '#2A1840',
    octavio: '#6A4A80',
    grid: 'rgba(160,130,190,0.27)',
    ghost: '#6A4A80',
    highlight: '#FFFFFF',
    particle: '#6A4A80',
    glow: 'transparent',
    pageBg: '#D4C4E0',
    edge: '#D4C4E0',
    shell: shell({
      body: '#D8C6E8', chrome: '#2A1840', bezel: '#5A4870',
      btn: '#C43048', btnInk: '#FFF5F6', btnShadow: '#6E1828',
      dpad: '#4A4458', dpadInk: '#F6F2FA',
      small: '#5A4878', smallInk: '#F7F2FC', shadow: '#8A78A0'
    }),
    pieces: {
      I: piece('#E890B8'), O: piece('#A898E0'), T: piece('#C070C8'),
      S: piece('#88D0B8'), Z: piece('#F0C070'), J: piece('#90B8E8'), L: piece('#F0A0C8')
    }
  },
  {
    id: 'brick-builder',
    name: 'Brick Builder',
    rarity: 'Epic',
    unlock: 25000,
    blurb: 'Toy bricks with studs on a baseplate',
    wordmark: 'OCTO-TRIS',
    shape: 'builder',
    brick: 'stud',
    clear: 'studs',
    mono: false,
    sevenSeg: false,
    scoreSize: 16,
    scanlines: false,
    ghostOutlineOnly: false,
    lcd: '#7CB85A',
    playfield: '#6AAA4A',
    ink: '#1A120C',
    octavio: '#2A4018',
    grid: 'rgba(40,70,30,0.24)',
    ghost: '#1A120C',
    highlight: '#FFFFFF',
    particle: '#1A120C',
    glow: 'transparent',
    pageBg: '#C8C0B4',
    edge: '#C8C0B4',
    shell: shell({
      body: '#B4AA9E', chrome: '#1A120C', bezel: '#3A3E42',
      btn: '#C42A2A', btnInk: '#FFF5F4', btnShadow: '#6A1414',
      dpad: '#2E3236', dpadInk: '#F2F2F2',
      small: '#3A3E42', smallInk: '#F4F1EA', shadow: '#6A6660'
    }),
    pieces: {
      I: piece('#C42A2A'), O: piece('#2A6AB4'), T: piece('#7A2AB4'),
      S: piece('#2A8A3A'), Z: piece('#E8C020'), J: piece('#E86818'), L: piece('#1A1A1A')
    }
  },
  {
    id: 'arcade-purple',
    name: 'Arcade Purple',
    rarity: 'Uncommon',
    unlock: 3000,
    blurb: 'CRT scanlines, neon bricks, big score',
    wordmark: 'OCTO-TRIS',
    shape: 'arcade',
    brick: 'arcade',
    clear: 'scan',
    mono: false,
    sevenSeg: false,
    scoreSize: 20,
    scanlines: true,
    ghostOutlineOnly: false,
    lcd: '#14081E',
    playfield: '#12081A',
    ink: '#F0D36A',
    octavio: '#E0C4FF',
    grid: 'rgba(224,64,160,0.16)',
    ghost: '#2BFFF2',
    highlight: '#FFFFFF',
    particle: '#F0D36A',
    glow: 'rgba(224,64,160,0.45)',
    pageBg: '#3A1450',
    edge: '#3A1450',
    shell: shell({
      body: '#3A1458', chrome: '#EFE9D6', bezel: '#1A0818',
      btn: '#E8C84A', btnInk: '#1A120C', btnShadow: '#8A7420',
      dpad: '#1A0818', dpadInk: '#EFE9D6',
      small: '#5A2878', smallInk: '#EFE9D6', shadow: '#200818'
    }),
    pieces: {
      I: piece('#FF2BD6'), O: piece('#2BFFF2'), T: piece('#B43CFF'),
      S: piece('#7CFF3A'), Z: piece('#FFE14A'), J: piece('#FF5A1F'), L: piece('#4AACFF')
    }
  },
  {
    id: 'pastel-pink',
    name: 'Pastel Pink',
    rarity: 'Uncommon',
    unlock: 4000,
    blurb: 'Candy bricks and heart particles',
    wordmark: 'OCTO-TRIS',
    shape: 'pink',
    brick: 'round',
    clear: 'hearts',
    mono: false,
    sevenSeg: false,
    scoreSize: 16,
    scanlines: false,
    ghostOutlineOnly: false,
    lcd: '#FDE4EA',
    playfield: '#FFE8EE',
    ink: '#5A2030',
    octavio: '#7A3040',
    grid: 'rgba(196,80,100,0.20)',
    ghost: '#A05060',
    highlight: '#FFFFFF',
    particle: '#C45064',
    glow: 'transparent',
    pageBg: '#F4C4CC',
    edge: '#F4C4CC',
    shell: shell({
      body: '#F4C4CC', chrome: '#5A2030', bezel: '#8A5060',
      btn: '#E06080', btnInk: '#1A120C', btnShadow: '#8A3048',
      dpad: '#5A4850', dpadInk: '#FFF5F7',
      small: '#7A3040', smallInk: '#FFF0F3', shadow: '#C08090'
    }),
    pieces: {
      I: piece('#F07090'), O: piece('#F0A0C0'), T: piece('#E080C0'),
      S: piece('#90D0B0'), Z: piece('#F0C060'), J: piece('#90C0E8'), L: piece('#F09070')
    }
  },
  {
    id: 'octo-boy',
    name: 'OCTO BOY',
    rarity: 'Rare',
    unlock: 5000,
    blurb: 'Deep-sea field, sucker-dot bricks, ink-outline ghost',
    wordmark: 'OCTO BOY',
    shape: 'octo',
    brick: 'sucker',
    clear: 'ink',
    mono: false,
    sevenSeg: false,
    scoreSize: 16,
    scanlines: false,
    ghostOutlineOnly: true,
    lcd: '#0A2430',
    playfield: '#0A1E28',
    ink: '#EFE9D6',
    octavio: '#C8A070',
    grid: 'rgba(20,80,90,0.16)',
    ghost: '#1B1030',
    highlight: '#FFFFFF',
    particle: '#1B1030',
    glow: 'rgba(238,122,28,0.45)',
    pageBg: '#0A1E28',
    edge: '#EE7A1C',
    shell: shell({
      body: '#EE7A1C', chrome: '#1A120C', bezel: '#1A120C',
      btn: '#F3E6D0', btnInk: '#1A120C', btnShadow: '#C4B09A',
      dpad: '#2A2118', dpadInk: '#F3E6D0',
      small: '#2A2118', smallInk: '#EFE9D6', shadow: '#8A3208'
    }),
    pieces: {
      I: piece('#EE7A1C'), O: piece('#E86040'), T: piece('#7A2E45'),
      S: piece('#2A8A8A'), Z: piece('#F0A04A'), J: piece('#2B5A8A'), L: piece('#F0D36A')
    }
  }
];

export function skinById(id) {
  return SKINS.find(s => s.id === id) || SKINS[0];
}

export function isUnlocked(skin, best) {
  return Math.max(0, best | 0) >= skin.unlock;
}

export function nextUnlock(best) {
  const score = Math.max(0, best | 0);
  return SKINS.filter(s => s.unlock > score).sort((a, b) => a.unlock - b.unlock)[0] || null;
}

export function contrast(hex1, hex2) {
  const lum = hex => {
    const n = parseInt(hex.slice(1), 16);
    const ch = [n >> 16, (n >> 8) & 255, n & 255].map(v => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
  };
  const a = lum(hex1);
  const b = lum(hex2);
  const hi = Math.max(a, b);
  const lo = Math.min(a, b);
  return (hi + 0.05) / (lo + 0.05);
}

export function rgba(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return 'rgba(' + (n >> 16 & 255) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')';
}

function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const ch = c => Math.max(0, Math.min(255, c + amt));
  const r = ch(n >> 16);
  const g = ch((n >> 8) & 255);
  const b = ch(n & 255);
  return '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('');
}

function round(g, x, y, w, h, r) {
  g.beginPath();
  if (r && g.roundRect) g.roundRect(x, y, w, h, r);
  else g.rect(x, y, w, h);
}

function paintGlyph(g, px, py, glyph, color, C) {
  g.fillStyle = color;
  g.strokeStyle = color;
  g.lineWidth = 1.5;
  const cx = px + C / 2;
  const cy = py + C / 2;
  if (glyph === 'bar') g.fillRect(px + 4, cy - 1, C - 8, 2);
  else if (glyph === 'ring') {
    g.beginPath();
    g.arc(cx, cy, 4, 0, Math.PI * 2);
    g.stroke();
  } else if (glyph === 'plus') {
    g.fillRect(cx - 1, py + 5, 2, C - 10);
    g.fillRect(px + 5, cy - 1, C - 10, 2);
  } else if (glyph === 'bars') {
    g.fillRect(px + 4, cy - 3, C - 8, 2);
    g.fillRect(px + 4, cy + 2, C - 8, 2);
  } else if (glyph === 'stem') {
    g.fillRect(px + 5, cy - 2, C - 10, 2);
    g.fillRect(cx - 1, cy - 1, 2, 7);
  } else if (glyph === 'dots') {
    [[6, 6], [12, 6], [6, 12], [12, 12]].forEach(([dx, dy]) => {
      g.beginPath();
      g.arc(px + dx, py + dy, 1.3, 0, Math.PI * 2);
      g.fill();
    });
  } else if (glyph === 'diag') {
    g.beginPath();
    g.moveTo(px + 5, py + C - 6);
    g.lineTo(px + C - 5, py + 6);
    g.stroke();
  }
}

function paintPattern(g, px, py, pattern, ink, C) {
  g.save();
  g.strokeStyle = ink;
  g.fillStyle = ink;
  g.lineWidth = 2;
  g.strokeRect(px + 1.5, py + 1.5, C - 3, C - 3);
  if (pattern === 'solid') g.fillRect(px + 4, py + 4, C - 8, C - 8);
  else if (pattern === 'hollow') g.strokeRect(px + 5.5, py + 5.5, C - 11, C - 11);
  else if (pattern === 'plus') {
    g.fillRect(px + C / 2 - 1, py + 5, 2, C - 10);
    g.fillRect(px + 5, py + C / 2 - 1, C - 10, 2);
  } else if (pattern === 'hhatch') {
    for (let y = py + 5; y < py + C - 3; y += 3) g.fillRect(px + 4, y, C - 8, 1);
  } else if (pattern === 'vhatch') {
    for (let x = px + 5; x < px + C - 3; x += 3) g.fillRect(x, py + 4, 1, C - 8);
  } else if (pattern === 'dots') {
    for (let y = py + 5; y < py + C - 3; y += 4) {
      for (let x = px + 5; x < px + C - 3; x += 4) g.fillRect(x, y, 1.6, 1.6);
    }
  } else if (pattern === 'diag') {
    g.save();
    g.beginPath();
    g.rect(px + 3, py + 3, C - 6, C - 6);
    g.clip();
    g.lineWidth = 1;
    g.beginPath();
    for (let i = -C; i < C; i += 4) {
      g.moveTo(px + i, py + 3);
      g.lineTo(px + i + C, py + C - 3);
    }
    g.stroke();
    g.restore();
  }
  g.restore();
}

export function paintBrick(g, px, py, index, theme, C) {
  const name = PIECE_NAMES[index] || 'I';
  const spec = theme.pieces[name];
  const radius = theme.brick === 'pattern' || theme.brick === 'bevel' || theme.brick === 'arcade' ? 0 : 4;
  g.save();
  g.shadowBlur = 0;
  g.globalAlpha = 1;
  if (theme.brick === 'bevel') {
    const light = spec.body === CLASSIC_DARK ? CLASSIC_MID : CLASSIC_LIGHT;
    const dark = spec.body === CLASSIC_DARK ? '#071807' : CLASSIC_DARK;
    g.fillStyle = spec.body;
    g.fillRect(px + 1, py + 1, C - 2, C - 2);
    g.fillStyle = light;
    g.fillRect(px + 1, py + 1, C - 2, 2);
    g.fillRect(px + 1, py + 1, 2, C - 2);
    g.fillStyle = dark;
    g.fillRect(px + 1, py + C - 3, C - 2, 2);
    g.fillRect(px + C - 3, py + 1, 2, C - 2);
    paintGlyph(g, px, py, spec.glyph, CLASSIC_LIGHT, C);
  } else if (theme.brick === 'round') {
    g.fillStyle = spec.body;
    round(g, px + 1, py + 1, C - 2, C - 2, radius);
    g.fill();
    g.fillStyle = 'rgba(255,255,255,.55)';
    g.fillRect(px + 4, py + 3, 6, 3);
    g.fillStyle = 'rgba(0,0,0,.28)';
    g.fillRect(px + 3, py + C - 5, C - 6, 2);
  } else if (theme.brick === 'neon') {
    g.fillStyle = rgba(spec.body, 0.35);
    round(g, px, py, C, C, 5);
    g.fill();
    g.fillStyle = spec.body;
    round(g, px + 2, py + 2, C - 4, C - 4, 3);
    g.fill();
    g.strokeStyle = 'rgba(255,255,255,.9)';
    g.lineWidth = 1;
    round(g, px + 2, py + 2, C - 4, C - 4, 3);
    g.stroke();
    g.fillStyle = 'rgba(0,0,0,.38)';
    g.fillRect(px + 6, py + 6, 8, 8);
  } else if (theme.brick === 'glass') {
    g.fillStyle = rgba(spec.body, 0.67);
    round(g, px + 1, py + 1, C - 2, C - 2, 4);
    g.fill();
    g.strokeStyle = 'rgba(255,255,255,.75)';
    g.lineWidth = 1;
    round(g, px + 1, py + 1, C - 2, C - 2, 4);
    g.stroke();
    g.fillStyle = 'rgba(255,255,255,.5)';
    g.fillRect(px + 4, py + 3, 5, 2);
  } else if (theme.brick === 'pattern') {
    paintPattern(g, px, py, spec.pattern, theme.ink, C);
  } else if (theme.brick === 'stud') {
    g.fillStyle = spec.body;
    round(g, px + 1, py + 1, C - 2, C - 2, 3);
    g.fill();
    g.fillStyle = 'rgba(0,0,0,.3)';
    g.fillRect(px + 2, py + C - 5, C - 4, 3);
    g.fillStyle = shade(spec.body, 36);
    g.beginPath();
    g.arc(px + C / 2, py + C / 2 - 1, 4.2, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = 'rgba(0,0,0,.35)';
    g.lineWidth = 1;
    g.stroke();
    g.fillStyle = 'rgba(255,255,255,.75)';
    g.beginPath();
    g.ellipse(px + C / 2 - 1, py + C / 2 - 2.2, 1.6, 1.1, 0, 0, Math.PI * 2);
    g.fill();
  } else if (theme.brick === 'arcade') {
    g.fillStyle = spec.body;
    g.fillRect(px + 1, py + 1, C - 2, C - 2);
    g.fillStyle = 'rgba(0,0,0,.35)';
    g.fillRect(px + 4, py + 4, C - 8, C - 8);
    g.fillStyle = 'rgba(255,255,255,.75)';
    g.fillRect(px + 2, py + 2, 5, 2);
  } else if (theme.brick === 'sucker') {
    g.fillStyle = spec.body;
    round(g, px + 1, py + 1, C - 2, C - 2, 5);
    g.fill();
    g.fillStyle = 'rgba(255,255,255,.45)';
    g.beginPath();
    g.ellipse(px + C / 2, py + 5, 5, 2.1, 0, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = 'rgba(0,0,0,.4)';
    g.lineWidth = 1;
    g.beginPath();
    g.arc(px + C / 2, py + C / 2 + 2, 3.3, 0, Math.PI * 2);
    g.stroke();
    g.fillStyle = 'rgba(255,255,255,.65)';
    g.beginPath();
    g.arc(px + C / 2 - 0.8, py + C / 2 + 1.2, 1.15, 0, Math.PI * 2);
    g.fill();
  }
  g.restore();
}

export function paintGold(g, px, py, theme, C) {
  g.save();
  g.shadowBlur = 0;
  g.globalAlpha = 1;
  if (theme.mono) {
    g.fillStyle = theme.ink;
    g.fillRect(px + 1, py + 1, C - 2, C - 2);
    g.strokeStyle = theme.highlight;
    g.lineWidth = 1.5;
    g.strokeRect(px + 5, py + 5, C - 10, C - 10);
    g.fillStyle = theme.highlight;
    g.beginPath();
    g.arc(px + C / 2, py + C / 2, 1.7, 0, Math.PI * 2);
    g.fill();
  } else {
    const r = theme.brick === 'arcade' ? 0 : 4;
    g.fillStyle = '#FFD700';
    round(g, px + 1, py + 1, C - 2, C - 2, r);
    g.fill();
    g.strokeStyle = '#FFF6C2';
    g.lineWidth = 1.5;
    round(g, px + 1, py + 1, C - 2, C - 2, r);
    g.stroke();
    g.fillStyle = '#FFFBE6';
    g.fillRect(px + 4, py + 4, 2, 2);
    g.fillRect(px + C - 7, py + C - 7, 2, 2);
  }
  g.restore();
}

export function paintGhost(g, px, py, index, theme, C, specialHex) {
  g.save();
  g.shadowBlur = 0;
  g.shadowColor = 'rgba(0,0,0,0)';
  g.globalAlpha = 1;
  g.globalCompositeOperation = 'source-over';
  const name = PIECE_NAMES[index] || 'I';
  const body = specialHex || theme.pieces[name].body;
  const color = theme.ghostOutlineOnly ? theme.ghost : body;
  const r = theme.brick === 'pattern' || theme.brick === 'bevel' || theme.brick === 'arcade' ? 0 : 4;
  if (!theme.ghostOutlineOnly) {
    g.fillStyle = rgba(color, 0.27);
    round(g, px + 1, py + 1, C - 2, C - 2, r);
    g.fill();
  }
  g.strokeStyle = rgba(color, theme.ghostOutlineOnly ? 0.78 : 0.55);
  g.lineWidth = theme.ghostOutlineOnly ? 1.5 : 1;
  round(g, px + 2.5, py + 2.5, C - 5, C - 5, Math.max(0, r - 1));
  g.stroke();
  if (theme.ghostOutlineOnly) {
    g.strokeStyle = rgba(theme.ghost, 0.35);
    g.lineWidth = 2.5;
    round(g, px + 1, py + 1, C - 2, C - 2, r);
    g.stroke();
  }
  g.restore();
}

export function paintScanlines(g, w, h) {
  g.save();
  g.shadowBlur = 0;
  g.globalAlpha = 1;
  g.fillStyle = 'rgba(0,0,0,0.27)';
  for (let y = 0; y < h; y += 3) g.fillRect(0, y, w, 1);
  g.restore();
}

function pixelHeart(g, x, y, s, color) {
  g.fillStyle = color;
  g.fillRect(x, y, 2 * s, 2 * s);
  g.fillRect(x + 3 * s, y, 2 * s, 2 * s);
  g.fillRect(x, y + 2 * s, 5 * s, 2 * s);
  g.fillRect(x + s, y + 4 * s, 3 * s, s);
  g.fillRect(x + 2 * s, y + 5 * s, s, s);
}

export function createThemeBackground(theme, W, H, C) {
  const canvas = document.createElement('canvas');
  canvas.width = W * C;
  canvas.height = H * C;
  const g = canvas.getContext('2d');
  if (theme.id === 'octo-boy') {
    const grad = g.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, '#0E3040');
    grad.addColorStop(0.5, '#0A1E28');
    grad.addColorStop(1, '#061018');
    g.fillStyle = grad;
    g.fillRect(0, 0, canvas.width, canvas.height);
    g.strokeStyle = 'rgba(26,72,96,0.9)';
    g.lineWidth = 4;
    g.lineCap = 'round';
    for (let i = 0; i < 4; i++) {
      g.beginPath();
      const x0 = 18 + i * 48;
      for (let y = 0; y <= canvas.height; y += 6) {
        const x = x0 + Math.sin(y / 26 + i * 1.3) * 11;
        if (y === 0) g.moveTo(x, y);
        else g.lineTo(x, y);
      }
      g.stroke();
    }
    g.strokeStyle = 'rgba(200,230,236,0.28)';
    g.lineWidth = 1;
    for (let i = 0; i < 28; i++) {
      g.beginPath();
      g.arc((i * 53 + 10) % canvas.width, (i * 97 + 14) % canvas.height, 2 + (i % 4), 0, Math.PI * 2);
      g.stroke();
    }
    return canvas;
  }
  g.fillStyle = theme.playfield;
  g.fillRect(0, 0, canvas.width, canvas.height);
  if (theme.id === 'clear-purple') {
    g.strokeStyle = 'rgba(155,122,212,0.45)';
    g.lineWidth = 1;
    for (let y = 8; y < canvas.height; y += 32) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(36, y);
      g.lineTo(36, y + 14);
      g.lineTo(canvas.width, y + 14);
      g.stroke();
    }
    g.fillStyle = 'rgba(224,208,255,0.5)';
    for (let i = 0; i < 10; i++) g.fillRect((i * 47) % (canvas.width - 4), (i * 73) % (canvas.height - 4), 4, 4);
  } else if (theme.id === 'pastel-lilac') {
    g.fillStyle = 'rgba(106,74,128,0.35)';
    for (let i = 0; i < 24; i++) {
      const sx = (i * 41 + 8) % canvas.width;
      const sy = (i * 67 + 6) % canvas.height;
      g.fillRect(sx, sy - 2, 1, 5);
      g.fillRect(sx - 2, sy, 5, 1);
    }
  } else if (theme.id === 'pastel-pink') {
    for (let i = 0; i < 20; i++) pixelHeart(g, (i * 43 + 2) % (canvas.width - 8), (i * 71 + 2) % (canvas.height - 10), 1, 'rgba(196,80,100,0.28)');
  } else if (theme.id === 'brick-builder') {
    g.strokeStyle = 'rgba(40,70,30,0.4)';
    g.lineWidth = 1;
    for (let j = 0; j < H; j++) {
      for (let i = 0; i < W; i++) {
        g.beginPath();
        g.arc(i * C + C / 2, j * C + C / 2, 3, 0, Math.PI * 2);
        g.stroke();
      }
    }
  }
  return canvas;
}

const SEGMENTS = {
  0: '1111110',
  1: '0110000',
  2: '1101101',
  3: '1111001',
  4: '0110011',
  5: '1011011',
  6: '1011111',
  7: '1110000',
  8: '1111111',
  9: '1111011'
};

export function sevenSeg(value) {
  const text = String(Math.max(0, value | 0));
  return text.split('').map(ch => {
    const bits = SEGMENTS[ch] || SEGMENTS[0];
    const bars = bits.split('').map((on, i) => '<i class="seg s' + i + (on === '1' ? ' on' : '') + '"></i>').join('');
    return '<span class="digit" aria-hidden="true">' + bars + '</span>';
  }).join('');
}

export function lineClearFx(theme, row, W, C, now, reduced) {
  const y = row * C;
  const duration = reduced ? 140 : (theme.clear === 'stars' || theme.clear === 'hearts' || theme.clear === 'studs' || theme.clear === 'ink' ? 320 : 200);
  const fx = [{ k: 'band', y, t: now, d: duration, mode: theme.clear, light: theme.lcd, dark: theme.ink }];
  if (reduced || theme.clear === 'blink' || theme.clear === 'hollow' || theme.clear === 'flash') {
    if (!reduced && theme.clear === 'scan') fx.push({ k: 'scan', y, t: now, d: 200 });
    return fx;
  }
  const cy = y + C / 2;
  const plan = {
    dots: 10,
    shards: 6,
    stars: 12,
    hearts: 10,
    studs: 10,
    ink: 14,
    scan: 0
  };
  const count = Math.min(16, plan[theme.clear] || 0);
  for (let i = 0; i < count; i++) {
    const x = ((i + 0.5) * W * C) / Math.max(1, count);
    if (theme.clear === 'dots') fx.push({ k: 'drop', x, y: cy, vx: (i % 2 ? 1 : -1) * (30 + i * 6), vy: -40 - i * 8, r: 2.2, t: now, d: 300, color: theme.pieces[PIECE_NAMES[i % 7]].body });
    else if (theme.clear === 'stars') fx.push({ k: 'plus', x, y: cy, t: now, d: 300, color: theme.particle });
    else if (theme.clear === 'hearts') fx.push({ k: 'heart', x, y: cy, vy: -36 - (i % 4) * 10, t: now, d: 300, color: theme.particle });
    else if (theme.clear === 'shards') fx.push({ k: 'shard', x, y: cy, vx: (i % 2 ? 1 : -1) * 20, t: now, d: 280, color: theme.particle });
    else if (theme.clear === 'studs') fx.push({ k: 'stud', x, y: cy, t: now, d: 300, color: theme.pieces[PIECE_NAMES[i % 7]].body });
    else if (theme.clear === 'ink') fx.push({ k: 'blob', x, y: cy, r: 5 + (i % 3), t: now, d: 360, color: '#1B1030', glint: '#3A2858' });
  }
  if (theme.clear === 'scan') fx.push({ k: 'scan', y, t: now, d: 200 });
  return fx.slice(0, 17);
}
