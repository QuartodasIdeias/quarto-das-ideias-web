import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../server/index.js';

const SECRET = process.env.N8N_WEBHOOK_SECRET || 'dev_n8n_secret_quartodasideias';

async function startTestServer() {
  const { app, db } = createApp(':memory:');
  const server = await new Promise((resolve) => {
    const s = app.listen(0, () => resolve(s));
  });
  const port = server.address().port;
  return {
    baseUrl: `http://127.0.0.1:${port}`,
    close: () => {
      db.close();
      return new Promise((resolve) => server.close(resolve));
    }
  };
}

test('GET /api/public/bootstrap returns seeded blog stats and posts', async () => {
  const srv = await startTestServer();
  try {
    const res = await fetch(`${srv.baseUrl}/api/public/bootstrap`);
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.ok, true);
    assert.ok(data.stats.totalPosts >= 6);
    assert.ok(data.stats.newsCount >= 2);
    assert.ok(data.stats.promoCount >= 2);
  } finally {
    await srv.close();
  }
});

test('Socialbot webhook requires valid x-n8n-secret and publishes news/promo to blog', async () => {
  const srv = await startTestServer();
  try {
    const unauth = await fetch(`${srv.baseUrl}/api/integrations/n8n/socialbot-post`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Sem segredo', caption: 'Teste bloqueado' })
    });
    assert.equal(unauth.status, 401);

    // Simula payload no formato exato do socialbot.js (evento socialbot_publish)
    const pubRes = await fetch(`${srv.baseUrl}/api/integrations/n8n/socialbot-post`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-n8n-secret': SECRET
      },
      body: JSON.stringify({
        event: 'socialbot_publish',
        post: {
          id: 'ext_999',
          post_type: 'promocao',
          format: 'feed_post',
          media_type: 'image',
          media_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
          caption: '🔥 Promoção LIA Loja com implantação expressa!\n\nAproveite agora.\n\n#LIALoja #Promocao',
          platforms: '["instagram","facebook"]'
        }
      })
    });
    assert.equal(pubRes.status, 201);
    const pubData = await pubRes.json();
    assert.equal(pubData.ok, true);
    assert.equal(pubData.post.category, 'propaganda');
    assert.ok(pubData.post.platforms.includes('site'));

    // Idempotência com mesmo external_post_id
    const dupRes = await fetch(`${srv.baseUrl}/api/integrations/n8n/socialbot-post`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-n8n-secret': SECRET
      },
      body: JSON.stringify({
        event: 'socialbot_publish',
        post: { id: 'ext_999', caption: 'Duplicado' }
      })
    });
    assert.equal(dupRes.status, 200);
    const dupData = await dupRes.json();
    assert.equal(dupData.deduplicated, true);

    // Verifica no endpoint público do blog
    const blogRes = await fetch(`${srv.baseUrl}/api/public/blog/${pubData.post.slug}`);
    assert.equal(blogRes.status, 200);
    const blogData = await blogRes.json();
    assert.equal(blogData.post.id, pubData.post.id);
  } finally {
    await srv.close();
  }
});

test('POST /api/demo/socialbot-simulate creates live blog post', async () => {
  const srv = await startTestServer();
  try {
    const res = await fetch(`${srv.baseUrl}/api/demo/socialbot-simulate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kind: 'noticia' })
    });
    assert.equal(res.status, 201);
    const data = await res.json();
    assert.equal(data.ok, true);
    assert.equal(data.post.category, 'noticia');
  } finally {
    await srv.close();
  }
});

test('Chatbot Luzia responds and persists conversation history', async () => {
  const srv = await startTestServer();
  try {
    const sid = 'test_luzia_session';
    const sendRes = await fetch(`${srv.baseUrl}/api/chat/send`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId: sid, message: 'Quanto custa o Combo 24/7?' })
    });
    assert.equal(sendRes.status, 200);
    const sendData = await sendRes.json();
    assert.equal(sendData.ok, true);
    assert.match(sendData.reply, /3\.700|3\.600|3\.400/);

    const histRes = await fetch(`${srv.baseUrl}/api/chat/history?sessionId=${sid}`);
    assert.equal(histRes.status, 200);
    const histData = await histRes.json();
    assert.equal(histData.messages.length, 2);
  } finally {
    await srv.close();
  }
});
