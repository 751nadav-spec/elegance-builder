import { motion } from 'framer-motion';

const products = [
  {
    id: 1,
    name: 'Structured Wool Blazer',
    price: '€1,290',
    tag: 'NEW',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&h=800&fit=crop',
  },
  {
    id: 2,
    name: 'Cashmere Draped Coat',
    price: '€2,450',
    image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&h=800&fit=crop',
  },
  {
    id: 3,
    name: 'Silk Midi Dress',
    price: '€890',
    tag: 'EXCLUSIVE',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=800&fit=crop',
  },
  {
    id: 4,
    name: 'Tailored Linen Trousers',
    price: '€680',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=800&fit=crop',
  },
];

export default function FeaturedGrid() {
  return (
    <section className="relative py-24 lg:py-32 px-6 lg:px-12 max-w-[1440px] mx-auto">
      {/* Section header */}
      <div className="flex items-end justify-between mb-16">
        <div>
          <p className="font-body text-xs tracking-luxe text-gold uppercase mb-3">Curated Selection</p>
          <h3 className="font-display text-3xl lg:text-5xl font-light text-foreground leading-tight">
            This Season's
            <br />
            <span className="italic text-gold-light">Finest</span>
          </h3>
        </div>
        <a
          href="#"
          className="hidden sm:block font-body text-xs tracking-editorial uppercase text-muted-foreground hover:text-gold transition-colors underline underline-offset-4 decoration-border hover:decoration-gold/50"
        >
          View All
        </a>
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {products.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.15 }}
            className="group cursor-pointer"
          >
            {/* Image */}
            <div className="relative aspect-[3/4] overflow-hidden bg-secondary mb-4">
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {product.tag && (
                <span className="absolute top-3 left-3 font-body text-[9px] tracking-luxe uppercase bg-gold text-primary-foreground px-3 py-1">
                  {product.tag}
                </span>
              )}

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-background/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-6">
                <span className="font-body text-xs tracking-luxe uppercase text-foreground bg-background/80 backdrop-blur-sm px-6 py-2.5 border border-border/50">
                  Quick View
                </span>
              </div>
            </div>

            {/* Info */}
            <h4 className="font-body text-sm font-light text-foreground group-hover:text-gold-light transition-colors leading-snug mb-1">
              {product.name}
            </h4>
            <p className="font-body text-xs text-muted-foreground tracking-wide">
              {product.price}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
