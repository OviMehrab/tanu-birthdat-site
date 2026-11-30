import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Lightbulb, Power } from 'lucide-react';
import { STORY_COPY } from '../data/storyCopy';
import type { Language } from '../utils/storyState';

interface Scene2DarkRoomProps {
  language: Language;
  onSwitchClick: () => void;
  onLightsReady: () => void;
}

export function Scene2DarkRoom({
  language,
  onSwitchClick,
  onLightsReady,
}: Scene2DarkRoomProps) {
  const [phase, setPhase] = useState<'room' | 'switchZoom' | 'floodLight'>('room');
  const copy = STORY_COPY.scene2[language];

  const handleToggleSwitch = () => {
    if (phase === 'floodLight') return;
    onSwitchClick();
    setPhase('floodLight');
    window.setTimeout(() => {
      onLightsReady();
    }, 1050);
  };

  return (
    <section
      aria-label={copy.prompt}
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 pt-20 pb-10 overflow-hidden bg-[#0E1018]"
    >
      {/* Dimly Lit Living Room Silhouette (Window grill/blinds, shadowed centerpiece table & balloons) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-700"
      >
        {/* Subtle moonlight through Bangladeshi window grill & blinds */}
        <div className="absolute top-20 right-6 sm:right-20 w-44 sm:w-64 h-64 sm:h-80 rounded-lg border border-slate-700/40 bg-gradient-to-b from-slate-800/35 to-slate-900/15 overflow-hidden">
          <div className="h-full w-full grid grid-cols-3 gap-2 p-2 opacity-35">
            <div className="border-r border-slate-500/40" />
            <div className="border-r border-slate-500/40" />
            <div />
          </div>
          <div className="absolute inset-0 bg-[repeating-linear-gradient(180deg,rgba(15,23,42,0.55)_0px,rgba(15,23,42,0.55)_6px,transparent_6px,transparent_16px)]" />
        </div>

        {/* Floating balloons in shadow */}
        <svg viewBox="0 0 200 180" className="absolute top-24 left-6 sm:left-24 w-40 opacity-20">
          <ellipse cx="55" cy="55" rx="22" ry="28" fill="#64748B" />
          <path d="M55 83 Q58 115 52 150" stroke="#64748B" strokeWidth="1.5" fill="none" />
          <ellipse cx="105" cy="42" rx="20" ry="25" fill="#94A3B8" />
          <path d="M105 67 Q102 105 98 148" stroke="#94A3B8" strokeWidth="1.5" fill="none" />
        </svg>

        {/* Centerpiece table with cake & gift box silhouette in shadow */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[300px] sm:w-[420px] flex flex-col items-center opacity-30">
          <div className="flex items-end gap-8">
            {/* Cake silhouette */}
            <div className="flex flex-col items-center">
              <div className="w-1.5 h-4 bg-slate-500 rounded-t" />
              <div className="w-16 h-8 bg-slate-700 rounded-t-md" />
              <div className="w-24 h-10 bg-slate-600 rounded-t-md" />
              <div className="w-28 h-2 bg-slate-500 rounded-full" />
            </div>
            {/* Gift box silhouette */}
            <div className="w-14 h-14 rounded bg-slate-700 border-t-4 border-slate-500" />
          </div>
          <div className="w-full h-3 rounded-full bg-slate-700/80 mt-0.5" />
        </div>
      </div>

      {/* Golden floodlight overlay when switch flips ON */}
      <AnimatePresence>
        {phase === 'floodLight' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1.8 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-0 z-30 bg-[radial-gradient(circle,rgba(255,241,202,0.95)_0%,rgba(246,196,112,0.85)_45%,rgba(44,30,19,0.92)_100%)]"
          />
        )}
      </AnimatePresence>

      {/* Phase A: Center Prompt Card vs Phase B: Zoomed Modular Wall Switch */}
      <AnimatePresence mode="wait">
        {phase === 'room' && (
          <motion.div
            key="dark-prompt"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.35 }}
            className="relative z-20 w-full max-w-md rounded-3xl bg-white/8 backdrop-blur-md border border-white/12 p-7 sm:p-8 text-center shadow-2xl"
          >
            <div className="mx-auto mb-4 w-12 h-12 rounded-2xl bg-amber-300/15 border border-amber-300/30 flex items-center justify-center">
              <Lightbulb className="w-6 h-6 text-amber-200" aria-hidden="true" />
            </div>
            <h1 className="text-xl sm:text-2xl font-semibold text-[#FAF6F0] leading-relaxed">
              {copy.prompt}
            </h1>
            <button
              type="button"
              onClick={() => setPhase('switchZoom')}
              className="mt-6 min-h-[48px] px-7 py-3 rounded-xl bg-amber-300 hover:bg-amber-200 text-[#1A1410] font-semibold text-base shadow-lg shadow-amber-300/20 transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
            >
              {copy.button}
            </button>
          </motion.div>
        )}

        {(phase === 'switchZoom' || phase === 'floodLight') && (
          <motion.div
            key="wall-switch"
            initial={{ opacity: 0, scale: 0.78 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-20 flex flex-col items-center text-center"
          >
            {/* Modern Bangladeshi Champagne-White Modular Wall Switch Plate */}
            <div className="w-64 sm:w-72 rounded-3xl bg-gradient-to-b from-[#F5EFE6] to-[#DFD5C6] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.75)] border-2 border-white/70">
              <div className="rounded-2xl bg-[#EBE3D6] border border-[#C8BCA9] p-5 shadow-inner flex flex-col items-center">
                <p className="text-[11px] font-medium text-[#6C5E50] mb-4">
                  {copy.switchPlateBrand}
                </p>

                <button
                  type="button"
                  onClick={handleToggleSwitch}
                  aria-label={copy.switchLabel}
                  aria-pressed={phase === 'floodLight'}
                  className={`relative w-24 h-36 rounded-xl border transition-all duration-200 flex flex-col items-center justify-between py-4 shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                    phase === 'floodLight'
                      ? 'bg-gradient-to-b from-[#FFFDF9] to-[#EAE1D3] border-amber-400 translate-y-0.5'
                      : 'bg-gradient-to-b from-[#F8F3EB] to-[#DED4C5] border-[#BCAE9B] hover:border-amber-500/70'
                  }`}
                >
                  {/* Soft glowing LED indicator */}
                  <span
                    aria-hidden="true"
                    className={`w-6 h-1.5 rounded-full transition-colors ${
                      phase === 'floodLight'
                        ? 'bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]'
                        : 'bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.9)]'
                    }`}
                  />

                  <Power
                    className={`w-7 h-7 transition-colors ${
                      phase === 'floodLight' ? 'text-amber-600' : 'text-[#6A5B4D]'
                    }`}
                    aria-hidden="true"
                  />

                  <span className="text-xs font-semibold text-[#4B3F34]">
                    {phase === 'floodLight' ? 'ON' : 'OFF'}
                  </span>
                </button>
              </div>
            </div>

            <p className="mt-6 text-sm sm:text-base text-amber-100/90 font-medium">
              {phase === 'floodLight' ? copy.lightsOnFlash : copy.switchHint}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
