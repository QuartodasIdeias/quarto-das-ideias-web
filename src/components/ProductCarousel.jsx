import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, ArrowRight, Sparkles } from 'lucide-react';
import { CAROUSEL_PRODUCTS } from '../data/catalog.js';

export default function ProductCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CAROUSEL_PRODUCTS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused]);

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + CAROUSEL_PRODUCTS.length) % CAROUSEL_PRODUCTS.length);
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % CAROUSEL_PRODUCTS.length);
  };

  const current = CAROUSEL_PRODUCTS[activeIndex];
  const nextOne = CAROUSEL_PRODUCTS[(activeIndex + 1) % CAROUSEL_PRODUCTS.length];

  const themeMap = {
    yellow: 'bg-[#F9D43A] text-[#0F1F33]',
    navy: 'bg-[#0F1F33] text-white',
    blue: 'bg-[#2BA3E6] text-[#0F1F33]',
    white: 'bg-white text-[#0F1F33]'
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Carrossel de Produtos e Soluções O Quarto das Ideias"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="max-w-7xl mx-auto px-4 sm:px-6 -mt-6 relative z-10 pb-8"
    >
      <div className="box bg-white p-4 sm:p-6 space-y-4">
        {/* Carousel Header & Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 bg-[#0F1F33] text-[#F9D43A] px-2.5 py-1 text-[11px] font-black uppercase">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              NOSSOS PRODUTOS &amp; SOLUÇÕES
            </span>
            <span className="text-xs font-bold text-[#526277]" aria-live="polite">
              {activeIndex + 1} de {CAROUSEL_PRODUCTS.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Retomar rotação do carrossel' : 'Pausar rotação do carrossel'}
              className="btn-nb bg-[#F3F5F8] text-[#0F1F33] p-2 min-w-[40px] min-h-[40px] inline-flex items-center justify-center"
            >
              {paused ? <Play className="w-4 h-4" aria-hidden="true" /> : <Pause className="w-4 h-4" aria-hidden="true" />}
            </button>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Produto anterior"
              className="btn-nb bg-white text-[#0F1F33] p-2 min-w-[40px] min-h-[40px] inline-flex items-center justify-center"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Próximo produto"
              className="btn-nb bg-[#F9D43A] text-[#0F1F33] p-2 min-w-[40px] min-h-[40px] inline-flex items-center justify-center"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Slides Grid (Active Feature + Next Preview) */}
        <div className="grid lg:grid-cols-12 gap-4">
          <div className={`lg:col-span-8 border-2 border-[#0F1F33] p-5 sm:p-6 flex flex-col justify-between gap-4 ${themeMap[current.theme] || themeMap.yellow}`}>
            <div className="space-y-2">
              <span className={`inline-block px-2.5 py-0.5 text-[10px] font-black uppercase border border-[#0F1F33] ${current.theme === 'navy' ? 'bg-[#2BA3E6] text-[#0F1F33]' : 'bg-white text-[#0F1F33]'}`}>
                {current.badge}
              </span>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-2xl sm:text-3xl font-black tracking-tight">{current.title}</h2>
                <span className={`text-sm sm:text-base font-black ${current.theme === 'navy' ? 'text-[#F9D43A]' : 'text-[#0F1F33]'}`}>
                  {current.price}
                </span>
              </div>
              <p className={`text-sm sm:text-base leading-relaxed max-w-2xl ${current.theme === 'navy' ? 'text-slate-200' : 'text-[#162436]'}`}>
                {current.desc}
              </p>
            </div>
            <div>
              <a
                href={current.href}
                className={`btn-nb px-5 py-2.5 text-sm inline-flex items-center gap-2 min-h-[44px] ${
                  current.theme === 'navy' ? 'bg-[#F9D43A] text-[#0F1F33]' : 'bg-[#0F1F33] text-white'
                }`}
              >
                <span>{current.cta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={nextSlide}
            className="lg:col-span-4 box-interactive bg-[#EAF6FD] p-5 text-left flex flex-col justify-between gap-3"
          >
            <div className="space-y-1.5">
              <div className="text-[10px] font-black uppercase text-[#2BA3E6]">A SEGUIR NO CARROSSEL</div>
              <div className="text-lg font-black text-[#0F1F33]">{nextOne.title}</div>
              <div className="text-xs font-extrabold text-[#0F1F33]">{nextOne.price}</div>
              <p className="text-xs text-[#526277] line-clamp-2">{nextOne.desc}</p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-black text-[#0F1F33]">
              Ver próximo <ArrowRight className="w-3.5 h-3.5 text-[#2BA3E6]" aria-hidden="true" />
            </span>
          </button>
        </div>

        {/* Dots */}
        <div className="flex items-center justify-center gap-2 pt-1">
          {CAROUSEL_PRODUCTS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Ir para ${item.title}`}
              aria-current={idx === activeIndex ? 'true' : undefined}
              className={`h-2.5 border border-[#0F1F33] transition-all ${
                idx === activeIndex ? 'w-8 bg-[#0F1F33]' : 'w-2.5 bg-[#EAF6FD] hover:bg-[#2BA3E6]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
