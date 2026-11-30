import { motion } from 'motion/react';
import { FairyLightsBackdrop } from './FairyLightsBackdrop';
import { STORY_COPY } from '../data/storyCopy';
import type { Language } from '../utils/storyState';

interface Scene3WelcomeProps {
  language: Language;
  onContinue: () => void;
}

export function Scene3Welcome({ language, onContinue }: Scene3WelcomeProps) {
  const copy = STORY_COPY.scene3[language];

  return (
    <section
      aria-label={`${copy.greeting} ${copy.name}`}
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 pt-20 pb-10 overflow-hidden"
    >
      <FairyLightsBackdrop />

      {/* Champagne & rose-gold balloons flanking the room */}
      <svg
        aria-hidden="true"
        viewBox="0 0 180 220"
        className="pointer-events-none hidden sm:block absolute left-6 bottom-12 w-36 md:w-44 opacity-85 animate-gentle-float"
      >
        <path d="M55 100 Q60 155 72 210" stroke="#E8D2B5" strokeWidth="1.5" fill="none" />
        <path d="M110 85 Q100 145 72 210" stroke="#E8D2B5" strokeWidth="1.5" fill="none" />
        <ellipse cx="54" cy="64" rx="30" ry="37" fill="#EBD3B5" />
        <ellipse cx="45" cy="52" rx="8" ry="12" fill="#FFF8EE" opacity="0.55" />
        <ellipse cx="112" cy="50" rx="28" ry="35" fill="#D4958A" />
        <ellipse cx="104" cy="39" rx="7.5" ry="11" fill="#FFF2F0" opacity="0.55" />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 180 220"
        className="pointer-events-none hidden sm:block absolute right-6 bottom-16 w-36 md:w-44 opacity-85 animate-gentle-float"
        style={{ animationDelay: '1.1s' }}
      >
        <path d="M68 95 Q78 150 92 210" stroke="#E8D2B5" strokeWidth="1.5" fill="none" />
        <path d="M122 105 Q108 155 92 210" stroke="#E8D2B5" strokeWidth="1.5" fill="none" />
        <ellipse cx="66" cy="58" rx="29" ry="36" fill="#C9A26D" />
        <ellipse cx="57" cy="46" rx="7.5" ry="11" fill="#FFF5DF" opacity="0.5" />
        <ellipse cx="122" cy="68" rx="27" ry="34" fill="#F0DFCA" />
        <ellipse cx="114" cy="57" rx="7" ry="10" fill="#FFFFFF" opacity="0.55" />
      </svg>

      {/* Center Glassmorphic Birthday Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-lg rounded-3xl bg-[#241913]/65 backdrop-blur-xl border border-amber-200/25 px-6 py-8 sm:px-10 sm:py-10 text-center shadow-[0_28px_80px_rgba(0,0,0,0.45)]"
      >
        {/* Subtle floral crest */}
        <svg
          aria-hidden="true"
          viewBox="0 0 120 32"
          className="mx-auto mb-4 w-24 h-7 text-amber-300/80"
          fill="none"
        >
          <path d="M10 16 H44" stroke="currentColor" strokeWidth="1" opacity="0.5" />
          <path d="M76 16 H110" stroke="currentColor" strokeWidth="1" opacity="0.5" />
          <circle cx="60" cy="16" r="4.5" fill="currentColor" />
          <circle cx="49" cy="16" r="2" fill="currentColor" opacity="0.7" />
          <circle cx="71" cy="16" r="2" fill="currentColor" opacity="0.7" />
        </svg>

        <p className="text-sm sm:text-base tracking-[0.16em] font-semibold text-amber-200/90">
          {copy.greeting}
        </p>

        <h1 className="mt-2 font-display text-5xl sm:text-6xl font-bold text-[#FFF9F0] tracking-tight">
          {copy.name}
        </h1>

        <p className="mt-3 text-base sm:text-lg text-amber-100/90">{copy.subtitle}</p>

        <div className="my-6 h-px w-full bg-gradient-to-r from-transparent via-amber-200/30 to-transparent" />

        <div className="space-y-1 text-sm sm:text-base text-amber-100/85">
          <p className="font-medium">{copy.gregorianDate}</p>
          {language === 'bn' && (
            <p className="text-xs sm:text-sm text-amber-200/75">{copy.bengaliDate}</p>
          )}
        </div>

        <p className="mt-6 text-sm italic text-amber-200/85">{copy.signature}</p>

        <button
          type="button"
          onClick={onContinue}
          className="mt-7 min-h-[48px] px-8 py-3 rounded-xl bg-amber-300 hover:bg-amber-200 text-[#1A1410] font-semibold text-base shadow-lg shadow-amber-300/20 transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
        >
          {copy.cta}
        </button>
      </motion.div>
    </section>
  );
}
