export const WHATSAPP_LINK = 'https://wa.me/5581979050217';

export const LIA_VERSIONS = [
  {
    id: 'loja',
    badge: 'E-COMMERCE & VAREJO',
    name: 'LIA Loja',
    headline: 'Sua loja vendendo no automático, a qualquer hora.',
    description: 'Catálogo organizado com sua marca, assistente de IA no atendimento, checkout rápido e recuperação automática de carrinhos.',
    steps: [
      { tag: 'PASSO 1', title: 'Catálogo organizado com a sua marca', desc: 'Produtos, variações, fotos, vídeos e cupons em uma vitrine rápida.' },
      { tag: 'PASSO 2', title: 'Assistente de IA no atendimento', desc: 'Tira dúvidas, recomenda itens e conduz o cliente até o fechamento.' },
      { tag: 'PASSO 3', title: 'Pagamento e recuperação automática', desc: 'Checkout integrado com follow-up automático para quem não concluiu.' },
      { tag: 'PASSO 4', title: 'Painel de gestão e relatórios', desc: 'Pedidos, estoque, Socialbot e histórico de conversas em um só lugar.' }
    ]
  },
  {
    id: 'barbearia',
    badge: 'SERVIÇOS & AGENDA',
    name: 'LIA Barbearia',
    headline: 'Agenda cheia 24/7, sem parar o corte para responder.',
    description: 'Autoagendamento em 3 cliques por profissional, lembretes automáticos contra faltas e venda de produtos recorrentes.',
    steps: [
      { tag: 'PASSO 1', title: 'Cadastro de equipe e serviços', desc: 'Barbeiros, horários, duração de cada corte e combos configurados.' },
      { tag: 'PASSO 2', title: 'Autoagendamento em 3 cliques', desc: 'O cliente escolhe o serviço, o profissional e o horário sem esperar.' },
      { tag: 'PASSO 3', title: 'Lembretes e confirmação', desc: 'Mensagens automáticas reduzem no-show e preenchem horários vagos.' },
      { tag: 'PASSO 4', title: 'Recorrência e venda de produtos', desc: 'Planos mensais de assinatura e ofertas de pomadas e cuidados.' }
    ]
  },
  {
    id: 'restaurante',
    badge: 'GASTRONOMIA & DELIVERY',
    name: 'LIA Restaurante',
    headline: 'Cardápio próprio com IA, sem comissão de aplicativo.',
    description: 'Cardápio inteligente inspirador, upsell automático de bebidas e sobremesas, e pedidos direto na cozinha.',
    steps: [
      { tag: 'PASSO 1', title: 'Cardápio inteligente e atualizável', desc: 'Fotos apetitosas, adicionais, combos e status de entrega em tempo real.' },
      { tag: 'PASSO 2', title: 'Sugestões automáticas de upsell', desc: 'A IA oferece bebida, borda ou sobremesa aumentando o ticket médio.' },
      { tag: 'PASSO 3', title: 'Pedidos agendados mesmo fechado', desc: 'Receba encomendas fora do expediente para o próximo turno.' },
      { tag: 'PASSO 4', title: 'Base de clientes própria', desc: 'Seus clientes são seus — sem pagar 27% de taxa por pedido.' }
    ]
  },
  {
    id: 'blog',
    badge: 'SEO & CAPTAÇÃO',
    name: 'LIA Blog',
    headline: 'Portal de conteúdo automático que atrai clientes no Google.',
    description: 'Produção e curadoria inteligente conectada ao Socialbot, com SEO técnico e conversão embutida em cada artigo.',
    steps: [
      { tag: 'PASSO 1', title: 'Temas e palavras-chave do nicho', desc: 'Mapeamos exatamente o que seu cliente pesquisa no Google.' },
      { tag: 'PASSO 2', title: 'Produção e curadoria inteligente', desc: 'Notícias e artigos publicados em sincronia com suas redes sociais.' },
      { tag: 'PASSO 3', title: 'Site rápido e pronto para o Google', desc: 'Estrutura leve, URLs limpas e leitura confortável no celular.' },
      { tag: 'PASSO 4', title: 'Conversão embutida nos textos', desc: 'Propagandas nativas e botões de WhatsApp dentro de cada matéria.' }
    ]
  }
];

