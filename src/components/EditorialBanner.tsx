import { motion } from 'framer-motion';

export default function EditorialBanner() {
  return (
    <section className="relative py-32 lg:py-48 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary via-muted to-background" />
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] opacity-[0.03]"
        style={{ background: 'radial-gradient(circle, hsl(43 72% 52%) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
        {/* Text */}
        <div className="flex-1 text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="font-body text-xs tracking-luxe text-gold uppercase mb-6"
          >
            The Editorial
          </motion.p>

          <motion.h3
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-display text-4xl lg:text-6xl font-light text-foreground leading-[1.05] mb-8"
          >
            Craftsmanship
            <br />
            Beyond
            <br />
            <span className="italic text-gold-light">Convention</span>
          </motion.h3>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
            className="font-body text-sm font-extralight text-muted-foreground leading-[1.8] max-w-md mx-auto lg:mx-0 mb-10"
          >
            Each piece is a dialogue between heritage techniques and contemporary vision.
            We source only the rarest fabrics, hand-finished in our European ateliers
            by artisans who have perfected their craft over generations.
          </motion.p>

          <motion.a
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.7 }}
            href="#"
            className="inline-block font-body text-xs tracking-luxe uppercase text-gold border-b border-gold/30 hover:border-gold pb-1 transition-colors"
          >
            Read the Story
          </motion.a>
        </div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="flex-1 max-w-md lg:max-w-lg"
        >
          <div className="relative aspect-[3/4] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&h=800&fit=crop"
              alt="Luxury fashion editorial"
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 border border-gold/10" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
