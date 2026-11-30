import { motion } from 'motion/react';
import { Wind } from 'lucide-react';
import { FairyLightsBackdrop } from './FairyLightsBackdrop';
import { STORY_COPY } from '../data/storyCopy';
import type { Language } from '../utils/storyState';

interface Scene5CakeProps {
  language: Language;
  candlesBlown: boolean;
  onBlowCandles: () => void;
  onContinue: () => void;
}

const CANDLE_X = [82, 106, 130, 154, 178];

export function Scene5Cake({
  language,
  candlesBlown,
  onBlowCandles,
  onContinue,
}: Scene5CakeProps) {
  const copy = STORY_COPY.scene5[language];

  return (
    <section
      aria-label={copy.title}
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 pt-20 pb-10 overflow-hidden"
    >
      <FairyLightsBackdrop />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 w-full max-w-lg rounded-3xl bg-[#221813]/75 backdrop-blur-xl border border-amber-200/20 px-6 py-7 sm:px-9 sm:py-9 text-center shadow-2xl"
      >
        <p className="text-xs sm:text-sm font-medium text-amber-200/85">{copy.kicker}</p>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#FAF6F0]">
          {copy.title}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-amber-100/80 max-w-md mx-auto">
          {candlesBlown ? copy.blownBody : copy.subtitle}
        </p>

        {/* Artisanal Birthday Cake SVG (Zero age numbers anywhere!) */}
        <div className="relative my-6 flex justify-center">
          {/* Warm candlelight aura when lit */}
          {!candlesBlown && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-52 h-28 rounded-full bg-amber-300/20 blur-2xl"
            />
          )}

          <svg
            viewBox="0 0 260 225"
            className="w-64 sm:w-72 h-auto drop-shadow-2xl"
            role="img"
            aria-label={copy.title}
          >
            {/* Ceramic pedestal stand */}
            <ellipse cx="130" cy="204" rx="52" ry="9" fill="#D5C8B8" />
            <rect x="118" y="182" width="24" height="22" rx="4" fill="#E3D7C8" />
            <ellipse cx="130" cy="182" rx="88" ry="13" fill="#EFE6DA" />

            {/* Lower cake tier */}
            <rect x="54" y="132" width="152" height="50" rx="10" fill="#F4E7D4" />
            <path
              d="M54 146 Q74 160 92 146 Q110 160 130 146 Q150 160 168 146 Q186 160 206 146 L206 132 L54 132 Z"
              fill="#FFF8EE"
            />

            {/* Upper cake tier */}
            <rect x="74" y="90" width="112" height="44" rx="9" fill="#EBD7BE" />
            <path
              d="M74 103 Q92 116 111 103 Q130 116 149 103 Q168 116 186 103 L186 90 L74 90 Z"
              fill="#FFF9F1"
            />

            {/* Berry & rose petal garnish (no text, no age numbers) */}
            <circle cx="96" cy="89" r="5" fill="#B84B52" />
            <circle cx="130" cy="88" r="5.5" fill="#C4535A" />
            <circle cx="164" cy="89" r="5" fill="#B84B52" />
            <circle cx="113" cy="90" r="3" fill="#DFA29F" />
            <circle cx="147" cy="90" r="3" fill="#DFA29F" />

            {/* 5 Symmetrical Ivory Taper Candles */}
            {CANDLE_X.map((cx, idx) => (
              <g key={cx}>
                <rect x={cx - 3.5} y="54" width="7" height="35" rx="2.5" fill="#F9EBD6" />
                <line x1={cx} y1="49" x2={cx} y2="54" stroke="#3B2E26" strokeWidth="1.4" />
                {!candlesBlown ? (
                  <g
                    className="animate-flame"
                    style={{ animationDelay: `${idx * 0.18}s` }}
                  >
                    <ellipse cx={cx} cy="40" rx="5.5" ry="9" fill="#F59E0B" opacity="0.85" />
                    <ellipse cx={cx} cy="41.5" rx="2.8" ry="5.5" fill="#FEF3C7" />
                  </g>
                ) : (
                  <motion.path
                    initial={{ opacity: 0.85, y: 0 }}
                    animate={{ opacity: 0, y: -18 }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                    d={`M${cx} 47 Q${cx - 4} 38 ${cx + 3} 30`}
                    stroke="#E5E7EB"
                    strokeWidth="1.6"
                    fill="none"
                  />
                )}
              </g>
            ))}
          </svg>
        </div>

        {!candlesBlown ? (
          <button
            type="button"
            onClick={onBlowCandles}
            className="min-h-[48px] px-7 py-3 rounded-xl bg-amber-300 hover:bg-amber-200 text-[#1A1410] font-semibold text-base inline-flex items-center justify-center gap-2 shadow-lg shadow-amber-300/20 transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
          >
            <Wind className="w-5 h-5" aria-hidden="true" />
            <span>{copy.blowButton}</span>
          </button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <p className="text-lg font-semibold text-amber-200">{copy.blownTitle}</p>
            <button
              type="button"
              onClick={onContinue}
              className="min-h-[48px] px-7 py-3 rounded-xl bg-amber-300 hover:bg-amber-200 text-[#1A1410] font-semibold text-base shadow-lg shadow-amber-300/20 transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
            >
              {copy.nextCta}
            </button>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
