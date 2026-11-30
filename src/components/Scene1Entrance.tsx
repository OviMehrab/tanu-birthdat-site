import { useState } from 'react';
import { motion } from 'motion/react';
import { BellRing, Hand } from 'lucide-react';
import { STORY_COPY } from '../data/storyCopy';
import type { Language } from '../utils/storyState';

interface Scene1EntranceProps {
  language: Language;
  onDoorbell: () => void;
  onKnock: () => void;
  onEnterComplete: () => void;
}

export function Scene1Entrance({
  language,
  onDoorbell,
  onKnock,
  onEnterComplete,
}: Scene1EntranceProps) {
  const [openingAction, setOpeningAction] = useState<'bell' | 'knock' | null>(null);
  const copy = STORY_COPY.scene1[language];

  const handleInteraction = (type: 'bell' | 'knock') => {
    if (openingAction) return;
    setOpeningAction(type);
    if (type === 'bell') {
      onDoorbell();
    } else {
      onKnock();
    }
    window.setTimeout(() => {
      onEnterComplete();
    }, 1050);
  };

  return (
    <section
      aria-label={copy.kicker}
      className="relative min-h-screen w-full flex flex-col items-center justify-between pt-20 pb-8 px-4 overflow-hidden bg-gradient-to-b from-[#2A2420] via-[#3A312A] to-[#231D19]"
    >
      {/* Subtle architectural cream apartment wall & warm sconce backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_22%,rgba(245,213,158,0.16),transparent_60%)]"
      />

      {/* Top Banner Card */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 w-full max-w-md rounded-2xl bg-[#1A1512]/75 backdrop-blur-md border border-amber-200/20 px-6 py-4 text-center shadow-xl"
      >
        <p className="text-xs sm:text-sm tracking-[0.12em] uppercase text-amber-200/85 font-medium">
          {copy.kicker}
        </p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-semibold text-[#FAF6F0]">
          {copy.titlePrefix}
          <span className="text-amber-300 font-bold">{copy.titleName}</span>
          {copy.titleSuffix}
        </h1>
      </motion.div>

      {/* Modern Bangladeshi Apartment Entrance Scene */}
      <div className="relative z-10 my-4 w-full max-w-2xl flex flex-col items-center">
        {/* Apartment Wall Frame & Porcelain Floor Tiles */}
        <div className="relative w-full max-w-[440px] rounded-3xl bg-gradient-to-b from-[#EFE7DA] to-[#DED2C1] p-5 sm:p-7 shadow-[0_28px_70px_rgba(0,0,0,0.6)] border border-white/40">
          {/* Warm overhead sconce light */}
          <div
            aria-hidden="true"
            className="mx-auto mb-3 w-28 h-2.5 rounded-full bg-gradient-to-r from-[#2D2622] via-[#4A3F38] to-[#2D2622] shadow-[0_10px_28px_rgba(245,190,105,0.65)]"
          />

          <div className="relative flex items-end justify-center gap-3 sm:gap-4">
            {/* Left wall side trim */}
            <div
              aria-hidden="true"
              className="hidden sm:block w-6 h-[320px] rounded-t-lg bg-[#E4DACB] border-r border-[#C9BCAA]"
            />

            {/* Door Frame + 3D Swing Door */}
            <div
              className="relative w-[225px] sm:w-[250px] h-[335px] sm:h-[365px] rounded-t-xl bg-[#110E0D] p-2.5 shadow-inner border-t-4 border-x-4 border-[#2E2119]"
              style={{ perspective: '1000px' }}
            >
              {/* Dark cozy interior glimpse revealed as door opens */}
              <div
                aria-hidden="true"
                className="absolute inset-2.5 rounded-t-md bg-gradient-to-b from-[#171923] via-[#1C1A24] to-[#121015] flex flex-col items-center justify-end p-5 overflow-hidden"
              >
                <div className="w-20 h-20 rounded-full bg-amber-300/15 blur-xl mb-8" />
                <div className="w-24 h-2 rounded-full bg-amber-200/10" />
              </div>

              {/* Polished Teak / Mahogany Veneer Flush Door */}
              <motion.div
                animate={
                  openingAction
                    ? { rotateY: -68, x: -4, opacity: 0.94 }
                    : { rotateY: 0, x: 0, opacity: 1 }
                }
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
                className="relative w-full h-full rounded-t-md bg-gradient-to-br from-[#6A3C26] via-[#512B1A] to-[#3A1E12] shadow-2xl border border-[#7D4B32]/50 overflow-hidden"
              >
                {/* Wood grain subtle sheen */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-25 bg-[repeating-linear-gradient(90deg,transparent,transparent_12px,rgba(0,0,0,0.2)_13px,transparent_14px)]"
                />

                {/* Clean horizontal stainless-steel / matte-black inlay lines */}
                <div aria-hidden="true" className="absolute top-12 left-3 right-3 h-[2px] bg-gradient-to-r from-stone-400/50 via-stone-200/75 to-stone-400/50" />
                <div aria-hidden="true" className="absolute top-28 left-3 right-3 h-[2px] bg-[#1E1714]/80" />
                <div aria-hidden="true" className="absolute bottom-24 left-3 right-3 h-[2px] bg-gradient-to-r from-stone-400/40 via-stone-200/65 to-stone-400/40" />
                <div aria-hidden="true" className="absolute bottom-12 left-3 right-3 h-[2px] bg-[#1E1714]/80" />

                {/* Digital peephole */}
                <div
                  aria-hidden="true"
                  className="absolute top-[74px] left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-[#1C1B1B] border-2 border-stone-300/70 flex items-center justify-center shadow"
                >
                  <span className="w-2 h-2 rounded-full bg-sky-200/40" />
                </div>

                {/* Two pastel/champagne balloons tied neatly beside the handle */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 90 120"
                  className="pointer-events-none absolute right-1.5 top-[156px] w-16 h-24 drop-shadow-md"
                >
                  <path
                    d="M46 58 Q48 82 54 108"
                    stroke="#E7D8C3"
                    strokeWidth="1.2"
                    fill="none"
                  />
                  <path
                    d="M27 64 Q38 84 54 108"
                    stroke="#E7D8C3"
                    strokeWidth="1.2"
                    fill="none"
                  />
                  <ellipse cx="26" cy="38" rx="16" ry="20" fill="#F2DEC2" />
                  <ellipse cx="21" cy="31" rx="4" ry="7" fill="#FFF7EB" opacity="0.55" />
                  <ellipse cx="48" cy="30" rx="17" ry="22" fill="#E3B9AF" />
                  <ellipse cx="42" cy="23" rx="4.5" ry="7.5" fill="#FFF3F0" opacity="0.55" />
                </svg>

                {/* Modern brushed-steel lever handle */}
                <div
                  aria-hidden="true"
                  className="absolute right-3.5 top-[58%] -translate-y-1/2 flex items-center"
                >
                  <div className="w-3.5 h-10 rounded-sm bg-gradient-to-b from-stone-200 to-stone-400 shadow border border-stone-500/40" />
                  <div className="-ml-2 w-10 h-2.5 rounded-full bg-gradient-to-b from-stone-100 to-stone-400 shadow-md" />
                </div>

                {/* Interactive Hotspot 1: Door Knock Zone */}
                <button
                  type="button"
                  onClick={() => handleInteraction('knock')}
                  disabled={openingAction !== null}
                  aria-label={copy.knockAction}
                  className="group absolute left-[41%] top-[39%] -translate-x-1/2 -translate-y-1/2 min-h-[50px] min-w-[104px] px-3 py-2 rounded-2xl bg-[#1B130F]/65 hover:bg-[#1B130F]/85 border border-amber-200/45 backdrop-blur-sm text-[#FAF6F0] flex flex-col items-center justify-center gap-1 shadow-[0_0_24px_rgba(251,191,36,0.3)] transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  <Hand className="w-5 h-5 text-amber-300" aria-hidden="true" />
                  <span className="text-xs font-semibold whitespace-nowrap">
                    {copy.knockLabel}
                  </span>
                </button>
              </motion.div>
            </div>

            {/* Right Wall Panel with Modern Illuminated Touch Doorbell */}
            <div className="flex flex-col items-center justify-center pb-28 sm:pb-32">
              <button
                type="button"
                onClick={() => handleInteraction('bell')}
                disabled={openingAction !== null}
                aria-label={copy.doorbellAction}
                className="group relative min-h-[68px] min-w-[54px] rounded-xl bg-gradient-to-b from-[#FAF7F2] to-[#E5DDD0] border border-[#C6B8A3] shadow-[0_6px_20px_rgba(0,0,0,0.22),0_0_22px_rgba(251,191,36,0.4)] p-2 flex flex-col items-center justify-center gap-1.5 transition-transform hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <span className="w-7 h-7 rounded-lg bg-[#2B241F] border border-amber-300/60 flex items-center justify-center shadow-inner">
                  <BellRing className="w-4 h-4 text-amber-300" aria-hidden="true" />
                </span>
                <span className="text-[11px] font-semibold text-[#2E241E] whitespace-nowrap">
                  {copy.doorbellLabel}
                </span>
              </button>
            </div>
          </div>

          {/* Porcelain floor tile sill */}
          <div
            aria-hidden="true"
            className="mt-0.5 h-5 w-full rounded-b-xl bg-gradient-to-b from-[#CFC4B2] to-[#B7AA95] border-t border-white/50 flex justify-evenly"
          >
            <span className="w-px h-full bg-[#9F917B]/45" />
            <span className="w-px h-full bg-[#9F917B]/45" />
            <span className="w-px h-full bg-[#9F917B]/45" />
          </div>
        </div>
      </div>

      {/* Bottom Hint */}
      <div className="relative z-10 text-center pb-2">
        <p className="text-sm sm:text-base text-amber-100/90 font-medium">
          {openingAction ? copy.openingMessage : copy.hint}
        </p>
      </div>
    </section>
  );
}
