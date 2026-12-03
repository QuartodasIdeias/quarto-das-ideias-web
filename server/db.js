import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const DEFAULT_DB_PATH = path.resolve(process.cwd(), 'data', 'quarto_site.db');

export function sanitizeText(value, maxLen = 500) {
  return String(value ?? '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen);
}

export function slugify(text) {
  return String(text || 'post')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72) || 'post';
}

export function createDatabase(dbPath = DEFAULT_DB_PATH) {
  if (dbPath !== ':memory:') {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  }
  const db = new DatabaseSync(dbPath);
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec('PRAGMA foreign_keys = ON;');

  db.exec(`
    CREATE TABLE IF NOT EXISTS blog_posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      excerpt TEXT NOT NULL DEFAULT '',
      content TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'noticia',
      post_type TEXT NOT NULL DEFAULT 'noticia',
      format TEXT NOT NULL DEFAULT 'feed_post',
      media_type TEXT NOT NULL DEFAULT 'image',
      media_url TEXT NOT NULL DEFAULT '',
      product_tag TEXT NOT NULL DEFAULT '',
      cta_label TEXT NOT NULL DEFAULT 'Falar no WhatsApp',
      cta_url TEXT NOT NULL DEFAULT 'https://wa.me/5581979050217',
      platforms TEXT NOT NULL DEFAULT '["instagram","facebook","site"]',
      hashtags TEXT NOT NULL DEFAULT '',
      source TEXT NOT NULL DEFAULT 'socialbot',
      external_post_id TEXT NOT NULL DEFAULT '',
      featured INTEGER NOT NULL DEFAULT 0,
      published INTEGER NOT NULL DEFAULT 1,
      views INTEGER NOT NULL DEFAULT 0,
      created_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS socialbot_sync_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      event_name TEXT NOT NULL,
      source TEXT NOT NULL DEFAULT 'n8n',
      post_id INTEGER DEFAULT NULL,
      status TEXT NOT NULL DEFAULT 'synced',
      payload_preview TEXT NOT NULL DEFAULT '',
      created_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS chat_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      session_id TEXT NOT NULL,
      role TEXT NOT NULL,
      content TEXT NOT NULL,
      engine TEXT NOT NULL DEFAULT 'luzia-local',
      created_at INTEGER NOT NULL
    );
  `);

  seedInitialData(db);
  return db;
}

