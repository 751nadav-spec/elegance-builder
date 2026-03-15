import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/50 to-background" />

      {/* Subtle gold radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-[0.04]"
        style={{ background: 'radial-gradient(circle, hsl(43 72% 52%) 0%, transparent 70%)' }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-body text-xs tracking-luxe text-gold uppercase mb-8"
        >
          Spring / Summer 2026
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="font-display text-5xl sm:text-6xl lg:text-8xl font-light leading-[0.95] tracking-tight text-foreground mb-6"
        >
          The Art of
          <br />
          <span className="italic font-light text-gold-light">Quiet Luxury</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="font-body text-base sm:text-lg font-extralight text-muted-foreground max-w-xl mx-auto leading-relaxed mb-12"
        >
          Timeless silhouettes crafted from the finest materials.
          <br className="hidden sm:block" />
          Where understated elegance meets uncompromising quality.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="flex items-center justify-center gap-8"
        >
          <a
            href="#"
            className="group inline-flex items-center gap-3 font-body text-xs tracking-luxe uppercase text-foreground border border-border hover:border-gold/50 px-8 py-4 transition-all duration-500 hover:bg-gold/5"
          >
            Explore Collection
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href="#"
            className="font-body text-xs tracking-editorial uppercase text-muted-foreground hover:text-gold transition-colors duration-500 underline underline-offset-4 decoration-border hover:decoration-gold/50"
          >
            View Lookbook
          </a>
        </motion.div>
      </div>

      {/* Bottom fade line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
    </section>
  );
}
