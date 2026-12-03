import crypto from 'node:crypto';
import { sanitizeText, slugify } from './db.js';

export function timingSafeSecretMatch(provided, expected) {
  const a = Buffer.from(String(provided || ''), 'utf8');
  const b = Buffer.from(String(expected || ''), 'utf8');
  if (a.length === 0 || b.length === 0 || a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

const PROMO_KEYWORDS = [
  'promocao', 'promoção', 'oferta', 'desconto', 'cupom', 'off',
  'combo', 'r$', 'plano', 'contratar', 'propaganda', 'destaque_chef',
  'destaque_produto', 'combo_dia', 'ad', 'anuncio', 'anúncio'
];

const BACKSTAGE_KEYWORDS = ['bastidores', 'making', 'movimentador', 'n8n', 'socialbot', 'operacao'];

export function classifyPostCategory(rawCategory, postType, text = '') {
  const cat = String(rawCategory || '').toLowerCase().trim();
  if (['noticia', 'propaganda', 'ia', 'bastidores'].includes(cat)) {
    return cat;
  }

  const pt = String(postType || '').toLowerCase().trim();
  if (['promocao', 'destaque_chef', 'destaque_produto', 'combo_dia', 'propaganda'].includes(pt)) {
    return 'propaganda';
  }
  if (pt === 'bastidores') return 'bastidores';
  if (pt === 'noticia' || pt === 'news') return 'noticia';

  const haystack = `${cat} ${pt} ${text}`.toLowerCase();
  if (PROMO_KEYWORDS.some((kw) => haystack.includes(kw))) return 'propaganda';
  if (BACKSTAGE_KEYWORDS.some((kw) => haystack.includes(kw))) return 'bastidores';
  return 'noticia';
}

function extractTitleFromCaption(caption, category) {
  const lines = String(caption || '')
    .split(/\r?\n/)
    .map((l) => l.replace(/^[^\p{L}\p{N}]+/u, '').trim())
    .filter((l) => l.length > 8 && !l.startsWith('#') && !l.startsWith('http'));

  if (lines.length > 0) {
    return sanitizeText(lines[0], 110);
  }
  return category === 'propaganda'
    ? 'Oferta Especial · O Quarto das Ideias'
    : 'Atualização · O Quarto das Ideias';
}

function extractHashtags(text) {
  const matches = String(text || '').match(/#[\p{L}\p{N}_]+/gu);
  return matches ? [...new Set(matches)].slice(0, 12).join(' ') : '';
}

function ensureUniqueSlug(db, baseTitle) {
  const base = slugify(baseTitle);
  const existing = db.prepare('SELECT id FROM blog_posts WHERE slug = ?').get(base);
  if (!existing) return base;
  return `${base}-${Date.now().toString(36).slice(-4)}`;
}

/**
 * Normaliza payloads vindos do Socialbot (loja-modelo-web / n8n) ou webhooks diretos
 * e publica imediatamente no blog do site O Quarto das Ideias.
 */
export function ingestSocialbotPost(db, rawPayload = {}, sourceLabel = 'socialbot') {
  const payload = rawPayload?.post && typeof rawPayload.post === 'object'
    ? rawPayload.post
    : rawPayload;

  const caption = sanitizeText(payload.caption || payload.text || payload.message || '', 4000);
  const content = sanitizeText(payload.content || payload.body || caption, 12000);
  if (!content) {
    throw new Error('Payload do Socialbot sem conteúdo (caption ou content obrigatório).');
  }

  const category = classifyPostCategory(payload.category, payload.post_type, `${payload.title || ''} ${content}`);
  const title = sanitizeText(payload.title || extractTitleFromCaption(caption || content, category), 160);
  const excerptSource = payload.excerpt || content.replace(/#[\p{L}\p{N}_]+/gu, '').replace(/\s+/g, ' ').trim();
  const excerpt = sanitizeText(excerptSource.slice(0, 210) + (excerptSource.length > 210 ? '...' : ''), 240);

  const postType = sanitizeText(payload.post_type || (category === 'propaganda' ? 'promocao' : 'noticia'), 60);
  const format = sanitizeText(payload.format || 'feed_post', 40);
  const mediaType = payload.media_type === 'video' ? 'video' : 'image';
  const mediaUrl = sanitizeText(
    payload.media_url || payload.image_url || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
    600
  );

  const productTag = sanitizeText(
    payload.product_tag || payload.product_name || (category === 'propaganda' ? 'Solução O Quarto das Ideias' : 'Radar IA & Marketing'),
    80
  );
  const ctaLabel = sanitizeText(
    payload.cta_label || (category === 'propaganda' ? 'Garantir condição no WhatsApp' : 'Falar com especialista'),
    80
  );
  const ctaUrl = sanitizeText(
    payload.cta_url || `https://wa.me/5581979050217?text=${encodeURIComponent(`Olá! Vi o post "${title}" no site d'O Quarto das Ideias.`)}`,
    500
  );

  const platformsArr = (() => {
    if (Array.isArray(payload.platforms)) return payload.platforms;
    if (typeof payload.platforms === 'string') {
      try {
        const parsed = JSON.parse(payload.platforms);
        if (Array.isArray(parsed)) return parsed;
      } catch {
        return payload.platforms.split(',').map((s) => s.trim()).filter(Boolean);
      }
    }
    return ['instagram', 'facebook', 'site'];
  })();
  if (!platformsArr.includes('site')) platformsArr.push('site');

  const hashtags = sanitizeText(payload.hashtags || extractHashtags(caption || content), 300);
  const externalPostId = sanitizeText(payload.external_post_id || payload.id || '', 120);
  const createdAt = Number(payload.created_at) || Date.now();
  const featured = payload.featured ? 1 : 0;

  // Idempotência por external_post_id quando enviado pelo n8n/Socialbot
  if (externalPostId) {
    const duplicate = db.prepare('SELECT * FROM blog_posts WHERE external_post_id = ?').get(externalPostId);
    if (duplicate) {
      return { post: duplicate, deduplicated: true };
    }
  }

  const slug = ensureUniqueSlug(db, title);
  const info = db.prepare(`
    INSERT INTO blog_posts (
      slug, title, excerpt, content, category, post_type, format, media_type, media_url,
      product_tag, cta_label, cta_url, platforms, hashtags, source, external_post_id,
      featured, published, views, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 0, ?)
  `).run(
    slug, title, excerpt, content, category, postType, format, mediaType, mediaUrl,
    productTag, ctaLabel, ctaUrl, JSON.stringify(platformsArr), hashtags,
    sanitizeText(sourceLabel, 60), externalPostId, featured, createdAt
  );

  const saved = db.prepare('SELECT * FROM blog_posts WHERE id = ?').get(info.lastInsertRowid);

  db.prepare(`
    INSERT INTO socialbot_sync_logs (event_name, source, post_id, status, payload_preview, created_at)
    VALUES (?, ?, ?, 'synced', ?, ?)
  `).run(
    sanitizeText(rawPayload?.event || 'socialbot_publish', 60),
    sanitizeText(sourceLabel, 60),
    saved.id,
    title.slice(0, 140),
    Date.now()
  );

  return { post: saved, deduplicated: false };
}
