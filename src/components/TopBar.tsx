import { Music, Volume2, VolumeX } from 'lucide-react';
import { STORY_COPY } from '../data/storyCopy';
import {
  getSceneProgressSegments,
  type Language,
  type SceneNumber,
} from '../utils/storyState';

interface TopBarProps {
  currentScene: SceneNumber;
  maxReachedScene: SceneNumber;
  language: Language;
  sfxMuted: boolean;
  musicPlaying: boolean;
  musicOpen: boolean;
  onToggleSfx: () => void;
  onSelectLanguage: (lang: Language) => void;
  onToggleMusicPanel: () => void;
  onSelectScene: (scene: SceneNumber) => void;
}

export function TopBar({
  currentScene,
  maxReachedScene,
  language,
  sfxMuted,
  musicPlaying,
  musicOpen,
  onToggleSfx,
  onSelectLanguage,
  onToggleMusicPanel,
  onSelectScene,
}: TopBarProps) {
  const copy = STORY_COPY.common[language];
  const segments = getSceneProgressSegments(currentScene, maxReachedScene);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 pt-2.5 pb-2 pointer-events-none">
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-2 sm:gap-4 rounded-2xl bg-[#191513]/75 backdrop-blur-md border border-white/10 px-2 sm:px-3.5 py-1.5 shadow-lg shadow-black/25 pointer-events-auto">
        {/* Top-left: SFX mute/unmute toggle */}
        <button
          type="button"
          onClick={onToggleSfx}
          aria-label={sfxMuted ? copy.sfxUnmuteLabel : copy.sfxMuteLabel}
          aria-pressed={!sfxMuted}
          className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl text-amber-100/90 hover:text-amber-200 hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 shrink-0"
        >
          {sfxMuted ? (
            <VolumeX className="w-5 h-5 text-stone-400" aria-hidden="true" />
          ) : (
            <Volume2 className="w-5 h-5 text-amber-300" aria-hidden="true" />
          )}
        </button>

        {/* Top-center: Instagram-story style 8-segment progress bar */}
        <nav
          aria-label={copy.sceneProgressLabel}
          className="flex-1 max-w-md flex items-center gap-1 sm:gap-1.5 px-1"
        >
          {segments.map((seg) => {
            const isActive = seg.status === 'active';
            const isDone = seg.status === 'completed';
            return (
              <button
                key={seg.scene}
                type="button"
                disabled={!seg.accessible}
                onClick={() => seg.accessible && onSelectScene(seg.scene)}
                aria-label={`${copy.goToScenePrefix} ${seg.scene}`}
                aria-current={isActive ? 'step' : undefined}
                className={`group py-3 flex-1 min-w-0 flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded ${
                  seg.accessible ? 'cursor-pointer' : 'cursor-default'
                }`}
              >
                <span
                  className={`block w-full h-1.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'bg-amber-300 shadow-[0_0_8px_rgba(252,211,77,0.65)]'
                      : isDone
                        ? 'bg-amber-200/75 group-hover:bg-amber-200'
                        : 'bg-white/20'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Top-right: Pill Language Toggle + Music Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center rounded-full bg-white/10 p-0.5 border border-white/10"
          >
            <button
              type="button"
              onClick={() => onSelectLanguage('bn')}
              aria-pressed={language === 'bn'}
              className={`min-h-[36px] px-2.5 sm:px-3 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                language === 'bn'
                  ? 'bg-amber-300 text-[#1B1512]'
                  : 'text-amber-100/80 hover:text-white'
              }`}
            >
              বাং
            </button>
            <button
              type="button"
              onClick={() => onSelectLanguage('en')}
              aria-pressed={language === 'en'}
              className={`min-h-[36px] px-2.5 sm:px-3 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                language === 'en'
                  ? 'bg-amber-300 text-[#1B1512]'
                  : 'text-amber-100/80 hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleMusicPanel}
            aria-label={copy.musicToggleLabel}
            aria-expanded={musicOpen}
            className={`min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 shrink-0 ${
              musicPlaying || musicOpen
                ? 'bg-amber-300/20 text-amber-200 border border-amber-300/30'
                : 'text-amber-100/90 hover:text-amber-200 hover:bg-white/10'
            }`}
          >
            <Music className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
