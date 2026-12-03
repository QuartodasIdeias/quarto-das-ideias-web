import React, { useState, useEffect } from 'react';
import {
  Zap,
  Bot,
  Smartphone,
  TrendingUp,
  Compass,
  Settings,
  FileText,
  ShoppingBag,
  Scissors,
  Utensils,
  Newspaper,
  Check,
  CreditCard,
  ArrowRight,
  MessageSquare,
  Instagram,
  Globe
} from 'lucide-react';
import Navbar from './components/Navbar.jsx';
import ProductCarousel from './components/ProductCarousel.jsx';
import PromoBanner from './components/PromoBanner.jsx';
import BlogSection from './components/BlogSection.jsx';
import LuziaChatWidget from './components/LuziaChatWidget.jsx';
import {
  WHATSAPP_LINK,
  LIA_VERSIONS,
  AGENCY_SERVICES,
  LIA_PLANS,
  MOVIMENTADOR_PLANS,
  CONTENT_PLANS,
  COMBOS_247,
  STRATEGIC_ADS
} from './data/catalog.js';

const LIA_ICONS = {
  loja: ShoppingBag,
  barbearia: Scissors,
  restaurante: Utensils,
  blog: Newspaper
};

const SERVICE_ICONS = {
  'movimentador-instagram': Smartphone,
  conteudo: FileText,
  chatbot: Bot,
  trafego: TrendingUp,
  consultoria: Compass,
  automacao: Settings
};

