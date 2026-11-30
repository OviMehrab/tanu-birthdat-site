import { motion } from 'motion/react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { FairyLightsBackdrop } from './FairyLightsBackdrop';
import { ResilientPhoto } from './ResilientPhoto';
import { STORY_COPY } from '../data/storyCopy';
import type { Language } from '../utils/storyState';

interface Scene8FinaleProps {
  language: Language;
  demoPhotos: readonly string[];
  onRevisitBalloons: () => void;
  onReplay: () => void;
}

export function Scene8Finale({
  language,
  demoPhotos,
  onRevisitBalloons,
  onReplay,
}: Scene8FinaleProps) {
  const copy = STORY_COPY.scene8[language];
  const signature = STORY_COPY.common[language].wellWisherSignature;

  return (
    <section
      aria-label={copy.title}
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 pt-20 pb-10 overflow-hidden"
    >
      <FairyLightsBackdrop />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-2xl rounded-3xl bg-[#221712]/82 backdrop-blur-xl border border-amber-200/25 px-6 py-8 sm:px-10 sm:py-10 text-center shadow-[0_30px_90px_rgba(0,0,0,0.55)]"
      >
        <div className="mx-auto mb-4 w-11 h-11 rounded-2xl bg-amber-300/15 border border-amber-300/30 flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-amber-300" aria-hidden="true" />
        </div>

        <p className="text-xs sm:text-sm font-medium text-amber-200/85">{copy.kicker}</p>
        <h1 className="mt-1 font-display text-4xl sm:text-5xl font-bold text-[#FFF8EE]">
          {copy.title}
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-amber-200/80">{copy.dateLine}</p>

        <p className="mt-5 text-sm sm:text-base leading-relaxed text-amber-50/90 max-w-xl mx-auto">
          {copy.closingNote}
        </p>

        {/* 5-Photo Keepsake Strip */}
        <div className="mt-7">
          <p className="text-xs font-medium text-amber-200/75 mb-3">{copy.galleryTitle}</p>
          <div className="grid grid-cols-5 gap-2 sm:gap-3">
            {STORY_COPY.wishes.map((wish, idx) => (
              <div
                key={wish.id}
                className="aspect-square rounded-xl overflow-hidden border border-amber-200/20 bg-[#1B1410]"
              >
                <ResilientPhoto
                  src={demoPhotos[wish.photoIndex] ?? ''}
                  alt={wish[language].caption}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        <p className="mt-6 text-sm italic text-amber-200/85">{signature}</p>

        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={onReplay}
            className="w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-xl bg-amber-300 hover:bg-amber-200 text-[#1A1410] font-semibold text-base inline-flex items-center justify-center gap-2 shadow-lg shadow-amber-300/20 transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>{copy.replayButton}</span>
          </button>

          <button
            type="button"
            onClick={onRevisitBalloons}
            className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-[#FAF6F0] font-medium text-sm sm:text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            {copy.revisitWishesButton}
          </button>
        </div>
      </motion.div>
    </section>
  );
}
