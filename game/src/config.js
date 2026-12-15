// Second Look — layout, palette and tuning shared by every module.
export const W = 1280, H = 720;
export const PANEL = { w: 560, h: 430, y: 168, leftX: 48, rightX: 672 };
export const HINTS_PER_SCENE = 3;
export const MISTAKE_TIME_PENALTY = 5;      // seconds
export const HINT_SCORE_COST = 150;
export const FIND_BASE_SCORE = 100;
export const COMBO_STEP_SCORE = 25;
export const CLEAR_TIME_BONUS_PER_SECOND = 2;

export const INK = '#241a33';
export const PAPER = '#fdf6e3';
export const GOLD = '#ffb84d';
export const TEAL = '#2ec4b6';
export const CORAL = '#ff6b6b';
export const FONT_DISPLAY = 'Georgia, "Times New Roman", serif';
export const FONT_UI = '"Trebuchet MS", Verdana, sans-serif';

export function formatClock(totalSeconds) {
  const s = Math.max(0, Math.ceil(totalSeconds));
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}
export function rankFor(score, accuracy) {
  if (score >= 5200 && accuracy >= 0.85) return 'S — Eagle-eyed postmaster';
  if (score >= 4300) return 'A — Sharp-eyed sorter';
  if (score >= 3400) return 'B — Careful comparer';
  if (score >= 2400) return 'C — Casual glancer';
  return 'D — Postcards still mismatched';
}