export default function App() {
  const [bootstrap, setBootstrap] = useState(null);
  const [selectedLia, setSelectedLia] = useState('loja');

  useEffect(() => {
    fetch('/api/public/bootstrap')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) setBootstrap(data);
      })
      .catch(() => {});
  }, []);

  const currentLia = LIA_VERSIONS.find((v) => v.id === selectedLia) || LIA_VERSIONS[0];

  return (
    <div id="topo" className="min-h-screen flex flex-col bg-white text-[#162436]">
      <Navbar />

      <main className="flex-1">
        {/* ==================== HERO (AGÊNCIA + NEO-BRUTALISMO) ==================== */}
        <section className="bg-grid-navy text-white py-14 sm:py-20 border-b-2 border-[#0F1F33]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-4">
                <div className="pixel-bar" aria-hidden="true">
                  <span className="bg-[#2BA3E6]" />
                  <span className="bg-[#2BA3E6]" />
                  <span className="bg-white" />
                  <span className="bg-[#F9D43A]" />
                  <span className="bg-[#F9D43A]" />
                </div>
                <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-[#38B6FF]">
                  OPERAÇÃO CONTÍNUA · 24 HORAS POR DIA
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black leading-[1.06] tracking-tight">
                Quem automatiza hoje, vende{' '}
                <span className="inline-block bg-[#F9D43A] text-[#0F1F33] px-2.5 py-0.5 border-2 border-[#0F1F33]">
                  24 horas por dia.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                Somos a agência que une <strong className="text-white">inteligência artificial, Movimentador Instagram, Socialbot e tráfego pago</strong> para que sua empresa atenda, publique e feche vendas sem depender de horário comercial.
              </p>

              <div className="flex flex-wrap gap-4 pt-1">
                <a
                  href="#lia"
                  className="btn-nb bg-[#F9D43A] text-[#0F1F33] px-6 py-3.5 text-sm sm:text-base inline-flex items-center gap-2 min-h-[48px]"
                >
                  <Zap className="w-4 h-4" aria-hidden="true" />
                  <span>Conhecer a LIA 24/7</span>
                </a>
                <a
                  href="#blog"
                  className="btn-nb bg-[#2BA3E6] text-[#0F1F33] px-6 py-3.5 text-sm sm:text-base inline-flex items-center gap-2 min-h-[48px]"
                >
                  <Newspaper className="w-4 h-4" aria-hidden="true" />
                  <span>Ver Blog &amp; Notícias</span>
                </a>
              </div>
            </div>

            {/* Bento Showcase Right */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <a href="#lia" className="box-interactive bg-white text-[#0F1F33] p-5 space-y-2">
                <span className="inline-block bg-[#F9D43A] px-2 py-0.5 text-[10px] font-black border border-[#0F1F33]">
                  PLATAFORMA IA
                </span>
                <div className="text-xl font-black">LIA 24/7</div>
                <p className="text-xs text-[#526277] leading-snug">
                  Loja, Barbearia, Restaurante e Blog vendendo no piloto automático.
                </p>
              </a>

              <a href="#solucoes" className="box-interactive bg-[#2BA3E6] text-[#0F1F33] p-5 space-y-2">
                <span className="inline-block bg-white px-2 py-0.5 text-[10px] font-black border border-[#0F1F33]">
                  MOVIMENTADOR INSTAGRAM
                </span>
                <div className="text-xl font-black">+300 ações/dia</div>
                <p className="text-xs text-[#0F1F33] font-medium leading-snug">
                  Networking real no Instagram em aparelhos físicos 4G anti-ban.
                </p>
              </a>

              <a href="#blog" className="box-interactive bg-[#EAF6FD] text-[#0F1F33] p-5 space-y-2 col-span-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 bg-[#0F1F33] text-[#27C46B] px-2.5 py-0.5 text-[10px] font-black uppercase">
                    <span className="w-2 h-2 rounded-full bg-[#27C46B]" aria-hidden="true" />
                    SOCIALBOT SINCRONIZADO
                  </span>
                  <span className="text-xs font-black text-[#0F1F33]">
                    {bootstrap?.stats?.totalPosts ?? 6} posts no ar
                  </span>
                </div>
                <div className="text-base font-black">
                  Notícias e propagandas das redes direto para o Blog do site
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* ==================== CARROSSEL DE PRODUTOS NO TOPO ==================== */}
        <ProductCarousel />

        {/* ==================== FEED MISTO 3:1 (NOTÍCIAS + PROPAGANDAS) ==================== */}
        <BlogSection initialBootstrap={bootstrap} />

        {/* ==================== LIA · 4 VERSÕES ==================== */}
        <section id="lia" className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-black uppercase tracking-[0.18em] text-[#2BA3E6]">
                LOJA INTELIGENTE AUTOMÁTICA
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-[#0F1F33] tracking-tight">
                Sua estrutura vendendo e atendendo 24/7, sozinha.
              </h2>
              <p className="text-sm sm:text-base text-[#526277]">
                Escolha a modalidade da LIA ideal para o seu modelo de negócio. Todas incluem implantação assistida e suporte d&apos;O Quarto das Ideias.
              </p>
            </div>

            {/* LIA Switcher Tabs */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Versões da LIA">
              {LIA_VERSIONS.map((ver) => {
                const Icon = LIA_ICONS[ver.id] || Zap;
                const active = selectedLia === ver.id;
                return (
                  <button
                    key={ver.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedLia(ver.id)}
                    className={`btn-nb px-4 py-2.5 text-xs sm:text-sm inline-flex items-center gap-2 min-h-[44px] ${
                      active ? 'bg-[#F9D43A] text-[#0F1F33]' : 'bg-white text-[#0F1F33]'
                    }`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                    <span>{ver.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected LIA Showcase */}
          <div className="box bg-[#EAF6FD] p-6 sm:p-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b-2 border-[#0F1F33] pb-5">
              <div className="space-y-1.5">
                <span className="inline-block bg-[#0F1F33] text-[#F9D43A] px-2.5 py-0.5 text-[11px] font-black uppercase">
                  {currentLia.badge}
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-[#0F1F33]">
                  {currentLia.headline}
                </h3>
                <p className="text-sm sm:text-base text-[#162436] max-w-2xl">
                  {currentLia.description}
                </p>
              </div>
              <a
                href={`${WHATSAPP_LINK}?text=${encodeURIComponent(`Olá! Quero conhecer a ${currentLia.name} para o meu negócio.`)}`}
                target="_blank"
                rel="noreferrer"
                className="btn-nb bg-[#0F1F33] text-white px-5 py-3 text-sm inline-flex items-center gap-2 shrink-0 min-h-[44px]"
              >
                <span>Quero a {currentLia.name}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {currentLia.steps.map((step) => (
                <div key={step.tag} className="box bg-white p-5 space-y-2">
                  <span className="inline-block bg-[#F9D43A] text-[#0F1F33] px-2 py-0.5 text-[10px] font-black border border-[#0F1F33]">
                    {step.tag}
                  </span>
                  <h4 className="text-base font-black text-[#0F1F33] leading-snug">
                    {step.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#526277] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== SOLUÇÕES DA AGÊNCIA ==================== */}
        <section id="solucoes" className="py-16 sm:py-20 bg-white border-t-2 border-[#0F1F33]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-black uppercase tracking-[0.18em] text-[#2BA3E6]">
                ECOSSISTEMA COMPLETO DE AGÊNCIA
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-[#0F1F33] tracking-tight">
                Serviços &amp; Automações sob medida para escalar
              </h2>
              <p className="text-sm sm:text-base text-[#526277]">
                Da atração de público ao fechamento no WhatsApp, cada peça do nosso Guia de Soluções trabalha integrada.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {AGENCY_SERVICES.map((srv) => {
                const Icon = SERVICE_ICONS[srv.id] || Zap;
                return (
                  <div key={srv.id} className="box-interactive bg-white p-6 flex flex-col justify-between gap-5">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center justify-center w-10 h-10 bg-[#EAF6FD] border-2 border-[#0F1F33] text-[#0F1F33]">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <span className="bg-[#F9D43A] text-[#0F1F33] px-2.5 py-0.5 text-[10px] font-black uppercase border border-[#0F1F33]">
                          {srv.tag}
                        </span>
                      </div>

                      <h3 className="text-xl font-black text-[#0F1F33]">{srv.title}</h3>
                      <p className="text-sm font-bold text-[#2BA3E6] leading-snug">{srv.subtitle}</p>

                      <ul className="space-y-2 pt-1">
                        {srv.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[#526277]">
                            <Check className="w-4 h-4 text-[#27C46B] shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t-2 border-[#0F1F33] flex items-center justify-between gap-3">
                      <span className="text-xs font-black text-[#0F1F33]">{srv.price}</span>
                      <a
                        href={`${WHATSAPP_LINK}?text=${encodeURIComponent(`Olá! Tenho interesse em ${srv.title}.`)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-nb bg-[#0F1F33] text-white px-4 py-2 text-xs inline-flex items-center gap-1.5 min-h-[40px]"
                      >
                        <span>{srv.cta}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Propaganda Estratégica #2 (Movimentador Instagram) */}
            <PromoBanner {...STRATEGIC_ADS[1]} />
          </div>
        </section>

        {/* ==================== PLANOS & COMBOS 24/7 ==================== */}
        <section id="planos" className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
            {/* LIA Plans */}
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-black uppercase tracking-[0.18em] text-[#2BA3E6]">
                  INVESTIMENTO TRANSPARENTE
                </div>
                <h2 className="text-3xl sm:text-4xl font-black text-[#0F1F33] tracking-tight">
                  Planos da LIA (todas as versões)
                </h2>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {LIA_PLANS.map((plan) => (
                  <div
                    key={plan.name}
                    className={`p-6 flex flex-col justify-between gap-5 ${
                      plan.popular ? 'box-navy' : 'box bg-white'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black uppercase tracking-wider">
                          Plano {plan.name}
                        </span>
                        {plan.popular && (
                          <span className="bg-[#F9D43A] text-[#0F1F33] px-2 py-0.5 text-[10px] font-black border border-[#0F1F33]">
                            MAIS ESCOLHIDO
                          </span>
                        )}
                      </div>
                      <div className="text-3xl sm:text-4xl font-black">
                        {plan.price}
                        <span className="text-sm font-bold opacity-80">{plan.period}</span>
                      </div>
                      <p className={`text-xs font-semibold ${plan.popular ? 'text-slate-300' : 'text-[#526277]'}`}>
                        {plan.total}
                      </p>
                    </div>
                    <a
                      href={`${WHATSAPP_LINK}?text=${encodeURIComponent(`Olá! Quero contratar a LIA no Plano ${plan.name} (${plan.price}/mês).`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className={`btn-nb px-4 py-3 text-sm text-center min-h-[44px] flex items-center justify-center ${
                        plan.popular ? 'bg-[#F9D43A] text-[#0F1F33]' : 'bg-[#EAF6FD] text-[#0F1F33]'
                      }`}
                    >
                      Contratar Plano {plan.name}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Movimentador Instagram & Assessoria */}
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="box bg-[#EAF6FD] p-6 space-y-4">
                <h3 className="text-xl font-black text-[#0F1F33]">Planos Movimentador Instagram</h3>
                <div className="grid sm:grid-cols-3 gap-3">
                  {MOVIMENTADOR_PLANS.map((p) => (
                    <div key={p.name} className="box bg-white p-4 space-y-1">
                      <div className="text-xs font-black text-[#2BA3E6] uppercase">{p.name}</div>
                      <div className="text-2xl font-black text-[#0F1F33]">
                        {p.price}
                        <span className="text-xs font-bold">{p.period}</span>
                      </div>
                      <div className="text-[10px] text-[#526277] font-medium">{p.total}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="box bg-[#FEF9E0] p-6 space-y-4">
                <h3 className="text-xl font-black text-[#0F1F33]">Assessoria de Conteúdo</h3>
                <div className="grid sm:grid-cols-3 gap-3">
                  {CONTENT_PLANS.map((p) => (
                    <div key={p.name} className="box bg-white p-4 space-y-1">
                      <div className="text-xs font-black text-[#0F1F33] uppercase">{p.name}</div>
                      <div className="text-2xl font-black text-[#0F1F33]">
                        {p.price}
                        <span className="text-xs font-bold">{p.period}</span>
                      </div>
                      <div className="text-[11px] text-[#526277]">{p.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Combos 24/7 com 10% de desconto */}
            <div id="combos" className="space-y-6 pt-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-2">
                  <span className="inline-block bg-[#F9D43A] text-[#0F1F33] px-3 py-1 text-xs font-black border-2 border-[#0F1F33]">
                    10% DE DESCONTO DIRETO
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-black text-[#0F1F33] tracking-tight">
                    Combos 24/7 · Operação Completa
                  </h2>
                </div>
                <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#0F1F33] bg-[#EAF6FD] px-3.5 py-2 border-2 border-[#0F1F33]">
                  <CreditCard className="w-4 h-4 text-[#2BA3E6]" aria-hidden="true" />
                  <span>Aceitamos todos os cartões de crédito</span>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {COMBOS_247.map((combo) => (
                  <div
                    key={combo.name}
                    className={`p-6 flex flex-col justify-between gap-5 ${
                      combo.featured ? 'box-yellow' : 'box bg-white'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="text-sm font-black uppercase text-[#0F1F33]">{combo.name}</div>
                      <div>
                        <div className="text-3xl sm:text-4xl font-black text-[#0F1F33]">
                          {combo.monthly}
                          <span className="text-sm font-bold opacity-80">/mês</span>
                        </div>
                        <div className="text-[11px] font-semibold text-[#526277] mt-0.5">
                          {combo.totalContract}
                        </div>
                      </div>
                      <div className="inline-block bg-[#EAF6FD] text-[#0F1F33] px-2.5 py-1 text-[11px] font-black border border-[#0F1F33]">
                        {combo.metaCredit}
                      </div>
                      <ul className="space-y-1.5 pt-1">
                        {combo.includes.map((inc) => (
                          <li key={inc} className="flex items-center gap-2 text-xs font-bold text-[#0F1F33]">
                            <Check className="w-4 h-4 text-[#0F1F33] shrink-0" aria-hidden="true" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={`${WHATSAPP_LINK}?text=${encodeURIComponent(`Olá! Quero contratar o ${combo.name} com 10% de desconto (${combo.monthly}/mês).`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-nb bg-[#0F1F33] text-white px-4 py-3 text-sm text-center min-h-[44px] flex items-center justify-center gap-2"
                    >
                      <span>Quero este Combo</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ==================== CONTATO & CONTRACAPA ==================== */}
        <section id="contato" className="bg-grid-blue py-16 sm:py-20 border-t-2 border-[#0F1F33]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="box-navy p-6 sm:p-8 space-y-4">
                <div className="text-xs font-black uppercase tracking-[0.2em] text-[#F9D43A]">
                  FALE COM A GENTE
                </div>
                <h2 className="text-3xl sm:text-4xl font-black leading-tight">
                  Cada dia sem automação é um dia de vendas atendidas no braço — ou perdidas.
                </h2>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  Uma conversa de 15 minutos basta para definir a LIA, o Movimentador Instagram ou o Combo 24/7 ideal para a sua operação.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={`${WHATSAPP_LINK}?text=${encodeURIComponent('Olá! Quero agendar uma conversa de 15 minutos sobre as soluções 24/7.')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-nb bg-[#F9D43A] text-[#0F1F33] px-6 py-3.5 text-sm inline-flex items-center gap-2 min-h-[48px]"
                  >
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                    <span>Chamar no WhatsApp · (81) 97905-0217</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 grid sm:grid-cols-2 gap-4">
              <a
                href="https://instagram.com/oquartodasideias"
                target="_blank"
                rel="noreferrer"
                className="box-interactive bg-white p-4 flex items-center gap-3"
              >
                <Instagram className="w-5 h-5 text-[#2BA3E6] shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-[11px] font-bold text-[#526277]">Instagram</div>
                  <div className="text-sm font-black text-[#0F1F33]">@oquartodasideias</div>
                </div>
              </a>

              <a
                href="https://beacons.ai/oquartodasideias"
                target="_blank"
                rel="noreferrer"
                className="box-interactive bg-white p-4 flex items-center gap-3"
              >
                <Globe className="w-5 h-5 text-[#2BA3E6] shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-[11px] font-bold text-[#526277]">Links Oficiais</div>
                  <div className="text-sm font-black text-[#0F1F33]">beacons.ai</div>
                </div>
              </a>

              <div className="box bg-white p-4 sm:col-span-2 flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-black text-[#0F1F33]">QR Code WhatsApp</div>
                  <div className="text-xs text-[#526277]">Aponte a câmera e fale direto com a equipe.</div>
                </div>
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=https://wa.me/5581979050217"
                  alt="QR Code para WhatsApp d'O Quarto das Ideias"
                  width="88"
                  height="88"
                  className="border-2 border-[#0F1F33] shrink-0"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0F1F33] text-white border-t-2 border-[#0F1F33] py-6 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-300">
          <div className="flex items-center gap-3">
            <img
              src="/logo-quarto.jpg"
              alt="O Quarto das Ideias"
              className="w-8 h-8 object-cover border border-white"
            />
            <span>
              <strong className="text-white">O Quarto das Ideias</strong> · Soluções em marketing, IA e automação 24/7.
            </span>
          </div>
          <div>@oquartodasideias · (81) 97905-0217</div>
        </div>
      </footer>

      <LuziaChatWidget />
    </div>
  );
}
