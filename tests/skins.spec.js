import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const SKINS = [
  'classic-grey', 'color-lime', 'blackout-sp', 'clear-purple', 'brick-classic',
  'pastel-lilac', 'brick-builder', 'arcade-purple', 'pastel-pink', 'octo-boy'
];

async function boot(page, best = 0, skin = 'classic-grey') {
  await page.goto('/');
  await page.evaluate(({ best, skin }) => {
    localStorage.setItem('octo-best', String(best));
    localStorage.setItem('octo-skin', skin);
    localStorage.setItem('octo-nickname', 'Tester');
  }, { best, skin });
  await page.reload();
  await expect(page.locator('.version')).toContainText('v0.7.0');
  await expect(page.locator('body')).toHaveAttribute('data-skin', skin);
}

async function pixel(page, x, y) {
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  return page.evaluate(({ x, y }) => {
    const ctx = document.getElementById('b').getContext('2d');
    const d = ctx.getImageData(x, y, 1, 1).data;
    return [d[0], d[1], d[2], d[3]];
  }, { x, y });
}

test('switches every unlocked skin and keeps the choice', async ({ page }) => {
  await boot(page, 100000);
  await page.getByRole('button', { name: 'Choose skin' }).click();
  await expect(page.getByRole('dialog', { name: 'SKINS' })).toBeVisible();
  await expect(page.locator('.skinCard')).toHaveCount(10);

  await page.locator('.skinCard[data-skin-id="octo-boy"]').click();
  await expect(page.locator('#skinToast')).toContainText('Skin equipped: OCTO BOY');
  await expect(page.locator('body')).toHaveAttribute('data-skin', 'octo-boy');
  await expect(page.locator('#wordmark')).toHaveText('OCTO BOY');
  await expect(page.locator('#bSkin')).toHaveText('SKIN');

  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog', { name: 'SKINS' })).toBeHidden();

  await page.reload();
  await expect(page.locator('body')).toHaveAttribute('data-skin', 'octo-boy');
  await expect(page.locator('#wordmark')).toHaveText('OCTO BOY');
});

test('locks follow the best score', async ({ page }) => {
  await boot(page, 0);
  await page.getByRole('button', { name: 'Choose skin' }).click();
  const lime = page.locator('.skinCard[data-skin-id="color-lime"]');
  await expect(lime).toHaveAttribute('data-locked', 'true');
  await expect(lime).toContainText('500');
  await expect(page.locator('.skinCard[data-skin-id="blackout-sp"]')).toContainText('10,000');
  await expect(page.locator('.skinCard[data-skin-id="brick-builder"]')).toContainText('25,000');
  await expect(page.locator('.skinCard[data-skin-id="clear-purple"]')).toContainText('50,000');
  await expect(page.locator('.skinCard[data-skin-id="octo-boy"]')).toContainText('5,000');

  await lime.click();
  await expect(page.locator('body')).toHaveAttribute('data-skin', 'classic-grey');
  await expect(page.locator('#skinEquip')).toHaveText('LOCKED');

  await page.getByRole('tab', { name: 'Locked', exact: true }).click();
  await expect(page.locator('.skinCard')).toHaveCount(9);
  await page.getByRole('tab', { name: 'Unlocked', exact: true }).click();
  await expect(page.locator('.skinCard')).toHaveCount(1);
  await page.keyboard.press('Escape');

  await page.evaluate(() => localStorage.setItem('octo-best', '500'));
  await page.reload();
  await page.getByRole('button', { name: 'Choose skin' }).click();
  await page.locator('.skinCard[data-skin-id="color-lime"]').click();
  await expect(page.locator('body')).toHaveAttribute('data-skin', 'color-lime');
  await expect(page.locator('#skinToast')).toContainText('Skin equipped: Color Lime');
});

test('screen theme, ghost and mirror stay distinct', async ({ page }) => {
  await boot(page, 100000, 'color-lime');
  await page.evaluate(() => window.__octo.showFixture());
  const lime = await pixel(page, 8, 8);
  // Pale lime playfield #D8F08A.
  expect(lime[0]).toBeGreaterThan(200);
  expect(lime[1]).toBeGreaterThan(220);

  await page.evaluate(() => window.__octo.applySkin('classic-grey'));
  const grey = await pixel(page, 8, 8);
  // DMG playfield #8BAC0F.
  expect(grey[0]).toBeGreaterThan(120);
  expect(grey[0]).toBeLessThan(160);
  expect(grey[1]).toBeGreaterThan(150);
  expect(grey[1]).toBeLessThan(190);

  // Ghost of the parked T sits above the stack. Its centre must be a faint mix, not a solid brick.
  const ghost = await pixel(page, 90, 12 * 20 + 10);
  const solid = [15, 56, 15];
  const distance = Math.abs(ghost[0] - solid[0]) + Math.abs(ghost[1] - solid[1]) + Math.abs(ghost[2] - solid[2]);
  expect(distance).toBeGreaterThan(80);

  await page.evaluate(() => window.__octo.applySkin('octo-boy'));
  const ink = await pixel(page, 90, 12 * 20 + 10);
  // Outline-only ghost leaves the sea field, not a solid #7A2E45 brick.
  const brick = [122, 46, 69];
  const gap = Math.abs(ink[0] - brick[0]) + Math.abs(ink[1] - brick[1]) + Math.abs(ink[2] - brick[2]);
  expect(gap).toBeGreaterThan(80);
  expect(ink[0]).toBeLessThan(80);

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.evaluate(() => window.__octo.splatRow(18));
  expect(await page.evaluate(() => window.__octo.fxCount())).toBeLessThanOrEqual(1);

  await page.evaluate(() => window.__octo.mirror());
  const mirror = await pixel(page, 8, 8);
  expect(mirror[0]).toBeLessThan(20);
  expect(mirror[1]).toBeLessThan(20);
  expect(mirror[2]).toBeLessThan(20);

});

