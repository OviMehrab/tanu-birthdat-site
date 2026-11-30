import { AnimatePresence, motion } from 'motion/react';
import { Disc3, Pause, Play, Volume2, X } from 'lucide-react';
import { STORY_COPY } from '../data/storyCopy';
import type { Language } from '../utils/storyState';

interface MusicPlayerCardProps {
  isOpen: boolean;
  isPlaying: boolean;
  volume: number;
  hasCustomUrl: boolean;
  language: Language;
  onTogglePlay: () => void;
  onChangeVolume: (value: number) => void;
  onClose: () => void;
}

export function MusicPlayerCard({
  isOpen,
  isPlaying,
  volume,
  hasCustomUrl,
  language,
  onTogglePlay,
  onChangeVolume,
  onClose,
}: MusicPlayerCardProps) {
  const copy = STORY_COPY.common[language];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          initial={{ opacity: 0, y: -10, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.96 }}
          transition={{ duration: 0.18 }}
          aria-label={copy.musicPlayerTitle}
          className="fixed top-[68px] right-3 sm:right-6 z-40 w-[min(320px,calc(100vw-24px))] rounded-2xl bg-[#1E1916]/95 backdrop-blur-xl border border-white/15 p-4 shadow-2xl shadow-black/50 text-[#FAF6F0]"
        >
          <div className="flex items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-amber-300/15 border border-amber-300/25 flex items-center justify-center shrink-0">
                <Disc3
                  className={`w-5 h-5 text-amber-300 ${isPlaying ? 'animate-spin' : ''}`}
                  style={isPlaying ? { animationDuration: '4s' } : undefined}
                  aria-hidden="true"
                />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-amber-200/75 truncate">{copy.musicPlayerTitle}</p>
                <p className="text-sm font-medium text-[#FAF6F0] truncate">
                  {hasCustomUrl ? copy.customTrackName : copy.ambientTrackName}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={copy.closeLabel}
              className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-xl text-stone-300 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onTogglePlay}
              aria-label={isPlaying ? copy.pauseMusic : copy.playMusic}
              className="min-h-[44px] px-4 rounded-xl bg-amber-300 hover:bg-amber-200 text-[#1A1410] font-semibold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-4 h-4" aria-hidden="true" />
                  <span>{copy.pauseMusic}</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" aria-hidden="true" />
                  <span>{copy.playMusic}</span>
                </>
              )}
            </button>

            <label className="flex-1 flex items-center gap-2 min-w-0">
              <Volume2 className="w-4 h-4 text-amber-200/75 shrink-0" aria-hidden="true" />
              <span className="sr-only">{copy.volumeLabel}</span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={volume}
                onChange={(e) => onChangeVolume(Number(e.target.value))}
                className="w-full accent-amber-300 cursor-pointer h-2"
              />
            </label>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