function seedInitialData(db) {
  const existingCount = db.prepare('SELECT COUNT(*) AS c FROM blog_posts').get().c;
  if (existingCount > 0) return;

  const now = Date.now();
  const hour = 3600_000;

  const seedPosts = [
    {
      slug: 'lia-atendimento-e-vendas-24-7-sem-pausa',
      title: 'Como a LIA transforma atendimento manual em vendas automáticas 24/7',
      excerpt: 'Enquanto empresas manuais perdem clientes às 23h de sábado, a Loja Inteligente Automática qualifica, agenda e fecha pedidos sem parar.',
      content: `Toda operação que depende de resposta manual no WhatsApp perde vendas fora do horário comercial — justamente quando o cliente tem tempo para pesquisar e comprar.\n\nA LIA (Loja Inteligente Automática) resolve isso com quatro versões prontas para rodar:\n\n1. **LIA Loja**: catálogo inteligente, assistente de IA no atendimento, pagamento e recuperação de carrinho automática.\n2. **LIA Barbearia**: autoagendamento em 3 cliques por profissional, lembretes anti-no-show e venda de produtos.\n3. **LIA Restaurante**: cardápio próprio com IA, upsell automático de acompanhamentos e zero comissão de aplicativo.\n4. **LIA Blog**: portal de conteúdo automático com SEO contínuo para atrair clientes no Google.\n\nTudo conectado ao seu WhatsApp e com implantação rápida pela equipe d'O Quarto das Ideias.`,
      category: 'propaganda',
      post_type: 'destaque_produto',
      format: 'feed_post',
      media_type: 'image',
      media_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
      product_tag: 'LIA · Plataforma 24/7',
      cta_label: 'Conhecer planos da LIA',
      cta_url: '#planos',
      platforms: JSON.stringify(['instagram', 'facebook', 'site']),
      hashtags: '#LIA #Automacao24h #VendasAutomaticas #OQuartoDasIdeias',
      source: 'socialbot',
      external_post_id: 'sb_seed_01',
      featured: 1,
      created_at: now - 2 * hour
    },
    {
      slug: 'movimentador-instagram-300-interacoes-diarias-sem-bloqueio',
      title: 'Movimentador Instagram: +300 interações/dia em aparelhos reais sem risco para sua conta',
      excerpt: 'Esqueça extensões de navegador que derrubam perfis. Nosso sistema em dispositivos físicos opera com IP 4G móvel e toques humanizados.',
      content: `Automações baseadas em navegador injetam scripts no DOM e são facilmente detectadas pelas plataformas. O resultado? Bloqueios e perda de alcance.\n\nNo **Movimentador Instagram d'O Quarto das Ideias**, seu perfil opera diretamente no aplicativo oficial instalado em smartphones reais dedicados, com:\n\n• Mais de 300 interações estratégicas por dia (curtidas, visualizações de stories e conexões segmentadas).\n• Rede 4G móvel de operadora e toques com variação humana.\n• Monitoramento contínuo para manter a saúde e o crescimento orgânico do seu perfil.\n\nPlanos a partir de **R$ 600/mês** no contrato anual.`,
      category: 'propaganda',
      post_type: 'promocao',
      format: 'carousel',
      media_type: 'image',
      media_url: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1000&q=80',
      product_tag: 'Movimentador Instagram',
      cta_label: 'Ativar Movimentador Instagram',
      cta_url: 'https://wa.me/5581979050217?text=Ol%C3%A1!%20Quero%20saber%20mais%20sobre%20o%20Movimentador%20Instagram.',
      platforms: JSON.stringify(['instagram', 'facebook', 'site']),
      hashtags: '#MovimentadorInstagram #InstagramMarketing #Networking24h #CrescimentoOrganico',
      source: 'socialbot',
      external_post_id: 'sb_seed_02',
      featured: 1,
      created_at: now - 6 * hour
    },
    {
      slug: 'tendencia-2026-atendimento-hibrido-ia-e-humano',
      title: 'Notícia: Por que o atendimento híbrido (IA + transição humana) domina a conversão em 2026',
      excerpt: 'Empresas locais que respondem em menos de 30 segundos convertem até 4x mais leads vindos de tráfego pago e redes sociais.',
      content: `O comportamento do consumidor mudou: ninguém espera até segunda-feira às 9h para receber um orçamento ou confirmar um horário.\n\nDados de operações comerciais mostram que responder em até 30 segundos multiplica a taxa de fechamento. Porém, robôs engessados com menus numéricos ("Digite 1 para...") afastam clientes exigentes.\n\nA solução que implementamos n'O Quarto das Ideias combina **IA treinada no contexto do seu negócio** com **transição humana em 1 clique** quando a negociação exige atenção especial. O bot qualifica, tira dúvidas e envia o link; sua equipe só entra para fechar negócios de alto valor.`,
      category: 'noticia',
      post_type: 'noticia',
      format: 'feed_post',
      media_type: 'image',
      media_url: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&w=1000&q=80',
      product_tag: 'Chatbot Multiplataforma',
      cta_label: 'Quero Chatbot 24/7',
      cta_url: 'https://wa.me/5581979050217?text=Ol%C3%A1!%20Vi%20a%20mat%C3%A9ria%20sobre%20atendimento%20h%C3%ADbrido%20e%20quero%20saber%20mais.',
      platforms: JSON.stringify(['instagram', 'facebook', 'site']),
      hashtags: '#AtendimentoIA #Conversao #MarketingDigital #Noticias',
      source: 'socialbot',
      external_post_id: 'sb_seed_03',
      featured: 0,
      created_at: now - 14 * hour
    },
    {
      slug: 'combo-24-7-10-por-cento-desconto-estrutura-completa',
      title: 'Combo 24/7 com 10% OFF: LIA + Cell Farm + Tráfego Pago rodando juntos',
      excerpt: 'Una captação diária, presença orgânica constante e atendimento automático que fecha pedidos sem depender de horário comercial.',
      content: `Ter um bom produto não basta se ninguém vê — e gerar tráfego sem atendimento imediato desperdiça verba de anúncio.\n\nPor isso criamos os **Combos 24/7 d'O Quarto das Ideias** com **10% de desconto** direto:\n\n• **LIA** (Loja, Barbearia, Restaurante ou Blog) atendendo e vendendo 24h.\n• **Movimentador Instagram** gerando +300 interações reais por dia.\n• **Tráfego Pago** em Meta Ads e Google Ads trazendo público comprador todos os dias.\n\nDisponível nos planos Trimestral, Semestral e Anual com pagamento facilitado em todos os cartões.`,
      category: 'propaganda',
      post_type: 'promocao',
      format: 'feed_post',
      media_type: 'image',
      media_url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80',
      product_tag: 'Combos 24/7 · 10% OFF',
      cta_label: 'Garantir 10% OFF no Combo',
      cta_url: '#combos',
      platforms: JSON.stringify(['instagram', 'facebook', 'site']),
      hashtags: '#Combo24h #TrafegoPago #LIA #MovimentadorInstagram #Marketing',
      source: 'socialbot',
      external_post_id: 'sb_seed_04',
      featured: 1,
      created_at: now - 24 * hour
    },
    {
      slug: 'socialbot-integrado-postando-no-instagram-e-no-site',
      title: 'Bastidores: Como nosso Socialbot publica automaticamente nas redes e no blog ao mesmo tempo',
      excerpt: 'Cada notícia ou oferta disparada nos nossos fluxos de automação chega instantaneamente ao site para gerar SEO e conversão.',
      content: `Praticamos exatamente o que entregamos aos nossos clientes.\n\nEste portal está conectado diretamente ao nosso **Socialbot + n8n**: sempre que uma nova notícia do mercado ou campanha promocional é aprovada e disparada para o Instagram e Facebook, o mesmo fluxo envia um webhook autenticado para o site.\n\nEm segundos, o conteúdo vira um artigo indexável no Google, com card de produto relacionado e botão direto para o WhatsApp — transformando alcance social em ativo permanente de busca.`,
      category: 'bastidores',
      post_type: 'bastidores',
      format: 'feed_post',
      media_type: 'image',
      media_url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80',
      product_tag: 'Automação de Processos',
      cta_label: 'Automatizar minha empresa',
      cta_url: 'https://wa.me/5581979050217?text=Ol%C3%A1!%20Quero%20uma%20automa%C3%A7%C3%A3o%20como%20a%20do%20Socialbot%20no%20meu%20neg%C3%B3cio.',
      platforms: JSON.stringify(['instagram', 'site']),
      hashtags: '#Socialbot #n8n #AutomacaoDeProcessos #SEO',
      source: 'socialbot',
      external_post_id: 'sb_seed_05',
      featured: 0,
      created_at: now - 36 * hour
    },
    {
      slug: 'google-penaliza-sites-lentos-importancia-lia-blog',
      title: 'Notícia: Velocidade e conteúdo frequente seguem como pilares para aparecer no Google sem pagar clique',
      excerpt: 'Pequenas e médias empresas que mantêm publicação semanal estruturada reduzem em até 40% o custo de aquisição de clientes.',
      content: `Depender 100% de anúncios pagos deixa qualquer operação vulnerável às oscilações de leilão do Meta Ads e do Google Ads.\n\nManter um portal leve, rápido e alimentado com artigos que respondem às dúvidas reais do seu comprador cria uma fonte contínua de visitas orgânicas.\n\nCom a **LIA Blog**, nós estruturamos palavras-chave, curadoria inteligente e chamadas de conversão dentro de cada texto para que o leitor vire contato no WhatsApp.`,
      category: 'noticia',
      post_type: 'noticia',
      format: 'feed_post',
      media_type: 'image',
      media_url: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=1000&q=80',
      product_tag: 'LIA Blog',
      cta_label: 'Ver LIA Blog',
      cta_url: '#lia',
      platforms: JSON.stringify(['instagram', 'facebook', 'site']),
      hashtags: '#SEO #Google #MarketingDeConteudo #LIABlog',
      source: 'socialbot',
      external_post_id: 'sb_seed_06',
      featured: 0,
      created_at: now - 48 * hour
    },
    {
      slug: 'delivery-proprio-vs-marketplaces-economia-real',
      title: 'Notícia: Restaurantes com cardápio próprio economizam até 27% por pedido em comparação a apps',
      excerpt: 'Migrar clientes recorrentes para um canal próprio com IA preserva a margem de lucro e constrói base própria de contatos.',
      content: `Aplicativos de delivery são ótimos para descoberta inicial, mas cobrar até 27% de comissão em clientes que já conhecem o restaurante corrói o lucro líquido.\n\nCom a **LIA Restaurante**, o cliente pede pelo seu próprio link, recebe sugestões automáticas de acompanhamentos e bebidas, e o restaurante mantém 100% dos dados para campanhas de recompra.`,
      category: 'noticia',
      post_type: 'noticia',
      format: 'feed_post',
      media_type: 'image',
      media_url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80',
      product_tag: 'LIA Restaurante',
      cta_label: 'Conhecer LIA Restaurante',
      cta_url: '#lia',
      platforms: JSON.stringify(['instagram', 'facebook', 'site']),
      hashtags: '#DeliveryProprio #LIARestaurante #Gastronomia #Lucro',
      source: 'socialbot',
      external_post_id: 'sb_seed_07',
      featured: 0,
      created_at: now - 60 * hour
    },
    {
      slug: 'agendamento-online-reduz-faltas-em-barbearias',
      title: 'Notícia: Lembretes automáticos no WhatsApp reduzem em 68% as faltas em barbearias e clínicas',
      excerpt: 'Confirmar horários automaticamente e liberar vagas em 1 clique mantém a cadeira ocupada durante toda a semana.',
      content: `Horários vazios por esquecimento do cliente custam caro no fim do mês. Quando o cliente agenda em 3 cliques e recebe lembrete automático antes do atendimento, o índice de comparecimento dispara.\n\nA **LIA Barbearia** resolve todo o fluxo sem que o profissional precise parar o corte para responder mensagens.`,
      category: 'noticia',
      post_type: 'noticia',
      format: 'feed_post',
      media_type: 'image',
      media_url: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1000&q=80',
      product_tag: 'LIA Barbearia',
      cta_label: 'Ver LIA Barbearia',
      cta_url: '#lia',
      platforms: JSON.stringify(['instagram', 'facebook', 'site']),
      hashtags: '#Barbearia #Autoagendamento #LIABarbearia #Gestao',
      source: 'socialbot',
      external_post_id: 'sb_seed_08',
      featured: 0,
      created_at: now - 72 * hour
    }
  ];

  const ins = db.prepare(`
    INSERT INTO blog_posts (
      slug, title, excerpt, content, category, post_type, format, media_type, media_url,
      product_tag, cta_label, cta_url, platforms, hashtags, source, external_post_id,
      featured, published, views, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)
  `);

  const logIns = db.prepare(`
    INSERT INTO socialbot_sync_logs (event_name, source, post_id, status, payload_preview, created_at)
    VALUES (?, ?, ?, 'synced', ?, ?)
  `);

  seedPosts.forEach((p, idx) => {
    const info = ins.run(
      p.slug, p.title, p.excerpt, p.content, p.category, p.post_type, p.format,
      p.media_type, p.media_url, p.product_tag, p.cta_label, p.cta_url,
      p.platforms, p.hashtags, p.source, p.external_post_id, p.featured, 42 + idx * 17, p.created_at
    );
    logIns.run('socialbot_publish', 'socialbot-seed', info.lastInsertRowid, p.title.slice(0, 120), p.created_at);
  });
}
