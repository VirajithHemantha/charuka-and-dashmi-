import React from 'react';
import { motion } from 'motion/react';
import { WEDDING } from '../weddingConfig';

const GOLD = '#A68846';
const GOLD_DEEP = '#91763A';
const GOLD_LIGHT = '#B8942A';

// Page 2 — arch-shaped invitation card (save-the-date style).
export const InvitationCard: React.FC = () => {
  const { weekday, day, month, year } = WEDDING.dateParts;

  return (
    <section
      id="invitation"
      aria-label="Wedding invitation"
      className="relative min-h-[100dvh] w-full flex items-center justify-center px-5 py-16 bg-transparent"
    >
      <motion.div
        className="relative w-full max-w-md"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        {/* Offset decorative arch lines */}
        <div
          aria-hidden="true"
          className="absolute -top-3 -right-3 bottom-8 left-8 rounded-t-full border-t-2 border-r-2 pointer-events-none"
          style={{ borderColor: `${GOLD}99` }}
        />
        <div
          aria-hidden="true"
          className="absolute top-8 -left-3 bottom-[-12px] right-8 rounded-t-full border-l-2 border-b-2 pointer-events-none"
          style={{ borderColor: `${GOLD_LIGHT}66` }}
        />

        {/* Arch card */}
        <div className="relative rounded-t-full bg-white/70 backdrop-blur-md border border-white/80 shadow-[0_20px_60px_rgba(145,118,58,0.15)] px-6 sm:px-10 pt-24 sm:pt-28 pb-12 text-center">
          <p className="font-sans uppercase text-[11px] sm:text-xs tracking-[0.35em] font-semibold" style={{ color: GOLD_DEEP }}>
            We invite you to celebrate
          </p>
          <p className="font-serif italic text-lg sm:text-xl mt-2" style={{ color: GOLD_DEEP }}>
            our wedding
          </p>

          <h2 className="mt-8 flex flex-col items-center">
            <span className="font-display text-6xl sm:text-7xl leading-tight" style={{ color: GOLD_DEEP }}>
              {WEDDING.groomName}
            </span>
            <span className="font-display text-4xl sm:text-5xl my-1" style={{ color: GOLD_LIGHT }}>
              &amp;
            </span>
            <span className="font-display text-6xl sm:text-7xl leading-tight" style={{ color: GOLD_DEEP }}>
              {WEDDING.brideName}
            </span>
          </h2>

          {/* Divider */}
          <div className="flex items-center justify-center gap-4 mt-8" aria-hidden="true">
            <div className="h-px w-16" style={{ background: `${GOLD}80` }} />
            <svg width="10" height="10" viewBox="0 0 9 9"><polygon points="4.5,0 9,4.5 4.5,9 0,4.5" fill={GOLD_LIGHT} /></svg>
            <div className="h-px w-16" style={{ background: `${GOLD}80` }} />
          </div>

          {/* Date block */}
          <div className="mt-6">
            <p className="font-serif uppercase tracking-[0.3em] text-sm" style={{ color: GOLD_DEEP }}>{month}</p>
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-4 mt-2">
              <div className="border-y py-2 font-serif uppercase tracking-[0.2em] text-xs sm:text-sm" style={{ borderColor: `${GOLD}66`, color: GOLD_DEEP }}>
                {weekday}
              </div>
              <div className="font-serif text-5xl sm:text-6xl font-medium px-1" style={{ color: GOLD_DEEP }}>{day}</div>
              <div className="border-y py-2 font-serif uppercase tracking-[0.2em] text-xs sm:text-sm" style={{ borderColor: `${GOLD}66`, color: GOLD_DEEP }}>
                {WEDDING.schedule[0].time}
              </div>
            </div>
            <p className="font-serif tracking-[0.3em] text-sm mt-2" style={{ color: GOLD_DEEP }}>{year}</p>
          </div>

          {/* Venue */}
          <div className="mt-8 font-sans uppercase tracking-[0.25em] text-xs sm:text-sm leading-relaxed font-medium" style={{ color: GOLD_DEEP }}>
            <p>{WEDDING.venue.hall}</p>
            <p>{WEDDING.venue.hotel}</p>
            <p className="text-[10px] sm:text-xs mt-1 tracking-[0.2em]">{WEDDING.venue.address}</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
