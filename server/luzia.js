import { sanitizeText } from './db.js';

const WHATSAPP_URL = 'https://wa.me/5581979050217';

const LUZIA_KNOWLEDGE_REPLY = (message) => {
  const q = String(message || '').toLowerCase();

  if (q.includes('combo') || q.includes('3700') || q.includes('3600') || q.includes('3400') || q.includes('desconto')) {
    return (
      'Nossos **Combos 24/7** juntam **LIA (qualquer versão) + Movimentador Instagram + Gestão de Tráfego Pago** com **R$ 500/mês revertidos em anúncios no Meta**:\n\n' +
      '• **Trimestral**: R$ 3.700/mês\n' +
      '• **Semestral**: R$ 3.600/mês (mais escolhido)\n' +
      '• **Anual**: R$ 3.400/mês\n\n' +
      'Aceitamos todos os cartões de crédito. Quer que eu te conecte no WhatsApp para montar o seu?'
    );
  }

  if (q.includes('movimentador') || q.includes('instagram') || q.includes('seguidor') || q.includes('interaç')) {
    return (
      'O **Movimentador Instagram** faz mais de **300 interações estratégicas por dia** direto de smartphones físicos com rede 4G móvel e toques humanizados — sem extensões de navegador e sem risco de bloqueio.\n\n' +
      'Valores mensais:\n' +
      '• **Trimestral**: R$ 700/mês\n' +
      '• **Semestral**: R$ 650/mês\n' +
      '• **Anual**: R$ 600/mês'
    );
  }

  if (q.includes('lia') || q.includes('loja') || q.includes('barbearia') || q.includes('restaurante') || q.includes('blog')) {
    return (
      'A **LIA (Loja Inteligente Automática)** coloca sua estrutura para atender e vender 24/7 em 4 versões:\n\n' +
      '• **LIA Loja**: catálogo, IA no atendimento e recuperação de carrinho.\n' +
      '• **LIA Barbearia**: autoagendamento em 3 cliques e lembretes anti-no-show.\n' +
      '• **LIA Restaurante**: cardápio próprio com upsell de IA e zero comissão de app.\n' +
      '• **LIA Blog**: portal automático de SEO sincronizado com suas redes.\n\n' +
      'Planos mensais (qualquer versão): **R$ 1.800/mês** (Trimestral), **R$ 1.700/mês** (Semestral) ou **R$ 1.600/mês** (Anual).'
    );
  }

  if (q.includes('preço') || q.includes('preco') || q.includes('valor') || q.includes('plano') || q.includes('quanto')) {
    return (
      'Resumo rápido dos nossos planos mensais:\n\n' +
      '• **LIA (Loja/Barbearia/Restaurante/Blog)**: a partir de R$ 1.600/mês\n' +
      '• **Movimentador Instagram**: a partir de R$ 600/mês\n' +
      '• **Assessoria de Conteúdo**: R$ 1.300 (Essencial), R$ 1.800 (Profissional) ou R$ 3.200/mês (Escala)\n' +
      '• **Combo 24/7 completo (com R$ 500/mês em tráfego Meta)**: R$ 3.700 (Trimestral), R$ 3.600 (Semestral) ou R$ 3.400/mês (Anual).\n\n' +
      'Qual solução faz mais sentido para o seu negócio hoje?'
    );
  }

  if (q.includes('socialbot') || q.includes('n8n') || q.includes('automa') || q.includes('chatbot') || q.includes('whatsapp')) {
    return (
      'Nós automatizamos atendimento e processos de ponta a ponta com **n8n, IA e Chatbots Multiplataforma** (como eu, a Luzia!).\n\n' +
      'Inclusive este site é conectado ao nosso **Socialbot**: cada notícia ou oferta publicada nas redes aparece aqui no blog automaticamente. Quer falar com nossa equipe no WhatsApp **(81) 97905-0217**?'
    );
  }

  if (q.includes('humano') || q.includes('atendente') || q.includes('falar') || q.includes('contato') || q.includes('oi') || q.includes('olá') || q.includes('ola')) {
    return (
      'Olá! Eu sou a **Luzia**, assistente virtual d\'**O Quarto das Ideias**.\n\n' +
      'Posso te explicar sobre a **LIA 24/7**, **Movimentador Instagram**, **Tráfego Pago**, **Automação/Socialbot** ou passar os valores dos **Combos 24/7**. Se preferir falar direto com nossa equipe, é só clicar em "Falar no WhatsApp" aqui embaixo!'
    );
  }

  return (
    'Entendi! Aqui n\'**O Quarto das Ideias** nós estruturamos vendas e atendimento **24/7** com **LIA**, **Movimentador Instagram**, **Tráfego Pago** e **Automações sob medida**.\n\n' +
    `Me conta qual é o seu segmento (loja, barbearia, restaurante ou serviços) que eu te indico a melhor opção — ou chame direto no WhatsApp: ${WHATSAPP_URL}`
  );
};

