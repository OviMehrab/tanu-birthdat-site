export type Language = 'bn' | 'en';

export type SceneNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export const TOTAL_SCENES = 8;
export const TOTAL_BALLOONS = 5;

export interface StoryProgressState {
  currentScene: SceneNumber;
  maxReachedScene: SceneNumber;
  language: Language;
  sfxMuted: boolean;
  doorOpened: boolean;
  lightsOn: boolean;
  poppedBalloons: number[];
  candlesBlown: boolean;
  giftOpened: boolean;
  lanternReleased: boolean;
}

const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'] as const;

export function toBengaliDigits(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => BENGALI_DIGITS[Number(digit)] ?? digit);
}

export function formatCounter(count: number, total: number, language: Language): string {
  const safeCount = Math.max(0, Math.min(total, count));
  if (language === 'bn') {
    return `${toBengaliDigits(safeCount)} / ${toBengaliDigits(total)}`;
  }
  return `${safeCount} / ${total}`;
}

export function createInitialStoryState(options?: {
  autostartScene?: SceneNumber;
  language?: Language;
}): StoryProgressState {
  const startScene = options?.autostartScene ?? 1;
  return {
    currentScene: startScene,
    maxReachedScene: startScene,
    language: options?.language ?? 'bn',
    sfxMuted: false,
    doorOpened: startScene > 1,
    lightsOn: startScene > 2,
    poppedBalloons: [],
    candlesBlown: false,
    giftOpened: false,
    lanternReleased: false,
  };
}

export function parseAutostartScene(search: string): SceneNumber | undefined {
  if (!search) return undefined;
  const params = new URLSearchParams(search);
  const autostart = params.get('autostart');
  if (autostart === '1') {
    return 3;
  }
  const sceneParam = Number(params.get('scene'));
  if (Number.isInteger(sceneParam) && sceneParam >= 1 && sceneParam <= TOTAL_SCENES) {
    return sceneParam as SceneNumber;
  }
  return undefined;
}

export function popBalloonAtIndex(popped: number[], index: number): number[] {
  if (index < 0 || index >= TOTAL_BALLOONS) {
    return popped;
  }
  if (popped.includes(index)) {
    return popped;
  }
  return [...popped, index].sort((a, b) => a - b);
}

export function areAllBalloonsPopped(popped: number[]): boolean {
  if (popped.length < TOTAL_BALLOONS) return false;
  for (let i = 0; i < TOTAL_BALLOONS; i += 1) {
    if (!popped.includes(i)) return false;
  }
  return true;
}

export interface ProgressSegment {
  scene: SceneNumber;
  status: 'completed' | 'active' | 'upcoming';
  accessible: boolean;
}

export function getSceneProgressSegments(
  currentScene: SceneNumber,
  maxReachedScene: SceneNumber
): ProgressSegment[] {
  const segments: ProgressSegment[] = [];
  for (let i = 1; i <= TOTAL_SCENES; i += 1) {
    const scene = i as SceneNumber;
    const status =
      scene < currentScene ? 'completed' : scene === currentScene ? 'active' : 'upcoming';
    segments.push({
      scene,
      status,
      accessible: scene <= maxReachedScene,
    });
  }
  return segments;
}

export function advanceToScene(
  state: StoryProgressState,
  targetScene: SceneNumber
): StoryProgressState {
  const nextMax = Math.max(state.maxReachedScene, targetScene) as SceneNumber;
  return {
    ...state,
    currentScene: targetScene,
    maxReachedScene: nextMax,
  };
}

export function clampVolume(value: number): number {
  if (!Number.isFinite(value)) return 0.5;
  return Math.max(0, Math.min(1, value));
}
