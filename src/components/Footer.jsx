export default function Footer() {
  return (
    <footer className="bg-[#640D14] text-[#F5E6D3] py-16 px-6 md:px-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        <div className="space-y-4">
          <h4 className="font-display text-2xl uppercase tracking-wider text-white">SAFFRON &amp; SMOKE</h4>
          <p className="font-editorial text-sm text-[#F5E6D3]/70 max-w-xs leading-relaxed">
            A live wood-fire experience where heritage techniques meet contemporary kitchen choreography.
          </p>
        </div>
        <div>
          <h5 className="font-mono-label text-[10px] text-[#DC2626] uppercase tracking-widest mb-3">WORKFLOW</h5>
          <ul className="space-y-2 font-editorial text-sm text-[#F5E6D3]/80">
            <li><a href="#process" className="hover:text-white">Order &amp; Inventory</a></li>
            <li><a href="#process" className="hover:text-white">Reasoning Engine</a></li>
            <li><a href="#craft" className="hover:text-white">Kitchen Tools</a></li>
            <li><a href="#craft" className="hover:text-white">Cooking Process</a></li>
          </ul>
        </div>
        <div>
          <h5 className="font-mono-label text-[10px] text-[#DC2626] uppercase tracking-widest mb-3">KITCHEN</h5>
          <ul className="space-y-2 font-editorial text-sm text-[#F5E6D3]/80">
            <li>Press &amp; Reviews</li>
            <li>Studio Tasting</li>
            <li>Manifesto</li>
          </ul>
        </div>
        <div>
          <h5 className="font-mono-label text-[10px] text-[#DC2626] uppercase tracking-widest mb-3">COLOPHON</h5>
          <p className="font-editorial text-xs text-[#F5E6D3]/70 leading-relaxed">
            Set in Anton &amp; Fraunces. <br />
            Built with React, Tailwind &amp; Framer Motion. <br />
            © {new Date().getFullYear()} Saffron &amp; Smoke.
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between text-[10px] font-mono-label text-[#F5E6D3]/50 uppercase tracking-wider">
        <span>VOL. 01 — A CINEMATIC KITCHEN</span>
        <span>POWERED BY CRAFT • DESIGNED BY EXPERIMENT</span>
      </div>
    </footer>
  );
}