export async function generateLuziaReply({ message, sessionId, history = [] }) {
  const cleanMessage = sanitizeText(message, 1500);
  const webhookUrl = process.env.LUZIA_CHAT_WEBHOOK_URL || process.env.N8N_CHAT_WEBHOOK_URL || '';
  const n8nSecret = process.env.N8N_WEBHOOK_SECRET || 'dev_n8n_secret_quartodasideias';

  // 1. Se houver webhook n8n/Luzia configurado, consulta primeiro
  if (webhookUrl) {
    try {
      const resp = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-n8n-secret': n8nSecret
        },
        body: JSON.stringify({
          event: 'luzia_site_chat',
          bot: 'luzia',
          channel: 'site',
          sessionId,
          message: cleanMessage,
          history: history.slice(-8)
        }),
        signal: AbortSignal.timeout(12000)
      });
      if (resp.ok) {
        const data = await resp.json();
        const replyText = sanitizeText(data.reply || data.output || data.message || data.text || '', 2500);
        if (replyText) {
          return { reply: replyText, engine: 'luzia-n8n' };
        }
      }
    } catch {
      // Fallback automático para não deixar o visitante sem resposta
    }
  }

  // 2. Se houver Groq API configurada opcionalmente
  const groqKey = process.env.GROQ_API_KEY || '';
  if (groqKey) {
    try {
      const groqResp = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${groqKey}`
        },
        body: JSON.stringify({
          model: process.env.GROQ_MODEL || 'llama-3.3-70b-versatile',
          temperature: 0.4,
          max_tokens: 450,
          messages: [
            {
              role: 'system',
              content:
                'Você é a Luzia, atendente virtual oficial d\'O Quarto das Ideias. Responda em português do Brasil, de forma objetiva, simpática e focada em tirar dúvidas sobre: LIA (Loja, Barbearia, Restaurante, Blog: R$ 1.800/1.700/1.600 por mês), Movimentador Instagram (R$ 700/650/600 por mês), Assessoria de Conteúdo (R$ 1.300/1.800/3.200), Chatbot Multiplataforma, Tráfego Pago, Automação n8n e Combos 24/7 (R$ 3.700 trimestral, R$ 3.600 semestral, R$ 3.400 anual com R$ 500/mês revertidos em tráfego Meta). WhatsApp oficial: (81) 97905-0217.'
            },
            ...history.slice(-6).map((h) => ({
              role: h.role === 'assistant' ? 'assistant' : 'user',
              content: sanitizeText(h.content, 600)
            })),
            { role: 'user', content: cleanMessage }
          ]
        }),
        signal: AbortSignal.timeout(12000)
      });
      if (groqResp.ok) {
        const gData = await groqResp.json();
        const gText = sanitizeText(gData?.choices?.[0]?.message?.content || '', 2500);
        if (gText) {
          return { reply: gText, engine: 'luzia-groq' };
        }
      }
    } catch {
      // Fallback local
    }
  }

  return {
    reply: LUZIA_KNOWLEDGE_REPLY(cleanMessage),
    engine: 'luzia-local'
  };
}
