import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useParams, useSearchParams } from 'react-router-dom';
import { submitToGoogleSheet } from '../googleSheets';
import { COUPLE_NAMES, resolveGuestName } from '../weddingConfig';

// Collects wishes and sends them privately to the "Wishes" Google Sheet.
// Submitted wishes are intentionally NOT displayed on the invitation.
export const WishesForm: React.FC = () => {
  const { guestName } = useParams();
  const [searchParams] = useSearchParams();
  const invitedAs = resolveGuestName(guestName, searchParams) ?? '';

  const [name, setName] = useState(invitedAs);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Please enter your name and a wish');
      return;
    }
    setIsSubmitting(true);
    setError(null);
    try {
      await submitToGoogleSheet('wishes', {
        name: name.trim(),
        message: message.trim(),
        invitedAs,
        submittedAt: new Date().toISOString(),
      });
      setSubmitted(true);
      setMessage('');
    } catch (err) {
      console.error(err);
      setError('Failed to send your wish. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const glow = { textShadow: '0 0 15px rgba(255,255,255,1), 0 0 8px rgba(255,255,255,0.9)' };

  return (
    <section id="wishes" aria-label="Send your wishes" className="py-20 sm:py-28 px-6 bg-transparent text-[#91763A]">
      <motion.div
        className="mx-auto max-w-xl text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <p className="text-[10px] font-extrabold uppercase tracking-[0.6em] mb-3 font-sans" style={glow}>
          Blessings &amp; Wishes
        </p>
        <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl mb-4" style={{ color: '#91763A', ...glow }}>
          Send Your Love
        </h2>
        <p className="font-sans text-xs sm:text-sm font-bold uppercase tracking-widest mb-10" style={glow}>
          Share a wish for {COUPLE_NAMES}
        </p>

        {submitted ? (
          <div className="text-center p-6 border border-[#B8942A]/30 rounded-2xl bg-white/80 backdrop-blur-sm shadow-xl">
            <p className="text-lg font-serif text-[#B8942A] mb-2">Thank you for your blessings!</p>
            <p className="text-sm font-sans text-[#9E7B22]">Your wish has been sent to the couple.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-6 items-center w-full max-w-md mx-auto">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              maxLength={120}
              disabled={isSubmitting}
              className="w-full bg-transparent border-b-2 border-[#B8942A]/60 text-center text-[#91763A] pb-3 font-sans font-bold focus:outline-none focus:border-[#B8942A] transition-colors placeholder:text-[#91763A]/60"
              style={{ textShadow: '0 0 10px rgba(255,255,255,0.8)' }}
            />
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your wish..."
              rows={4}
              maxLength={1500}
              disabled={isSubmitting}
              className="w-full bg-white/60 backdrop-blur-sm border border-[#B8942A]/40 rounded-2xl p-4 text-[#91763A] font-sans font-semibold focus:outline-none focus:border-[#B8942A] transition-colors placeholder:text-[#91763A]/60 resize-none"
            />
            {error && <p className="text-red-400 text-xs font-sans mt-[-10px]">{error}</p>}
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-10 py-4 font-sans text-xs uppercase tracking-[0.3em] transition-all duration-300 hover:opacity-80 active:scale-[0.98] rounded-full w-full max-w-xs font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ background: 'linear-gradient(135deg, #C0C0C0 0%, #B8942A 100%)', color: '#111111', border: '1px solid #C0C0C0' }}
            >
              {isSubmitting ? 'Sending...' : 'Send Wish'}
            </button>
          </form>
        )}
      </motion.div>
    </section>
  );
};
