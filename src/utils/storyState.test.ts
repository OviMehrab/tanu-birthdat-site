import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advanceToScene,
  areAllBalloonsPopped,
  clampVolume,
  createInitialStoryState,
  formatCounter,
  getSceneProgressSegments,
  parseAutostartScene,
  popBalloonAtIndex,
  toBengaliDigits,
  TOTAL_SCENES,
} from './storyState';
import { STORY_COPY } from '../data/storyCopy';

test('toBengaliDigits converts ASCII numerals accurately', () => {
  assert.equal(toBengaliDigits(0), '০');
  assert.equal(toBengaliDigits(5), '৫');
  assert.equal(toBengaliDigits('2026'), '২০২৬');
});

test('formatCounter renders localized balloon progress', () => {
  assert.equal(formatCounter(0, 5, 'bn'), '০ / ৫');
  assert.equal(formatCounter(3, 5, 'bn'), '৩ / ৫');
  assert.equal(formatCounter(5, 5, 'en'), '5 / 5');
});

test('popBalloonAtIndex is idempotent and detects completion at 5 balloons', () => {
  let popped: number[] = [];
  assert.equal(areAllBalloonsPopped(popped), false);

  popped = popBalloonAtIndex(popped, 2);
  popped = popBalloonAtIndex(popped, 2); // duplicate click ignored
  assert.deepEqual(popped, [2]);

  popped = popBalloonAtIndex(popped, 99); // invalid index ignored
  assert.deepEqual(popped, [2]);

  for (const idx of [0, 1, 3, 4]) {
    popped = popBalloonAtIndex(popped, idx);
  }
  assert.deepEqual(popped, [0, 1, 2, 3, 4]);
  assert.equal(areAllBalloonsPopped(popped), true);
});

test('scene progress segments track 8 scenes and maxReachedScene', () => {
  let state = createInitialStoryState();
  assert.equal(state.currentScene, 1);
  assert.equal(state.language, 'bn');

  state = advanceToScene(state, 4);
  assert.equal(state.currentScene, 4);
  assert.equal(state.maxReachedScene, 4);

  const segments = getSceneProgressSegments(state.currentScene, state.maxReachedScene);
  assert.equal(segments.length, TOTAL_SCENES);
  assert.equal(segments[0]?.status, 'completed');
  assert.equal(segments[3]?.status, 'active');
  assert.equal(segments[4]?.status, 'upcoming');
  assert.equal(segments[3]?.accessible, true);
  assert.equal(segments[4]?.accessible, false);
});

test('parseAutostartScene supports ?autostart=1 and ?scene=N', () => {
  assert.equal(parseAutostartScene('?autostart=1'), 3);
  assert.equal(parseAutostartScene('?scene=6'), 6);
  assert.equal(parseAutostartScene('?scene=99'), undefined);
  assert.equal(parseAutostartScene(''), undefined);
});

test('clampVolume keeps audio level within [0, 1]', () => {
  assert.equal(clampVolume(-0.4), 0);
  assert.equal(clampVolume(1.5), 1);
  assert.equal(clampVolume(0.65), 0.65);
  assert.equal(clampVolume(Number.NaN), 0.5);
});

test('copy contains zero age numbers and includes exact personalized strings', () => {
  const serialized = JSON.stringify(STORY_COPY);
  assert.equal(/\b25\b/.test(serialized), false);
  assert.equal(/২৫/.test(serialized), false);
  assert.equal(STORY_COPY.scene3.bn.name, 'নুসরাত');
  assert.equal(STORY_COPY.scene3.bn.gregorianDate, 'বৃহস্পতিবার, ৩ ডিসেম্বর ২০২৬');
  assert.equal(STORY_COPY.scene3.bn.bengaliDate, '১৭ অগ্রহায়ণ ১৪৩৩ বঙ্গাব্দ');
  assert.equal(STORY_COPY.wishes.length, 5);
});
