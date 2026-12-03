import React, { useState, useEffect, useCallback } from 'react';
import {
  Search,
  Radio,
  Newspaper,
  Megaphone,
  Wrench,
  ArrowRight,
  RefreshCw,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import ArticleModal from './ArticleModal.jsx';
import { STRATEGIC_ADS } from '../data/catalog.js';

const CATEGORIES = [
  { id: 'todos', label: 'Todos os Posts', icon: Sparkles },
  { id: 'noticia', label: 'Notícias', icon: Newspaper },
  { id: 'propaganda', label: 'Propagandas & Ofertas', icon: Megaphone },
  { id: 'bastidores', label: 'Bastidores & Fluxos', icon: Wrench }
];

function formatShortDate(ts) {
  return new Date(ts).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
}

export default function BlogSection({ initialBootstrap }) {
  const [posts, setPosts] = useState(initialBootstrap?.latestPosts || []);
  const [category, setCategory] = useState('todos');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [simulating, setSimulating] = useState(false);
  const [syncNotice, setSyncNotice] = useState('');
  const [activeArticle, setActiveArticle] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);

  const fetchPosts = useCallback(async (cat = category, q = query) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ limit: '12' });
      if (cat !== 'todos') params.set('category', cat);
      if (q.trim()) params.set('q', q.trim());
      const res = await fetch(`/api/public/blog?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setPosts(data.posts || []);
      }
    } finally {
      setLoading(false);
    }
  }, [category, query]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchPosts(category, query);
    }, 180);
    return () => clearTimeout(timer);
  }, [category, query, fetchPosts]);

  async function openArticle(slug) {
    const res = await fetch(`/api/public/blog/${encodeURIComponent(slug)}`);
    if (res.ok) {
      const data = await res.json();
      setActiveArticle(data.post);
      setRelatedPosts(data.related || []);
    }
  }

  async function handleSimulateSocialbot(kind) {
    setSimulating(true);
    setSyncNotice('');
    try {
      const res = await fetch('/api/demo/socialbot-simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind })
      });
      if (res.ok) {
        const data = await res.json();
        setSyncNotice(data.message);
        await fetchPosts('todos', '');
        setCategory('todos');
      }
    } finally {
      setSimulating(false);
    }
  }

  // Monta feed misto 3:1 (a cada 3 notícias, 1 propaganda d'O Quarto das Ideias)
  const feedItems = [];
  if (category === 'todos' && !query.trim()) {
    const newsPool = posts.filter((p) => p.category !== 'propaganda');
    const promoPool = posts.filter((p) => p.category === 'propaganda');
    let promoCursor = 0;
    let adCursor = 0;

    newsPool.forEach((post, idx) => {
      feedItems.push({ type: 'post', data: post });
      if ((idx + 1) % 3 === 0) {
        if (promoCursor < promoPool.length) {
          feedItems.push({ type: 'post', data: promoPool[promoCursor] });
          promoCursor += 1;
        } else {
          const ad = STRATEGIC_ADS[adCursor % STRATEGIC_ADS.length];
          feedItems.push({ type: 'ad', data: ad, key: `feed-ad-${idx}` });
          adCursor += 1;
        }
      }
    });

    while (promoCursor < promoPool.length) {
      feedItems.push({ type: 'post', data: promoPool[promoCursor] });
      promoCursor += 1;
    }
  } else {
    posts.forEach((post, index) => {
      feedItems.push({ type: 'post', data: post });
      if ((index + 1) % 3 === 0) {
        const ad = STRATEGIC_ADS[Math.floor(index / 3) % STRATEGIC_ADS.length];
        feedItems.push({ type: 'ad', data: ad, key: `feed-ad-${index}` });
      }
    });
  }

  return (
    <section id="blog" className="py-16 sm:py-20 bg-grid-light border-y-2 border-[#0F1F33]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Section Header + Socialbot Sync Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-[#0F1F33] text-[#F9D43A] px-3 py-1 text-xs font-black uppercase tracking-wider">
              <Radio className="w-3.5 h-3.5" aria-hidden="true" />
              CONECTADO AO SOCIALBOT & N8N
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0F1F33] tracking-tight">
              Blog Ativo: Notícias &amp; Propagandas em Tempo Real
            </h2>
            <p className="text-sm sm:text-base text-[#526277] leading-relaxed">
              Tudo o que sai nos nossos fluxos do Socialbot para Instagram e Facebook é publicado automaticamente aqui no site para gerar autoridade no Google e conversão direta.
            </p>
          </div>

          {/* Live Socialbot Test / Sync Box */}
          <div className="box bg-white p-4 flex flex-col gap-3 max-w-md w-full">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-black text-[#0F1F33]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#27C46B] border border-[#0F1F33]" aria-hidden="true" />
                Webhook Socialbot Ativo
              </span>
              <code className="text-[11px] bg-[#EAF6FD] text-[#0F1F33] px-2 py-0.5 font-bold border border-[#0F1F33]">
                POST /api/integrations/n8n/socialbot-post
              </code>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={simulating}
                onClick={() => handleSimulateSocialbot('noticia')}
                className="btn-nb bg-[#EAF6FD] text-[#0F1F33] px-3 py-2 text-xs inline-flex items-center gap-1.5 min-h-[40px] disabled:opacity-60"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${simulating ? 'animate-spin' : ''}`} aria-hidden="true" />
                Simular Notícia do Socialbot
              </button>
              <button
                type="button"
                disabled={simulating}
                onClick={() => handleSimulateSocialbot('propaganda')}
                className="btn-nb bg-[#F9D43A] text-[#0F1F33] px-3 py-2 text-xs inline-flex items-center gap-1.5 min-h-[40px] disabled:opacity-60"
              >
                <Megaphone className="w-3.5 h-3.5" aria-hidden="true" />
                Simular Propaganda
              </button>
            </div>
            {syncNotice && (
              <div className="text-xs font-bold text-[#0F1F33] bg-[#EAF6FD] border border-[#0F1F33] px-3 py-2 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#27C46B] shrink-0" aria-hidden="true" />
                <span>{syncNotice}</span>
              </div>
            )}
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar posts do blog">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat.id)}
                  className={`btn-nb px-4 py-2.5 text-xs sm:text-sm inline-flex items-center gap-2 min-h-[44px] ${
                    active ? 'bg-[#0F1F33] text-white' : 'bg-white text-[#0F1F33]'
                  }`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <label htmlFor="blog-search" className="sr-only">Buscar no blog</label>
            <Search className="w-4 h-4 text-[#526277] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              id="blog-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar notícias ou soluções..."
              className="w-full border-2 border-[#0F1F33] bg-white pl-10 pr-4 py-2.5 text-sm font-medium text-[#0F1F33] placeholder:text-[#526277] focus:outline-none focus:ring-2 focus:ring-[#2BA3E6] min-h-[44px]"
            />
          </div>
        </div>

        {/* Blog + Embedded Strategic Ads Grid */}
        {loading && posts.length === 0 ? (
          <div className="box p-10 text-center font-bold text-[#526277]">
            Carregando publicações do Socialbot...
          </div>
        ) : feedItems.length === 0 ? (
          <div className="box p-10 text-center space-y-3">
            <p className="font-extrabold text-[#0F1F33]">Nenhum post encontrado para esse filtro.</p>
            <button
              type="button"
              onClick={() => { setCategory('todos'); setQuery(''); }}
              className="btn-nb bg-[#F9D43A] text-[#0F1F33] px-4 py-2 text-sm"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {feedItems.map((item) => {
              if (item.type === 'ad') {
                const ad = item.data;
                const isExternal = ad.href.startsWith('http');
                return (
                  <aside
                    key={item.key}
                    className="box-navy p-6 flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-3">
                      <span className="inline-block bg-[#F9D43A] text-[#0F1F33] px-2.5 py-1 text-[11px] font-black uppercase border border-[#0F1F33]">
                        {ad.badge}
                      </span>
                      <h3 className="text-xl font-black leading-snug text-white">
                        {ad.title}
                      </h3>
                      <p className="text-sm text-slate-200 leading-relaxed">
                        {ad.copy}
                      </p>
                    </div>
                    <a
                      href={ad.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noreferrer' : undefined}
                      className="btn-nb bg-[#F9D43A] text-[#0F1F33] px-4 py-3 text-sm inline-flex items-center justify-center gap-2 min-h-[44px]"
                    >
                      <span>{ad.cta}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </aside>
                );
              }

              const post = item.data;
              const isPromo = post.category === 'propaganda';
              return (
                <article
                  key={post.id}
                  className="box-interactive bg-white flex flex-col overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => openArticle(post.slug)}
                    className="text-left flex-1 flex flex-col focus-visible:outline-2 focus-visible:outline-[#2BA3E6]"
                  >
                    <div className="relative h-48 w-full border-b-2 border-[#0F1F33] bg-[#EAF6FD] overflow-hidden">
                      <img
                        src={post.media_url}
                        alt={post.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <span
                        className={`absolute top-3 left-3 px-2.5 py-1 text-[11px] font-black uppercase border-2 border-[#0F1F33] ${
                          isPromo
                            ? 'bg-[#F9D43A] text-[#0F1F33]'
                            : post.category === 'bastidores'
                              ? 'bg-white text-[#0F1F33]'
                              : 'bg-[#2BA3E6] text-[#0F1F33]'
                        }`}
                      >
                        {isPromo ? 'Propaganda' : post.category === 'bastidores' ? 'Bastidores' : 'Notícia'}
                      </span>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-[11px] font-bold text-[#526277]">
                          <span>{formatShortDate(post.created_at)}</span>
                          <span className="text-[#2BA3E6] font-extrabold">{post.product_tag}</span>
                        </div>
                        <h3 className="text-lg font-black text-[#0F1F33] leading-snug line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-sm text-[#526277] leading-relaxed line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs font-black text-[#0F1F33]">
                        <span>Ler matéria completa</span>
                        <ArrowRight className="w-4 h-4 text-[#2BA3E6]" aria-hidden="true" />
                      </div>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <ArticleModal
        post={activeArticle}
        related={relatedPosts}
        onClose={() => setActiveArticle(null)}
        onSelectPost={(slug) => openArticle(slug)}
      />
    </section>
  );
}