export const AGENCY_SERVICES = [
  {
    id: 'movimentador-instagram',
    tag: 'ATUALIZADO',
    title: 'Movimentador Instagram',
    subtitle: '+300 interações/dia em aparelhos reais, sem risco para a conta.',
    highlights: [
      'Smartphones físicos dedicados com IP 4G móvel',
      'Toques humanizados com variação de tempo e ritmo',
      'Networking diário com público segmentado do seu nicho'
    ],
    price: 'A partir de R$ 600/mês',
    cta: 'Quero Movimentador Instagram'
  },
  {
    id: 'conteudo',
    tag: 'SOCIAL MEDIA',
    title: 'Assessoria de Conteúdo',
    subtitle: 'Conteúdo pensado, produzido e agendado por nós.',
    highlights: [
      'Linha editorial estratégica para feed, reels e stories',
      'Roteiros, design alinhado à marca e legendas persuasivas',
      'Agendamento completo nos melhores horários'
    ],
    price: 'A partir de R$ 1.300/mês',
    cta: 'Ver pacotes'
  },
  {
    id: 'chatbot',
    tag: 'ATENDIMENTO 24/7',
    title: 'Chatbot Multiplataforma & Disparos',
    subtitle: 'Ninguém fica sem resposta. Nem às 23h de sábado.',
    highlights: [
      'IA treinada com seus produtos, preços e tom de voz',
      'WhatsApp, Instagram Direct, Facebook e Chat do site unificados',
      'Transição humana imediata + disparos sob avaliação'
    ],
    price: 'Sob medida',
    cta: 'Testar atendimento'
  },
  {
    id: 'trafego',
    tag: 'PERFORMANCE',
    title: 'Tráfego Pago (Meta & Google Ads)',
    subtitle: 'Anúncios que levam a pessoa certa até você, todo dia.',
    highlights: [
      'Estrutura de funil completo (descoberta, consideração e conversão)',
      'Remarketing inteligente para quem visitou seu site ou Instagram',
      'Otimização diária focada em custo por lead e ROI'
    ],
    price: 'Gestão profissional',
    cta: 'Escalar anúncios'
  },
  {
    id: 'consultoria',
    tag: 'DIREÇÃO',
    title: 'Consultoria Estratégica',
    subtitle: 'Estratégia antes de esforço.',
    highlights: [
      'Diagnóstico completo de funil de vendas e posicionamento',
      'Definição de ofertas, combos e metas trimestrais',
      'Plano de ação prático para sua equipe executar'
    ],
    price: 'Sessões & Acompanhamento',
    cta: 'Agendar diagnóstico'
  },
  {
    id: 'automacao',
    tag: 'N8N & INTEGRAÇÕES',
    title: 'Automação de Processos',
    subtitle: 'As tarefas repetitivas saem da mão da sua equipe.',
    highlights: [
      'Fluxos n8n integrando CRM, WhatsApp, planilhas e site',
      'Socialbot publicando nas redes e no blog simultaneamente',
      'Alertas automáticos, relatórios e cobranças sem erro humano'
    ],
    price: 'Projeto sob demanda',
    cta: 'Automatizar rotina'
  }
];

export const LIA_PLANS = [
  { name: 'Trimestral', price: 'R$ 1.800', period: '/mês', total: 'Total do contrato: R$ 5.400', popular: false },
  { name: 'Semestral', price: 'R$ 1.700', period: '/mês', total: 'Total do contrato: R$ 10.200', popular: true },
  { name: 'Anual', price: 'R$ 1.600', period: '/mês', total: 'Total do contrato: R$ 19.200', popular: false }
];

export const MOVIMENTADOR_PLANS = [
  { name: 'Trimestral', price: 'R$ 700', period: '/mês', total: 'Total do contrato: R$ 2.100' },
  { name: 'Semestral', price: 'R$ 650', period: '/mês', total: 'Total do contrato: R$ 3.900' },
  { name: 'Anual', price: 'R$ 600', period: '/mês', total: 'Total do contrato: R$ 7.200' }
];

export const CONTENT_PLANS = [
  { name: 'Essencial', price: 'R$ 1.300', period: '/mês', desc: 'Presença consistente para negócios em crescimento.' },
  { name: 'Profissional', price: 'R$ 1.800', period: '/mês', desc: 'Frequência ampliada com foco em Reels e autoridade.' },
  { name: 'Escala', price: 'R$ 3.200', period: '/mês', desc: 'Produção intensiva multi-formato para dominar o nicho.' }
];

