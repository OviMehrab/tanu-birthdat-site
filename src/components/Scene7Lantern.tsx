import { motion } from 'motion/react';
import { Flame } from 'lucide-react';
import { STORY_COPY } from '../data/storyCopy';
import type { Language } from '../utils/storyState';

interface Scene7LanternProps {
  language: Language;
  lanternReleased: boolean;
  onReleaseLantern: () => void;
  onContinue: () => void;
}

const STARS = [
  { x: '12%', y: '18%', size: 2 },
  { x: '24%', y: '12%', size: 1.5 },
  { x: '37%', y: '22%', size: 2.5 },
  { x: '52%', y: '10%', size: 2 },
  { x: '68%', y: '19%', size: 1.5 },
  { x: '81%', y: '14%', size: 2.5 },
  { x: '89%', y: '27%', size: 2 },
  { x: '18%', y: '34%', size: 1.5 },
  { x: '74%', y: '36%', size: 2 },
];

export function Scene7Lantern({
  language,
  lanternReleased,
  onReleaseLantern,
  onContinue,
}: Scene7LanternProps) {
  const copy = STORY_COPY.scene7[language];

  return (
    <section
      aria-label={copy.title}
      className="relative min-h-screen w-full flex flex-col items-center justify-between px-4 pt-20 pb-8 overflow-hidden bg-gradient-to-b from-[#0C1222] via-[#151E35] to-[#1E1C2A]"
    >
      {/* Starry December Night Sky */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {STARS.map((star, idx) => (
          <span
            key={idx}
            className="animate-twinkle absolute rounded-full bg-amber-100"
            style={{
              left: star.x,
              top: star.y,
              width: `${star.size * 2}px`,
              height: `${star.size * 2}px`,
              animationDelay: `${idx * 0.4}s`,
            }}
          />
        ))}

        {/* Calm distant Dhaka skyline silhouette */}
        <svg
          viewBox="0 0 1200 180"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 right-0 w-full h-36 opacity-55"
        >
          <path
            d="M0 180 L0 118 L45 118 L45 86 L95 86 L95 124 L145 124 L145 72 L205 72 L205 112 L270 112 L270 92 L340 92 L340 128 L410 128 L410 68 L480 68 L480 114 L560 114 L560 95 L635 95 L635 125 L710 125 L710 78 L785 78 L785 118 L865 118 L865 88 L945 88 L945 120 L1035 120 L1035 76 L1120 76 L1120 115 L1200 115 L1200 180 Z"
            fill="#090D18"
          />
        </svg>
      </div>

      {/* Header Card */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-lg rounded-2xl bg-white/8 backdrop-blur-md border border-white/12 px-6 py-5 text-center shadow-xl"
      >
        <p className="text-xs sm:text-sm font-medium text-amber-200/85">{copy.kicker}</p>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#FAF6F0]">
          {lanternReleased ? copy.releasedTitle : copy.title}
        </h1>
        <p className="mt-1.5 text-sm sm:text-base text-slate-200/85">
          {lanternReleased ? copy.releasedSubtitle : copy.subtitle}
        </p>
      </motion.div>

      {/* Sky Lantern Stage */}
      <div className="relative z-10 flex-1 w-full max-w-lg flex items-center justify-center my-4 min-h-[260px]">
        {/* Distant companion lanterns once released */}
        {lanternReleased && (
          <>
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 0.55, y: -120 }}
              transition={{ duration: 4.5, ease: 'easeOut' }}
              aria-hidden="true"
              className="absolute left-12 top-1/2 w-8 h-11 rounded-t-full rounded-b-lg bg-gradient-to-t from-amber-500 via-amber-300 to-amber-100 blur-[0.5px] shadow-[0_0_24px_rgba(251,191,36,0.5)]"
            />
            <motion.div
              initial={{ opacity: 0, y: 90 }}
              animate={{ opacity: 0.45, y: -140 }}
              transition={{ duration: 5.2, ease: 'easeOut', delay: 0.35 }}
              aria-hidden="true"
              className="absolute right-14 top-1/2 w-7 h-10 rounded-t-full rounded-b-lg bg-gradient-to-t from-amber-500 via-amber-300 to-amber-100 blur-[0.5px] shadow-[0_0_20px_rgba(251,191,36,0.45)]"
            />
          </>
        )}

        {/* Primary Interactive Paper Sky Lantern */}
        <motion.div
          animate={
            lanternReleased
              ? { y: -105, scale: 0.82, opacity: 0.95 }
              : { y: 0, scale: 1, opacity: 1 }
          }
          transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex flex-col items-center"
        >
          {/* Warm amber glow */}
          <div
            aria-hidden="true"
            className={`absolute -inset-6 rounded-full blur-2xl transition-opacity duration-700 ${
              lanternReleased ? 'bg-amber-400/45 opacity-100' : 'bg-amber-300/20 opacity-75'
            }`}
          />

          <svg
            viewBox="0 0 140 180"
            className="relative w-36 sm:w-44 h-auto drop-shadow-[0_16px_38px_rgba(245,158,11,0.35)]"
            role="img"
            aria-label={copy.title}
          >
            <defs>
              <linearGradient id="lanternGlow" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor={lanternReleased ? '#F59E0B' : '#D97706'} />
                <stop offset="45%" stopColor={lanternReleased ? '#FCD34D' : '#F3C06B'} />
                <stop offset="100%" stopColor={lanternReleased ? '#FEF3C7' : '#FDE6B6'} />
              </linearGradient>
            </defs>
            {/* Paper lantern body */}
            <path
              d="M34 32 Q70 8 106 32 L116 96 Q114 134 94 146 L46 146 Q26 134 24 96 Z"
              fill="url(#lanternGlow)"
              stroke="#FDE68A"
              strokeWidth="1.5"
            />
            {/* Vertical bamboo ribs */}
            <path d="M70 19 L70 146" stroke="#B45309" strokeWidth="1" opacity="0.35" />
            <path d="M47 25 Q42 86 50 146" stroke="#B45309" strokeWidth="1" opacity="0.3" />
            <path d="M93 25 Q98 86 90 146" stroke="#B45309" strokeWidth="1" opacity="0.3" />
            {/* Bottom ring & flame */}
            <ellipse cx="70" cy="146" rx="24" ry="5" fill="#78350F" />
            <ellipse
              cx="70"
              cy="141"
              rx={lanternReleased ? '8' : '5'}
              ry={lanternReleased ? '12' : '8'}
              fill="#FFFBEB"
            />
          </svg>
        </motion.div>
      </div>

      {/* Bottom Action */}
      <div className="relative z-10 pb-2">
        {!lanternReleased ? (
          <button
            type="button"
            onClick={onReleaseLantern}
            className="min-h-[48px] px-8 py-3 rounded-xl bg-amber-300 hover:bg-amber-200 text-[#1A1410] font-semibold text-base inline-flex items-center gap-2 shadow-lg shadow-amber-400/20 transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
          >
            <Flame className="w-5 h-5" aria-hidden="true" />
            <span>{copy.releaseButton}</span>
          </button>
        ) : (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            type="button"
            onClick={onContinue}
            className="min-h-[48px] px-8 py-3 rounded-xl bg-amber-300 hover:bg-amber-200 text-[#1A1410] font-semibold text-base shadow-lg shadow-amber-400/20 transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
          >
            {copy.nextCta}
          </motion.button>
        )}
      </div>
    </section>
  );
}
