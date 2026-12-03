import path from 'node:path';
import express from 'express';
import { createDatabase, sanitizeText } from './db.js';
import { ingestSocialbotPost, timingSafeSecretMatch } from './socialbotBridge.js';
import { generateLuziaReply } from './luzia.js';

const PORT = Number.parseInt(process.env.PORT || '3095', 10);
const N8N_WEBHOOK_SECRET = process.env.N8N_WEBHOOK_SECRET || 'dev_n8n_secret_quartodasideias';
const WHATSAPP_NUMBER = process.env.WHATSAPP_QUARTODASIDEIAS || '5581979050217';
const INSTAGRAM_HANDLE = process.env.INSTAGRAM_HANDLE || 'oquartodasideias';

export function createApp(dbPath) {
  const db = createDatabase(dbPath);
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '2mb' }));

  function requireN8nSecret(req, res, next) {
    const headerSecret = req.headers['x-n8n-secret']
      || req.headers['x-socialbot-secret']
      || (req.headers.authorization?.startsWith('Bearer ') ? req.headers.authorization.slice(7) : '');

    if (!timingSafeSecretMatch(headerSecret, N8N_WEBHOOK_SECRET)) {
      return res.status(401).json({ error: 'Segredo de integração inválido (x-n8n-secret).' });
    }
    return next();
  }

  function formatPostRow(row) {
    if (!row) return null;
    let platforms = ['instagram', 'facebook', 'site'];
    try {
      const parsed = JSON.parse(row.platforms || '[]');
      if (Array.isArray(parsed) && parsed.length > 0) platforms = parsed;
    } catch { /* fallback */ }
    return {
      ...row,
      platforms,
      featured: Boolean(row.featured),
      published: Boolean(row.published)
    };
  }

  // ===== Public API =====
  app.get('/api/public/bootstrap', (_req, res) => {
    const totalPosts = db.prepare('SELECT COUNT(*) AS c FROM blog_posts WHERE published = 1').get().c;
    const newsCount = db.prepare("SELECT COUNT(*) AS c FROM blog_posts WHERE published = 1 AND category = 'noticia'").get().c;
    const promoCount = db.prepare("SELECT COUNT(*) AS c FROM blog_posts WHERE published = 1 AND category = 'propaganda'").get().c;
    const recentSyncs = db.prepare('SELECT id, event_name, source, post_id, status, payload_preview, created_at FROM socialbot_sync_logs ORDER BY created_at DESC LIMIT 5').all();
    const latestPosts = db.prepare('SELECT * FROM blog_posts WHERE published = 1 ORDER BY created_at DESC LIMIT 9').all().map(formatPostRow);

    res.json({
      ok: true,
      brand: {
        name: 'O Quarto das Ideias',
        whatsapp: WHATSAPP_NUMBER,
        instagram: INSTAGRAM_HANDLE
      },
      stats: {
        totalPosts,
        newsCount,
        promoCount,
        lastSyncAt: recentSyncs[0]?.created_at || null
      },
      latestPosts,
      recentSyncs
    });
  });

  app.get('/api/public/blog', (req, res) => {
    const category = sanitizeText(req.query.category || '', 40).toLowerCase();
    const q = sanitizeText(req.query.q || '', 100).toLowerCase();
    const limit = Math.max(1, Math.min(50, Number.parseInt(req.query.limit, 10) || 24));
    const offset = Math.max(0, Number.parseInt(req.query.offset, 10) || 0);

    const conditions = ['published = 1'];
    const params = [];

    if (category && category !== 'todos') {
      conditions.push('category = ?');
      params.push(category);
    }
    if (q) {
      conditions.push('(LOWER(title) LIKE ? OR LOWER(excerpt) LIKE ? OR LOWER(content) LIKE ? OR LOWER(product_tag) LIKE ?)');
      const like = `%${q}%`;
      params.push(like, like, like, like);
    }

    const whereClause = conditions.join(' AND ');
    const posts = db.prepare(`
      SELECT * FROM blog_posts
      WHERE ${whereClause}
      ORDER BY featured DESC, created_at DESC
      LIMIT ? OFFSET ?
    `).all(...params, limit, offset).map(formatPostRow);

    const total = db.prepare(`SELECT COUNT(*) AS c FROM blog_posts WHERE ${whereClause}`).get(...params).c;

    res.json({ posts, total, limit, offset });
  });

  app.get('/api/public/blog/:slug', (req, res) => {
    const slug = sanitizeText(req.params.slug, 120);
    const row = db.prepare('SELECT * FROM blog_posts WHERE slug = ? AND published = 1').get(slug);
    if (!row) {
      return res.status(404).json({ error: 'Artigo não encontrado.' });
    }
    db.prepare('UPDATE blog_posts SET views = views + 1 WHERE id = ?').run(row.id);
    const related = db.prepare(`
      SELECT * FROM blog_posts
      WHERE published = 1 AND id != ?
      ORDER BY (category = ?) DESC, created_at DESC
      LIMIT 3
    `).all(row.id, row.category).map(formatPostRow);

    return res.json({
      post: formatPostRow({ ...row, views: row.views + 1 }),
      related
    });
  });

  // ===== Socialbot & n8n Integration Endpoints =====
  function handleSocialbotWebhook(req, res) {
    try {
      const body = req.body || {};
      if (Array.isArray(body.posts)) {
        const results = body.posts.map((item) => ingestSocialbotPost(db, item, body.source || 'n8n-batch'));
        return res.status(201).json({
          ok: true,
          count: results.length,
          posts: results.map((r) => formatPostRow(r.post))
        });
      }

      const result = ingestSocialbotPost(db, body, body.source || 'socialbot-n8n');
      return res.status(result.deduplicated ? 200 : 201).json({
        ok: true,
        deduplicated: result.deduplicated,
        post: formatPostRow(result.post)
      });
    } catch (err) {
      return res.status(400).json({ error: err.message || 'Falha ao processar post do Socialbot.' });
    }
  }

  app.post('/api/integrations/n8n/socialbot-post', requireN8nSecret, handleSocialbotWebhook);
  app.post('/api/integrations/socialbot/publish', requireN8nSecret, handleSocialbotWebhook);
  app.post('/api/webhooks/socialbot', requireN8nSecret, handleSocialbotWebhook);

  app.post('/api/integrations/n8n/socialbot-batch', requireN8nSecret, (req, res) => {
    const items = Array.isArray(req.body?.posts) ? req.body.posts : (Array.isArray(req.body) ? req.body : []);
    if (items.length === 0) {
      return res.status(400).json({ error: 'Envie um array "posts" não vazio.' });
    }
    const results = items.map((item) => ingestSocialbotPost(db, item, 'n8n-batch'));
    return res.status(201).json({
      ok: true,
      synced: results.length,
      posts: results.map((r) => formatPostRow(r.post))
    });
  });

  app.get('/api/integrations/n8n/socialbot-status', requireN8nSecret, (_req, res) => {
    const totalPosts = db.prepare('SELECT COUNT(*) AS c FROM blog_posts').get().c;
    const recentLogs = db.prepare('SELECT * FROM socialbot_sync_logs ORDER BY created_at DESC LIMIT 20').all();
    res.json({ ok: true, totalPosts, recentLogs });
  });

  // Simulador seguro para testar o fluxo Socialbot -> Site em tempo real
  app.post('/api/demo/socialbot-simulate', (req, res) => {
    const kind = req.body?.kind === 'noticia' ? 'noticia' : 'propaganda';
    const sample = kind === 'noticia'
      ? {
          title: `Radar IA: Empresas que automatizam o WhatsApp crescem 3,2x mais rápido em ${new Date().getFullYear()}`,
          category: 'noticia',
          post_type: 'noticia',
          product_tag: 'Chatbot & IA 24/7',
          media_url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
          caption: 'Novo levantamento mostra que responder em até 30 segundos no WhatsApp e Instagram multiplica a taxa de conversão.\n\nCom o fluxo automatizado d\'O Quarto das Ideias, sua empresa atende, qualifica e envia links de pagamento mesmo de madrugada.\n\n#NoticiasIA #Atendimento24h #Socialbot #OQuartoDasIdeias',
          cta_label: 'Implementar na minha empresa',
          platforms: ['instagram', 'facebook', 'site']
        }
      : {
          title: 'Oferta Relâmpago: LIA + Movimentador Instagram com 10% OFF no Combo 24/7',
          category: 'propaganda',
          post_type: 'promocao',
          product_tag: 'Combo 24/7 · 10% OFF',
          media_url: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1000&q=80',
          caption: 'Quer sua marca prospectando +300 perfis por dia no Instagram enquanto a LIA fecha pedidos no automático?\n\nAtive o Combo 24/7 com 10% de desconto direto e implantação assistida pela nossa equipe.\n\n#Combo24h #LIA #MovimentadorInstagram #Promocao',
          cta_label: 'Garantir 10% OFF agora',
          platforms: ['instagram', 'facebook', 'site']
        };

    const result = ingestSocialbotPost(db, sample, 'socialbot-live-demo');
    res.status(201).json({
      ok: true,
      post: formatPostRow(result.post),
      message: `Post de ${kind} sincronizado do Socialbot para o Blog!`
    });
  });

  // ===== Chatbot Luzia =====
  app.get('/api/chat/history', (req, res) => {
    const sessionId = sanitizeText(req.query.sessionId || '', 80);
    if (!sessionId) {
      return res.json({ messages: [] });
    }
    const rows = db.prepare(`
      SELECT id, role, content, engine, created_at
      FROM chat_messages
      WHERE session_id = ?
      ORDER BY id ASC
      LIMIT 40
    `).all(sessionId);
    return res.json({ messages: rows });
  });

  app.post('/api/chat/send', async (req, res) => {
    const sessionId = sanitizeText(req.body?.sessionId || 'anon', 80) || 'anon';
    const message = sanitizeText(req.body?.message || '', 1500);
    if (!message) {
      return res.status(400).json({ error: 'Digite uma mensagem para a Luzia.' });
    }

    const history = db.prepare(`
      SELECT role, content
      FROM chat_messages
      WHERE session_id = ?
      ORDER BY id DESC
      LIMIT 8
    `).all(sessionId).reverse();

    const now = Date.now();
    db.prepare(`
      INSERT INTO chat_messages (session_id, role, content, engine, created_at)
      VALUES (?, 'user', ?, 'visitor', ?)
    `).run(sessionId, message, now);

    const { reply, engine } = await generateLuziaReply({ message, sessionId, history });

    const info = db.prepare(`
      INSERT INTO chat_messages (session_id, role, content, engine, created_at)
      VALUES (?, 'assistant', ?, ?, ?)
    `).run(sessionId, reply, engine, Date.now());

    return res.json({
      ok: true,
      reply,
      engine,
      messageId: info.lastInsertRowid
    });
  });

  // ===== Static Frontend (dist) =====
  const distDir = path.resolve(process.cwd(), 'dist');
  app.use(express.static(distDir));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next();
    res.sendFile(path.join(distDir, 'index.html'), (err) => {
      if (err) res.status(404).send('Build do frontend não encontrado. Execute npm run build.');
    });
  });

  return { app, db };
}

// Start server when executed directly
const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
if (isDirectRun) {
  const { app } = createApp();
  app.listen(PORT, () => {
    console.log(`[quarto-das-ideias] Servidor rodando na porta ${PORT}`);
  });
}
