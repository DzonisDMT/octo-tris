import test from 'node:test';
import assert from 'node:assert/strict';
import { SKINS, skinById, contrast, lineClearFx, sevenSeg } from '../skins.js';

const PIECES = ['I', 'O', 'T', 'S', 'Z', 'J', 'L'];

test('catalogue has ten skins and no score gates', () => {
  assert.deepEqual(SKINS.map(s => s.id), [
    'classic-grey', 'color-lime', 'blackout-sp', 'clear-purple', 'brick-classic',
    'pastel-lilac', 'brick-builder', 'arcade-purple', 'pastel-pink', 'octo-boy'
  ]);
  for (const skin of SKINS) {
    assert.equal(skin.unlock, undefined, skin.id);
    assert.equal(skinById(skin.id).id, skin.id);
  }
  assert.equal(skinById('missing').id, 'classic-grey');
});

test('every theme keeps WCAG AA text and a distinct piece identity', () => {
  for (const skin of SKINS) {
    assert.ok(contrast(skin.ink, skin.lcd) >= 4.5, skin.id + ' ink on lcd');
    assert.ok(contrast(skin.ink, skin.playfield) >= 4.5, skin.id + ' ink on playfield');
    assert.ok(contrast(skin.octavio, skin.lcd) >= 4.5, skin.id + ' octavio on lcd');
    const shell = skin.shell;
    assert.ok(contrast(shell.chrome, shell.body) >= 4.5, skin.id + ' chrome');
    assert.ok(contrast(shell.btnInk, shell.btn) >= 4.5, skin.id + ' buttons');
    assert.ok(contrast(shell.dpadInk, shell.dpad) >= 4.5, skin.id + ' dpad');
    assert.ok(contrast(shell.smallInk, shell.small) >= 4.5, skin.id + ' small buttons');
    assert.equal(Object.keys(skin.pieces).join(','), PIECES.join(','));
    if (skin.mono && skin.brick === 'bevel') {
      const glyphs = PIECES.map(id => skin.pieces[id].glyph);
      assert.equal(new Set(glyphs).size, 7, skin.id + ' glyphs');
    } else if (skin.mono) {
      const patterns = PIECES.map(id => skin.pieces[id].pattern);
      assert.equal(new Set(patterns).size, 7, skin.id + ' patterns');
    } else {
      const colors = PIECES.map(id => skin.pieces[id].body.toLowerCase());
      assert.equal(new Set(colors).size, 7, skin.id + ' hues');
    }
  }
});

test('line clears stay within the particle cap', () => {
  for (const skin of SKINS) {
    const full = lineClearFx(skin, 10, 10, 20, 0, false);
    const calm = lineClearFx(skin, 10, 10, 20, 0, true);
    assert.ok(full.length <= 17, skin.id + ' ' + full.length);
    assert.equal(calm.length, 1, skin.id + ' reduced');
    assert.equal(calm[0].k, 'band');
  }
  const digits = sevenSeg(12840);
  assert.match(digits, /class="digit"/);
  assert.equal(digits.match(/class="digit"/g).length, 5);
});