test('a score past 500 unlocks Color Lime before game over', async ({ page }) => {
  await boot(page, 0);
  await page.getByRole('button', { name: 'PLAY GAME' }).click();
  await expect(page.locator('#ov')).toHaveClass(/hide/);
  await page.evaluate(() => window.__octo.addScore(500));
  await expect(page.locator('#ov')).toHaveClass(/hide/);
  await expect(page.locator('#skinToast')).toContainText('Skin unlocked: Color Lime');
  await page.getByRole('button', { name: 'Choose skin' }).click();
  await expect(page.locator('#skinProgress')).toContainText('500');
  await expect(page.locator('.skinCard[data-skin-id="color-lime"]')).toHaveAttribute('data-locked', 'false');
  await expect(page.locator('.skinCard[data-skin-id="blackout-sp"]')).toHaveAttribute('data-locked', 'true');
  await page.reload();
  await page.getByRole('button', { name: 'Choose skin' }).click();
  await expect(page.locator('.skinCard[data-skin-id="color-lime"]')).toHaveAttribute('data-locked', 'false');
  await expect(page.locator('#skinProgress')).toContainText('500');
});

test('a saved best unlocks skins before the current game', async ({ page }) => {
  await boot(page, 10000);
  await page.getByRole('button', { name: 'Choose skin' }).click();
  await expect(page.locator('#skinProgress')).toContainText('10,000');
  await expect(page.locator('.skinCard[data-skin-id="color-lime"]')).toHaveAttribute('data-locked', 'false');
  await expect(page.locator('.skinCard[data-skin-id="blackout-sp"]')).toHaveAttribute('data-locked', 'false');
  await expect(page.locator('.skinCard[data-skin-id="brick-builder"]')).toHaveAttribute('data-locked', 'true');
});

test('game over posts the score to the leaderboard', async ({ page }) => {
  let posted = null;
  await page.route('**/api/**', async route => {
    const url = route.request().url();
    if (url.includes('/api/player')) {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ nickname: 'Tester', octavioId: 'OCTO-ABCDE-1234-5678' })
      });
      return;
    }
    if (url.includes('/api/score') && route.request().method() === 'POST') {
      posted = route.request().postDataJSON();
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ ok: true, score: posted.score })
      });
      return;
    }
    await route.fulfill({ status: 200, contentType: 'application/json', body: '{}' });
  });
  await boot(page, 0);
  await page.getByRole('button', { name: 'PLAY GAME' }).click();
  await expect(page.locator('#ov')).toHaveClass(/hide/);
  await page.evaluate(() => {
    window.__octo.addScore(640);
    window.__octo.finish();
  });
  await expect(page.locator('#ov')).toContainText('SCORE SENT TO THE GLOBAL BOARD');
  expect(posted).toMatchObject({ score: 640, lines: 0, level: 1, octavioId: 'OCTO-ABCDE-1234-5678' });
});

test('axe contrast and names on the board and the picker', async ({ page }) => {
  await boot(page, 100000);
  await page.getByRole('button', { name: 'PLAY GAME' }).click();
  await expect(page.locator('#ov')).toHaveClass(/hide/);

  for (const id of SKINS) {
    await page.evaluate(skin => window.__octo.applySkin(skin), id);
    await expect(page.locator('body')).toHaveAttribute('data-skin', id);
    const results = await new AxeBuilder({ page })
      .include('.gb')
      .analyze();
    const bad = results.violations.filter(v => v.id === 'color-contrast' || v.id === 'button-name' || v.impact === 'critical');
    expect(bad, id + ' ' + JSON.stringify(bad, null, 2)).toEqual([]);
  }

  await page.getByRole('button', { name: 'Choose skin' }).click();
  const picker = await new AxeBuilder({ page }).include('#skinModal').analyze();
  const pickerBad = picker.violations.filter(v => v.id === 'color-contrast' || v.id === 'button-name' || v.impact === 'critical');
  expect(pickerBad, JSON.stringify(pickerBad, null, 2)).toEqual([]);
});
