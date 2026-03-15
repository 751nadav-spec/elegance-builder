export default function Footer() {
  return (
    <footer className="border-t border-border/30 py-16 lg:py-20 px-6 lg:px-12 max-w-[1440px] mx-auto">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-16">
        {/* Brand */}
        <div className="col-span-2 lg:col-span-1">
          <h4 className="font-display text-xl tracking-luxe text-foreground mb-4">MAISON</h4>
          <p className="font-body text-xs text-muted-foreground leading-[1.8] max-w-xs">
            Defining quiet luxury since 2020. Timeless pieces for the modern connoisseur.
          </p>
        </div>

        {/* Links */}
        {[
          { title: 'SHOP', links: ['New Arrivals', 'Women', 'Men', 'Accessories'] },
          { title: 'ABOUT', links: ['Our Story', 'Ateliers', 'Sustainability', 'Careers'] },
          { title: 'HELP', links: ['Contact', 'Shipping', 'Returns', 'Size Guide'] },
        ].map((col) => (
          <div key={col.title}>
            <h5 className="font-body text-[10px] tracking-luxe uppercase text-gold mb-5">{col.title}</h5>
            <ul className="flex flex-col gap-3">
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#" className="font-body text-xs text-muted-foreground hover:text-foreground transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-border/20 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-body text-[10px] text-muted-foreground tracking-editorial">
          © 2026 MAISON. All rights reserved.
        </p>
        <div className="flex gap-6">
          {['Privacy', 'Terms', 'Cookies'].map((item) => (
            <a key={item} href="#" className="font-body text-[10px] text-muted-foreground hover:text-foreground tracking-editorial transition-colors">
              {item}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
