import React from 'react';
import { motion } from 'motion/react';
import { CalendarHeart, Clock, MapPin } from 'lucide-react';
import { WEDDING } from '../weddingConfig';

const GOLD = '#A68846';
const GOLD_DEEP = '#91763A';

// Page 4 — date, wedding timeline and venue inside an arch card.
export const Timeline: React.FC = () => {
  const { weekday, day, month, year } = WEDDING.dateParts;

  return (
    <section
      id="timeline"
      aria-label="Wedding timeline"
      className="relative min-h-[100dvh] w-full flex items-center justify-center px-4 py-16 bg-transparent"
    >
      <motion.div
        className="relative w-full max-w-md rounded-t-full bg-white/65 backdrop-blur-md border border-white/80 shadow-[0_20px_60px_rgba(145,118,58,0.15)] p-3"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        {/* Inner arch outline */}
        <div className="rounded-t-full border px-6 sm:px-8 pt-20 sm:pt-24 pb-10 text-center" style={{ borderColor: `${GOLD}40` }}>
          {/* Date */}
          <CalendarHeart className="w-11 h-11 mx-auto" strokeWidth={1.4} style={{ color: GOLD_DEEP }} />
          <p className="font-sans uppercase tracking-[0.35em] text-xs sm:text-sm mt-4 font-medium" style={{ color: GOLD }}>
            {weekday}
          </p>
          <p className="font-serif text-6xl font-medium mt-3 leading-none" style={{ color: GOLD_DEEP }}>{day}</p>
          <p className="font-serif uppercase tracking-[0.3em] text-base mt-3" style={{ color: GOLD_DEEP }}>
            {month} {year}
          </p>

          {/* Timeline */}
          <h2 className="font-display text-5xl sm:text-6xl mt-12 mb-8 tracking-normal" style={{ color: GOLD_DEEP }}>
            Wedding Timeline
          </h2>

          <ol className="relative text-left">
            <div
              aria-hidden="true"
              className="absolute left-[22px] top-6 bottom-6 w-px"
              style={{ background: `${GOLD}66` }}
            />
            {WEDDING.schedule.map((item, i) => (
              <motion.li
                key={item.title}
                className="relative flex items-center gap-4 sm:gap-5 py-4"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
              >
                <span
                  className="relative z-10 shrink-0 w-11 h-11 rounded-full bg-white flex items-center justify-center shadow-md border"
                  style={{ borderColor: `${GOLD}40` }}
                >
                  <Clock className="w-5 h-5" strokeWidth={1.6} style={{ color: GOLD_DEEP }} />
                </span>
                <div
                  className="flex-1 flex items-center justify-between gap-3 border-b pb-4 pt-1"
                  style={{ borderColor: `${GOLD}33` }}
                >
                  <span className="font-sans uppercase tracking-[0.2em] text-xs sm:text-sm font-medium text-[#4a3f26]">
                    {item.title}
                  </span>
                  <span className="font-serif text-lg sm:text-xl whitespace-nowrap" style={{ color: GOLD_DEEP }}>
                    {item.time}
                  </span>
                </div>
              </motion.li>
            ))}
          </ol>

          {/* Venue */}
          <div className="mt-12">
            <MapPin className="w-9 h-9 mx-auto" strokeWidth={1.4} style={{ color: GOLD_DEEP }} />
            <p className="font-serif text-2xl sm:text-3xl mt-3" style={{ color: GOLD_DEEP }}>{WEDDING.venue.hall}</p>
            <p className="font-sans uppercase tracking-[0.25em] text-xs mt-2 font-medium" style={{ color: GOLD }}>
              {WEDDING.venue.hotel}
            </p>
            <p className="font-sans uppercase tracking-[0.25em] text-[10px] sm:text-xs mt-1" style={{ color: GOLD }}>
              {WEDDING.venue.address}
            </p>
            <a
              href={WEDDING.venue.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center justify-center gap-3 w-full max-w-xs px-8 py-4 rounded-full text-white font-sans uppercase tracking-[0.3em] text-xs font-semibold shadow-[0_8px_20px_rgba(145,118,58,0.35)] hover:opacity-90 active:scale-[0.98] transition"
              style={{ background: `linear-gradient(135deg, ${GOLD_DEEP} 0%, #B8942A 100%)` }}
            >
              <MapPin className="w-4 h-4" />
              Live Location
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
