import { AnimatePresence, motion } from 'motion/react';
import { MailOpen } from 'lucide-react';
import { FairyLightsBackdrop } from './FairyLightsBackdrop';
import { STORY_COPY } from '../data/storyCopy';
import type { Language } from '../utils/storyState';

interface Scene6GiftLetterProps {
  language: Language;
  giftOpened: boolean;
  onOpenGift: () => void;
  onContinue: () => void;
}

export function Scene6GiftLetter({
  language,
  giftOpened,
  onOpenGift,
  onContinue,
}: Scene6GiftLetterProps) {
  const copy = STORY_COPY.scene6[language];

  return (
    <section
      aria-label={copy.title}
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 pt-20 pb-10 overflow-hidden"
    >
      <FairyLightsBackdrop />

      <div className="relative z-10 w-full max-w-xl">
        <AnimatePresence mode="wait">
          {!giftOpened ? (
            <motion.div
              key="sealed-gift"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.35 }}
              className="rounded-3xl bg-[#221813]/80 backdrop-blur-xl border border-amber-200/20 px-6 py-8 sm:px-9 sm:py-10 text-center shadow-2xl"
            >
              <p className="text-xs sm:text-sm font-medium text-amber-200/85">{copy.kicker}</p>
              <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#FAF6F0]">
                {copy.title}
              </h1>

              {/* Tasteful Linen Envelope & Ribboned Gift Box Illustration */}
              <div className="my-7 flex justify-center">
                <svg
                  viewBox="0 0 220 150"
                  className="w-56 h-auto drop-shadow-xl"
                  role="img"
                  aria-label={copy.title}
                >
                  {/* Soft shadow */}
                  <ellipse cx="110" cy="138" rx="76" ry="8" fill="#120B08" opacity="0.5" />
                  {/* Linen envelope */}
                  <rect
                    x="28"
                    y="28"
                    width="164"
                    height="104"
                    rx="10"
                    fill="#F3E8D6"
                    stroke="#D6C2A3"
                    strokeWidth="2"
                  />
                  {/* Envelope flap */}
                  <path
                    d="M28 32 L110 88 L192 32"
                    fill="#EADAC0"
                    stroke="#D6C2A3"
                    strokeWidth="1.8"
                  />
                  {/* Champagne satin ribbon band */}
                  <rect x="28" y="75" width="164" height="6" fill="#C99A5B" opacity="0.45" />
                  {/* Wax seal */}
                  <circle cx="110" cy="86" r="16" fill="#B5655C" />
                  <circle
                    cx="110"
                    cy="86"
                    r="11"
                    fill="none"
                    stroke="#F4D7CE"
                    strokeWidth="1.2"
                    opacity="0.7"
                  />
                </svg>
              </div>

              <p className="text-sm sm:text-base text-amber-100/80 mb-6">{copy.closedPrompt}</p>

              <button
                type="button"
                onClick={onOpenGift}
                className="min-h-[48px] px-8 py-3 rounded-xl bg-amber-300 hover:bg-amber-200 text-[#1A1410] font-semibold text-base inline-flex items-center justify-center gap-2 shadow-lg shadow-amber-300/20 transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
              >
                <MailOpen className="w-5 h-5" aria-hidden="true" />
                <span>{copy.openButton}</span>
              </button>
            </motion.div>
          ) : (
            <motion.article
              key="unfolded-letter"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-3xl bg-[#FAF4EA] text-[#2A201A] border border-[#E5D5BC] px-6 py-8 sm:px-10 sm:py-10 shadow-[0_28px_80px_rgba(0,0,0,0.5)]"
            >
              <p className="text-xs font-semibold tracking-wide text-[#8C6843]">
                {copy.kicker}
              </p>

              <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#221913]">
                {copy.salutation}
              </h1>

              <div className="mt-5 space-y-4 text-sm sm:text-base leading-relaxed text-[#3E3128]">
                {copy.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-[#E4D6C0] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#2A201A]">{copy.closing}</p>
                  <p className="mt-1 text-sm italic text-[#7A5938]">{copy.signature}</p>
                </div>

                <button
                  type="button"
                  onClick={onContinue}
                  className="min-h-[48px] px-6 py-3 rounded-xl bg-[#2A1F18] hover:bg-[#3B2C22] text-[#FAF4EA] font-semibold text-sm sm:text-base transition-transform active:scale-95 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                >
                  {copy.nextCta}
                </button>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
