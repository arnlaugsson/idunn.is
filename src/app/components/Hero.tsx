import { motion } from 'motion/react';

export function Hero() {
  return (
    <section id="top" className="bg-stone-50 pt-40 pb-28 md:pt-52 md:pb-40">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm tracking-[0.3em] uppercase text-stone-600 mb-8">
            prófarkalestur &mdash; textagerð
          </p>

          <h1
            className="text-5xl md:text-6xl lg:text-7xl mb-8 text-stone-900 tracking-tight"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Iðunn Garðarsdóttir
          </h1>

          <motion.div
            aria-hidden="true"
            className="w-16 h-px bg-amber-700 mx-auto mb-8"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          />

          <p
            className="text-lg md:text-xl text-stone-600 leading-relaxed max-w-2xl mx-auto mb-12"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Prófarkalestur, textagerð og verkefnastjórn.
            Íslenskufræðingur og lögfræðingur með reynslu af
            fjölbreyttum verkefnum.
          </p>

          <a
            href="#contact"
            className="inline-block border border-stone-900 text-stone-900 px-8 py-3 text-sm tracking-wide uppercase hover:bg-stone-900 hover:text-stone-50 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2"
          >
            Hafðu samband
          </a>
        </div>
      </div>
    </section>
  );
}
