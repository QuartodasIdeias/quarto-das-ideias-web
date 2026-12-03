import React, { useEffect } from 'react';
import { X, Calendar, Eye, Tag, MessageSquare, Share2, Radio } from 'lucide-react';
import PromoBanner from './PromoBanner.jsx';
import { STRATEGIC_ADS, WHATSAPP_LINK } from '../data/catalog.js';

function formatDate(ts) {
  return new Date(ts).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

export default function ArticleModal({ post, related = [], onClose, onSelectPost }) {
  useEffect(() => {
    if (!post) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [post, onClose]);

  if (!post) return null;

  const isPromo = post.category === 'propaganda';
  const paragraphs = String(post.content || '').split(/\n{2,}/).filter(Boolean);
  const adIndex = post.id % STRATEGIC_ADS.length;
  const inlineAd = STRATEGIC_ADS[adIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      className="fixed inset-0 z-50 bg-[#0F1F33]/80 backdrop-blur-[2px] flex items-start justify-center overflow-y-auto p-3 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <article className="box bg-white w-full max-w-3xl my-4 overflow-hidden">
        {/* Modal Header */}
        <div className="bg-[#0F1F33] text-white px-5 py-4 flex items-center justify-between gap-4 border-b-2 border-[#0F1F33]">
          <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
            <span className={`px-2.5 py-1 border border-[#0F1F33] uppercase ${isPromo ? 'bg-[#F9D43A] text-[#0F1F33]' : 'bg-[#2BA3E6] text-[#0F1F33]'}`}>
              {isPromo ? 'Propaganda & Oferta' : post.category === 'bastidores' ? 'Bastidores' : 'Notícia'}
            </span>
            <span className="inline-flex items-center gap-1 text-[#38B6FF]">
              <Radio className="w-3.5 h-3.5" aria-hidden="true" />
              Via {post.source || 'Socialbot'}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar artigo"
            className="bg-white text-[#0F1F33] border-2 border-[#0F1F33] p-1.5 min-w-[40px] min-h-[40px] inline-flex items-center justify-center hover:bg-[#F9D43A]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Cover Media */}
        {post.media_url && (
          <div className="border-b-2 border-[#0F1F33] bg-[#EAF6FD] max-h-80 overflow-hidden">
            {post.media_type === 'video' ? (
              <video src={post.media_url} controls className="w-full h-72 object-cover" />
            ) : (
              <img src={post.media_url} alt={post.title} className="w-full h-72 object-cover" />
            )}
          </div>
        )}

        {/* Body */}
        <div className="p-5 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-[#526277]">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#2BA3E6]" aria-hidden="true" />
              {formatDate(post.created_at)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5 text-[#2BA3E6]" aria-hidden="true" />
              {post.views || 1} leituras
            </span>
            {post.product_tag && (
              <span className="inline-flex items-center gap-1.5 bg-[#EAF6FD] text-[#0F1F33] px-2.5 py-0.5 border border-[#0F1F33]">
                <Tag className="w-3 h-3" aria-hidden="true" />
                {post.product_tag}
              </span>
            )}
          </div>

          <h2 id="article-modal-title" className="text-2xl sm:text-3xl font-black text-[#0F1F33] leading-tight">
            {post.title}
          </h2>

          <div className="space-y-4 text-[#162436] text-base leading-relaxed">
            {paragraphs.map((p, idx) => (
              <p key={idx} className="whitespace-pre-line">
                {p}
              </p>
            ))}
          </div>

          {post.hashtags && (
            <div className="text-xs font-bold text-[#2BA3E6] pt-2">
              {post.hashtags}
            </div>
          )}

          {/* Embedded Strategic Ad inside Article */}
          <div className="pt-2">
            <PromoBanner
              badge={inlineAd.badge}
              title={inlineAd.title}
              copy={inlineAd.copy}
              cta={inlineAd.cta}
              href={inlineAd.href}
              theme={inlineAd.theme}
            />
          </div>

          {/* Direct Action Footer */}
          <div className="border-t-2 border-[#0F1F33] pt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#526277]">
              <Share2 className="w-4 h-4 text-[#0F1F33]" aria-hidden="true" />
              <span>Publicado em: {(post.platforms || ['site']).join(' · ').toUpperCase()}</span>
            </div>
            <a
              href={post.cta_url?.startsWith('#') ? post.cta_url : (post.cta_url || WHATSAPP_LINK)}
              target={post.cta_url?.startsWith('#') ? undefined : '_blank'}
              rel={post.cta_url?.startsWith('#') ? undefined : 'noreferrer'}
              onClick={() => {
                if (post.cta_url?.startsWith('#')) onClose();
              }}
              className="btn-nb bg-[#27C46B] text-[#0F1F33] px-5 py-3 text-sm inline-flex items-center gap-2 min-h-[44px]"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              {post.cta_label || 'Falar no WhatsApp'}
            </a>
          </div>

          {/* Related Posts */}
          {related.length > 0 && (
            <div className="border-t-2 border-[#0F1F33] pt-5">
              <div className="text-xs font-black uppercase tracking-wider text-[#526277] mb-3">
                Continue lendo no Blog
              </div>
              <div className="grid sm:grid-cols-3 gap-3">
                {related.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => onSelectPost(rel.slug)}
                    className="box-interactive text-left p-3 bg-[#F3F5F8] flex flex-col justify-between gap-2"
                  >
                    <span className="text-[10px] font-black uppercase text-[#2BA3E6]">
                      {rel.category}
                    </span>
                    <span className="text-xs font-extrabold text-[#0F1F33] line-clamp-2">
                      {rel.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
