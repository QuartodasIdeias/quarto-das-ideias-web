import React, { useState } from 'react';
import { Menu, X, MessageSquare, Zap } from 'lucide-react';
import { WHATSAPP_LINK } from '../data/catalog.js';

const NAV_LINKS = [
  { href: '#lia', label: 'LIA 24/7' },
  { href: '#solucoes', label: 'Soluções' },
  { href: '#blog', label: 'Blog & Notícias' },
  { href: '#planos', label: 'Planos' },
  { href: '#combos', label: 'Combos 10% OFF' },
  { href: '#contato', label: 'Contato' }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Top Strategic Promo Ticker */}
      <div className="bg-[#0F1F33] text-white border-b-2 border-[#0F1F33] py-2 px-4 text-xs sm:text-sm font-bold">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 bg-[#F9D43A] text-[#0F1F33] px-2 py-0.5 text-[11px] font-black border border-[#0F1F33]">
              <Zap className="w-3.5 h-3.5" aria-hidden="true" />
              OPERAÇÃO 24/7
            </span>
            <span>
              Combos LIA + Movimentador Instagram + Tráfego Pago com{' '}
              <strong className="text-[#F9D43A]">10% de desconto</strong>
            </span>
          </div>
          <a
            href="#combos"
            className="text-[#38B6FF] hover:text-[#F9D43A] underline underline-offset-2 font-extrabold"
          >
            Ver condições →
          </a>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-white border-b-2 border-[#0F1F33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#topo" className="flex items-center gap-3 shrink-0 focus-visible:outline-2 focus-visible:outline-[#2BA3E6]">
            <img
              src="/logo-quarto.jpg"
              alt="Logo O Quarto das Ideias"
              className="w-10 h-10 object-cover border-2 border-[#0F1F33]"
            />
            <div className="leading-tight">
              <div className="font-black text-sm sm:text-base tracking-tight text-[#0F1F33]">
                O QUARTO DAS IDEIAS
              </div>
              <div className="text-[11px] font-bold text-[#526277] uppercase tracking-wider">
                Marketing · IA · Automação
              </div>
            </div>
          </a>

          <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-bold text-[#0F1F33] hover:text-[#2BA3E6] transition-colors py-2 focus-visible:outline-2 focus-visible:outline-[#2BA3E6]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`${WHATSAPP_LINK}?text=${encodeURIComponent('Olá! Vim pelo site d\'O Quarto das Ideias e quero conhecer as soluções 24/7.')}`}
              target="_blank"
              rel="noreferrer"
              className="btn-nb bg-[#F9D43A] text-[#0F1F33] px-4 py-2.5 text-xs sm:text-sm inline-flex items-center gap-2 min-h-[44px]"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Falar no WhatsApp</span>
              <span className="sm:hidden">WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={open}
              className="lg:hidden btn-nb bg-white text-[#0F1F33] p-2.5 min-w-[44px] min-h-[44px] inline-flex items-center justify-center"
            >
              {open ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {open && (
          <nav
            aria-label="Menu mobile"
            className="lg:hidden border-t-2 border-[#0F1F33] bg-[#EAF6FD] px-4 py-4 flex flex-col gap-2"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="box bg-white px-4 py-3 text-sm font-extrabold text-[#0F1F33] min-h-[44px] flex items-center justify-between"
              >
                <span>{link.label}</span>
                <span className="text-[#2BA3E6]">→</span>
              </a>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}