export const COMBOS_247 = [
  {
    name: 'Combo Trimestral 24/7',
    monthly: 'R$ 3.700',
    totalContract: 'Total do contrato: R$ 11.100',
    metaCredit: 'Inclui R$ 500/mês revertidos em tráfego Meta',
    includes: [
      'LIA (qualquer versão)',
      'Movimentador Instagram',
      'Gestão de Tráfego Pago',
      'R$ 500/mês revertidos em tráfego Meta'
    ]
  },
  {
    name: 'Combo Semestral 24/7',
    monthly: 'R$ 3.600',
    totalContract: 'Total do contrato: R$ 21.600',
    metaCredit: 'Inclui R$ 500/mês revertidos em tráfego Meta',
    includes: [
      'LIA (qualquer versão)',
      'Movimentador Instagram',
      'Gestão de Tráfego Pago',
      'R$ 500/mês revertidos em tráfego Meta'
    ],
    featured: true
  },
  {
    name: 'Combo Anual 24/7',
    monthly: 'R$ 3.400',
    totalContract: 'Total do contrato: R$ 40.800',
    metaCredit: 'Inclui R$ 500/mês revertidos em tráfego Meta',
    includes: [
      'LIA (qualquer versão)',
      'Movimentador Instagram',
      'Gestão de Tráfego Pago',
      'R$ 500/mês revertidos em tráfego Meta'
    ]
  }
];

export const CAROUSEL_PRODUCTS = [
  {
    id: 'lia-loja',
    badge: 'E-COMMERCE 24/7',
    title: 'LIA Loja',
    price: 'A partir de R$ 1.600/mês',
    desc: 'Catálogo inteligente, assistente de IA no atendimento, checkout e recuperação automática de carrinhos.',
    cta: 'Conhecer LIA Loja',
    href: '#lia',
    theme: 'yellow'
  },
  {
    id: 'movimentador',
    badge: 'CRESCIMENTO ORGÂNICO',
    title: 'Movimentador Instagram',
    price: 'A partir de R$ 600/mês',
    desc: '+300 interações diárias em aparelhos físicos com 4G móvel e toques humanizados, sem risco de bloqueio.',
    cta: 'Ativar Movimentador',
    href: '#solucoes',
    theme: 'navy'
  },
  {
    id: 'lia-restaurante',
    badge: 'ZERO COMISSÃO DE APP',
    title: 'LIA Restaurante',
    price: 'A partir de R$ 1.600/mês',
    desc: 'Cardápio próprio com IA, upsell automático de acompanhamentos e pedidos direto na cozinha.',
    cta: 'Ver LIA Restaurante',
    href: '#lia',
    theme: 'blue'
  },
  {
    id: 'lia-barbearia',
    badge: 'AGENDA CHEIA 24/7',
    title: 'LIA Barbearia',
    price: 'A partir de R$ 1.600/mês',
    desc: 'Autoagendamento em 3 cliques por profissional, lembretes anti-no-show e recorrência de planos.',
    cta: 'Ver LIA Barbearia',
    href: '#lia',
    theme: 'white'
  },
  {
    id: 'combo-247',
    badge: '10% DE DESCONTO + R$ 500 EM TRÁFEGO META',
    title: 'Combo 24/7 Completo',
    price: 'A partir de R$ 3.400/mês',
    desc: 'LIA + Movimentador Instagram + Gestão de Tráfego Pago com R$ 500/mês revertidos em anúncios no Meta.',
    cta: 'Ver Combos 24/7',
    href: '#combos',
    theme: 'yellow'
  }
];

export const STRATEGIC_ADS = [
  {
    id: 'ad-lia',
    badge: 'PRODUTO EM DESTAQUE',
    title: 'LIA · Sua Loja ou Serviço Vendendo 24/7',
    copy: 'Catálogo, agendamento ou cardápio próprio com IA atendendo e recuperando vendas no piloto automático.',
    cta: 'Ver versões da LIA',
    href: '#lia',
    theme: 'yellow'
  },
  {
    id: 'ad-movimentador',
    badge: 'CRESCIMENTO REAL',
    title: 'Movimentador Instagram: +300 interações/dia',
    copy: 'Dispositivos reais com 4G móvel prospectando seu público ideal todos os dias, sem risco de bloqueio.',
    cta: 'Ativar Movimentador Instagram',
    href: `${WHATSAPP_LINK}?text=${encodeURIComponent('Olá! Quero ativar o Movimentador Instagram na minha conta.')}`,
    theme: 'navy'
  },
  {
    id: 'ad-combo',
    badge: '10% DE DESCONTO',
    title: 'Combo 24/7: LIA + Movimentador Instagram + Tráfego Pago',
    copy: 'A máquina completa de aquisição e vendas funcionando sem parar. Aceitamos todos os cartões.',
    cta: 'Garantir 10% OFF',
    href: '#combos',
    theme: 'blue'
  }
];
