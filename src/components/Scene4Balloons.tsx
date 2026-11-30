import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, X } from 'lucide-react';
import { FairyLightsBackdrop } from './FairyLightsBackdrop';
import { ResilientPhoto } from './ResilientPhoto';
import { STORY_COPY } from '../data/storyCopy';
import {
  areAllBalloonsPopped,
  formatCounter,
  TOTAL_BALLOONS,
  type Language,
} from '../utils/storyState';

interface Scene4BalloonsProps {
  language: Language;
  demoPhotos: readonly string[];
  poppedBalloons: number[];
  onPopBalloon: (index: number) => void;
  onContinue: () => void;
}

const BALLOON_PALETTE = [
  { fill: '#F0D5B8', highlight: '#FFF5E8', rim: '#C99E70' },
  { fill: '#DFABA2', highlight: '#FCEAE7', rim: '#B8786E' },
  { fill: '#C8D3C0', highlight: '#F1F6EE', rim: '#8FA185' },
  { fill: '#E8C58E', highlight: '#FFF3DC', rim: '#BD9250' },
  { fill: '#D8C7D6', highlight: '#F7EFF6', rim: '#A38DA1' },
];

export function Scene4Balloons({
  language,
  demoPhotos,
  poppedBalloons,
  onPopBalloon,
  onContinue,
}: Scene4BalloonsProps) {
  const [activeWishIndex, setActiveWishIndex] = useState<number | null>(null);
  const [burstIndex, setBurstIndex] = useState<number | null>(null);
  const copy = STORY_COPY.scene4[language];
  const allPopped = areAllBalloonsPopped(poppedBalloons);

  const handleBalloonTap = (index: number) => {
    onPopBalloon(index);
    setBurstIndex(index);
    window.setTimeout(() => {
      setBurstIndex((prev) => (prev === index ? null : prev));
    }, 550);
    setActiveWishIndex(index);
  };

  const activeWish =
    activeWishIndex !== null ? STORY_COPY.wishes[activeWishIndex] : undefined;

  return (
    <section
      aria-label={copy.title}
      className="relative min-h-screen w-full flex flex-col items-center justify-between px-4 pt-20 pb-8 overflow-hidden"
    >
      <FairyLightsBackdrop />

      {/* Header Card */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-xl rounded-2xl bg-[#221712]/75 backdrop-blur-lg border border-amber-200/20 px-5 py-4 text-center shadow-xl"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="text-left">
            <p className="text-xs font-medium text-amber-200/80">{copy.kicker}</p>
            <h1 className="text-xl sm:text-2xl font-bold text-[#FAF6F0]">{copy.title}</h1>
          </div>
          <div
            aria-live="polite"
            className="text-lg sm:text-xl font-bold text-amber-300 tabular-nums whitespace-nowrap shrink-0"
          >
            {formatCounter(poppedBalloons.length, TOTAL_BALLOONS, language)}
          </div>
        </div>
        <p className="mt-1.5 text-left text-xs sm:text-sm text-amber-100/80">{copy.subtitle}</p>
      </motion.div>

      {/* 5 Interactive Floating Balloons Grid */}
      <div className="relative z-10 my-6 w-full max-w-2xl flex flex-wrap items-center justify-center gap-4 sm:gap-7">
        {STORY_COPY.wishes.map((wish, index) => {
          const isPopped = poppedBalloons.includes(index);
          const palette = BALLOON_PALETTE[index % BALLOON_PALETTE.length]!;
          const wishText = wish[language];

          return (
            <div key={wish.id} className="relative flex flex-col items-center">
              {/* Confetti burst particles when popped */}
              <AnimatePresence>
                {burstIndex === index && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex items-center justify-center"
                  >
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
                      const rad = (angle * Math.PI) / 180;
                      return (
                        <motion.span
                          key={angle}
                          initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                          animate={{
                            x: Math.cos(rad) * 48,
                            y: Math.sin(rad) * 48,
                            scale: 0,
                            opacity: 0,
                          }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.45, ease: 'easeOut' }}
                          className="absolute w-2.5 h-2.5 rounded-full bg-amber-300"
                        />
                      );
                    })}
                  </div>
                )}
              </AnimatePresence>

              <button
                type="button"
                onClick={() => handleBalloonTap(index)}
                aria-label={`${copy.balloonButtonPrefix} ${index + 1}${
                  isPopped ? ` (${copy.balloonPoppedLabel})` : ''
                }`}
                className={`group relative min-w-[96px] min-h-[124px] p-2 rounded-2xl flex flex-col items-center justify-center transition-transform hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                  isPopped ? 'opacity-80' : ''
                }`}
              >
                {isPopped ? (
                  <div className="w-20 h-24 rounded-2xl bg-white/10 border border-amber-200/30 backdrop-blur-sm flex flex-col items-center justify-center gap-1.5 px-2 text-center shadow-inner">
                    <span className="w-7 h-7 rounded-full bg-amber-300/20 border border-amber-300/40 flex items-center justify-center">
                      <Check className="w-4 h-4 text-amber-200" aria-hidden="true" />
                    </span>
                    <span className="text-[11px] font-medium text-amber-100/90 leading-tight">
                      {wishText.caption}
                    </span>
                  </div>
                ) : (
                  <svg
                    viewBox="0 0 90 120"
                    className="w-20 sm:w-24 h-28 drop-shadow-xl animate-gentle-float"
                    style={{ animationDelay: `${index * 0.45}s` }}
                  >
                    <path
                      d="M45 78 Q49 96 42 116"
                      stroke="#EBD8C0"
                      strokeWidth="1.5"
                      fill="none"
                    />
                    <polygon points="41,77 49,77 45,71" fill={palette.rim} />
                    <ellipse
                      cx="45"
                      cy="41"
                      rx="30"
                      ry="36"
                      fill={palette.fill}
                      stroke={palette.rim}
                      strokeWidth="1.2"
                    />
                    <ellipse
                      cx="35"
                      cy="29"
                      rx="8"
                      ry="13"
                      fill={palette.highlight}
                      opacity="0.6"
                    />
                  </svg>
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Completion Card */}
      <div className="relative z-10 w-full max-w-md min-h-[104px] flex items-center justify-center">
        <AnimatePresence>
          {allPopped && activeWishIndex === null && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="w-full rounded-2xl bg-[#221712]/85 backdrop-blur-xl border border-amber-200/30 px-6 py-5 text-center shadow-2xl"
            >
              <p className="text-base sm:text-lg font-semibold text-[#FAF6F0]">
                {copy.completionTitle}
              </p>
              <button
                type="button"
                onClick={onContinue}
                className="mt-4 min-h-[48px] px-7 py-2.5 rounded-xl bg-amber-300 hover:bg-amber-200 text-[#1A1410] font-semibold text-base transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
              >
                {copy.completionCta}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Wish Card Modal */}
      <AnimatePresence>
        {activeWish && activeWishIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="wish-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-md rounded-3xl bg-[#241B16] border border-amber-200/25 overflow-hidden shadow-2xl text-[#FAF6F0]"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <ResilientPhoto
                  src={demoPhotos[activeWish.photoIndex] ?? ''}
                  alt={activeWish[language].caption}
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#241B16] via-transparent to-black/25"
                />
                <button
                  type="button"
                  onClick={() => setActiveWishIndex(null)}
                  aria-label={STORY_COPY.common[language].closeLabel}
                  className="absolute top-3 right-3 min-h-[44px] min-w-[44px] rounded-full bg-black/45 hover:bg-black/65 text-white flex items-center justify-center backdrop-blur-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="p-6 text-center">
                <p
                  id="wish-modal-title"
                  className="text-lg sm:text-xl font-medium leading-relaxed text-[#FFF8EE]"
                >
                  “{activeWish[language].message}”
                </p>
                <p className="mt-3 text-sm text-amber-200/80">
                  — {activeWish[language].author}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveWishIndex(null)}
                  className="mt-6 min-h-[46px] px-8 py-2.5 rounded-xl bg-amber-300 hover:bg-amber-200 text-[#1A1410] font-semibold text-base transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
                >
                  {copy.closeWishBtn}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
