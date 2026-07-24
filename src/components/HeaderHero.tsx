import React from 'react';

const HeaderHero = () => (
  <header className="w-full bg-[#0A0A0C] border-b border-[#22222a] pb-8">
    {/* Navbar */}
    <nav className="flex items-center justify-between px-8 pt-8">
      <span className="font-mono text-xs tracking-widest text-[#E2B13C] uppercase">DAVE_INBLACK // 229/233 STUDIO</span>
      <div className="flex items-center gap-4">
        <span className="bg-[#121216] border border-[#22222a] text-xs px-3 py-1 rounded-full text-[#E2B13C] font-mono">DISPO ACCRA & COTONOU 🟢</span>
        <button className="bg-[#E2B13C] text-[#121216] font-bold uppercase px-4 py-2 rounded transition hover:bg-[#eac86b]">Lancer un projet</button>
      </div>
    </nav>
    {/* Hero Content */}
    <div className="flex flex-col md:flex-row items-center justify-between px-8 mt-16 gap-8">
      <div className="flex-1">
        <h1 className="text-4xl md:text-6xl font-extrabold uppercase text-[#E4E4E7] leading-tight tracking-tight">VISUAL STORYTELLER & DIGITAL CREATIVE</h1>
        <p className="mt-4 text-lg md:text-xl text-[#828290] font-mono uppercase">Beninese creator based in Ghana, fashion, music, photography.</p>
        <div className="flex flex-wrap gap-2 mt-6">
          <span className="bg-[#121216] border border-[#22222a] text-xs px-3 py-1 rounded-full text-[#E2B13C] font-mono uppercase">#Dave_photography_229</span>
          <span className="bg-[#121216] border border-[#22222a] text-xs px-3 py-1 rounded-full text-[#E2B13C] font-mono uppercase">#Social Media Strategy</span>
          <span className="bg-[#121216] border border-[#22222a] text-xs px-3 py-1 rounded-full text-[#E2B13C] font-mono uppercase">#Fashion & Music Culture</span>
        </div>
        <div className="flex gap-4 mt-8">
          <button className="bg-[#E2B13C] text-[#121216] font-bold uppercase px-6 py-2 rounded transition hover:bg-[#eac86b]">Consulter les projets</button>
          <button className="border border-[#E2B13C] text-[#E2B13C] font-mono uppercase px-6 py-2 rounded hover:bg-[#121216] transition" onClick={() => navigator.clipboard.writeText('davdegla@gmail.com')}>Copier Email davdegla@gmail.com</button>
        </div>
      </div>
      {/* Creative Press Pass Badge */}
      <div className="flex flex-col items-center bg-[#121216] border border-[#22222a] rounded-xl p-6 min-w-[260px] max-w-[320px] shadow-lg">
        <span className="text-xs font-mono text-[#828290] uppercase mb-2">CREATIVE PRESS PASS 2026</span>
        <div className="w-24 h-24 bg-[#22222a] rounded-full mb-3"></div>
        <span className="text-[#E4E4E7] font-bold uppercase">Degla Tchognon Yann-Sidney David</span>
        <span className="text-[#828290] text-xs font-mono">@dave_inblack</span>
        <span className="text-[#E2B13C] text-xs font-mono mt-2">Accra (GH) / Cotonou (BJ)</span>
      </div>
    </div>
    {/* Marquee Ticker */}
    <div className="w-full mt-12 overflow-hidden border-t border-[#22222a]">
      <div className="animate-marquee whitespace-nowrap py-2 text-[#E2B13C] font-mono text-sm uppercase">
        *CONTENT CREATION&nbsp;&nbsp;*COMMUNITY MANAGEMENT&nbsp;&nbsp;*BOUJIE BAKES VEGAN&nbsp;&nbsp;*DOKOSSA_CLOTHE&nbsp;&nbsp;*CONTENT CREATION&nbsp;&nbsp;*COMMUNITY MANAGEMENT&nbsp;&nbsp;*BOUJIE BAKES VEGAN&nbsp;&nbsp;*DOKOSSA_CLOTHE
      </div>
    </div>
  </header>
);

export default HeaderHero;
