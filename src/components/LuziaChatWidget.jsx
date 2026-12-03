import React, { useState, useEffect, useRef } from 'react';
import { Bot, X, Send, MessageSquare, Sparkles } from 'lucide-react';
import { WHATSAPP_LINK } from '../data/catalog.js';

const QUICK_QUESTIONS = [
  'Quanto custa o Combo 24/7?',
  'Como funciona a LIA 24/7?',
  'O que é o Movimentador Instagram?',
  'Quero falar no WhatsApp'
];

function getSessionId() {
  const key = 'oqdi_luzia_sid';
  let sid = window.sessionStorage.getItem(key);
  if (!sid) {
    sid = `site_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    window.sessionStorage.setItem(key, sid);
  }
  return sid;
}

const WELCOME_MSG = {
  id: 'welcome',
  role: 'assistant',
  content:
    'Oi! Eu sou a **Luzia**, assistente virtual d\'O Quarto das Ideias. Posso tirar suas dúvidas sobre a LIA 24/7, Movimentador Instagram, Combos com R$ 500 de tráfego Meta ou automações. Como posso te ajudar hoje?'
};

export default function LuziaChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME_MSG]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const bottomRef = useRef(null);
  const sessionIdRef = useRef('');

  useEffect(() => {
    const sid = getSessionId();
    sessionIdRef.current = sid;
    fetch(`/api/chat/history?sessionId=${encodeURIComponent(sid)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.messages?.length > 0) {
          setMessages([WELCOME_MSG, ...data.messages]);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (open) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open]);

  async function sendMessage(textToSend) {
    const text = String(textToSend ?? input).trim();
    if (!text || sending) return;

    setInput('');
    const userMsg = { id: `u_${Date.now()}`, role: 'user', content: text };
    setMessages((prev) => [...prev, userMsg]);
    setSending(true);

    try {
      const res = await fetch('/api/chat/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: sessionIdRef.current || getSessionId(),
          message: text
        })
      });
      if (res.ok) {
        const data = await res.json();
        setMessages((prev) => [
          ...prev,
          { id: data.messageId || `a_${Date.now()}`, role: 'assistant', content: data.reply }
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `err_${Date.now()}`,
            role: 'assistant',
            content: 'Tive uma instabilidade agora. Você pode chamar nossa equipe direto no WhatsApp (81) 97905-0217!'
          }
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err_${Date.now()}`,
          role: 'assistant',
          content: 'Sem conexão no momento. Chame no WhatsApp (81) 97905-0217 para atendimento imediato.'
        }
      ]);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3">
      {open && (
        <section
          aria-label="Chat com a Luzia"
          className="box bg-white w-[calc(100vw-2rem)] sm:w-[390px] max-h-[78vh] flex flex-col overflow-hidden"
        >
          {/* Chat Header */}
          <div className="bg-[#0F1F33] text-white px-4 py-3 border-b-2 border-[#0F1F33] flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-[#F9D43A] text-[#0F1F33] border-2 border-white flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="leading-tight">
                <div className="font-black text-sm flex items-center gap-1.5">
                  <span>Luzia · IA 24/7</span>
                  <span className="w-2 h-2 rounded-full bg-[#27C46B]" aria-hidden="true" />
                </div>
                <div className="text-[11px] text-[#38B6FF] font-bold">
                  Tira-dúvidas O Quarto das Ideias
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar chat da Luzia"
              className="bg-white text-[#0F1F33] border-2 border-[#0F1F33] p-1.5 min-w-[36px] min-h-[36px] inline-flex items-center justify-center hover:bg-[#F9D43A]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F3F5F8]">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed whitespace-pre-line border-2 border-[#0F1F33] ${
                      isUser
                        ? 'bg-[#F9D43A] text-[#0F1F33] font-semibold'
                        : 'bg-white text-[#162436]'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              );
            })}

            {sending && (
              <div className="flex justify-start">
                <div className="bg-white border-2 border-[#0F1F33] px-3.5 py-2 text-xs font-bold text-[#526277]">
                  Luzia está digitando...
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick Chips */}
          <div className="px-3 py-2 bg-[#EAF6FD] border-t-2 border-[#0F1F33] flex flex-wrap gap-1.5">
            {QUICK_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                disabled={sending}
                onClick={() => sendMessage(q)}
                className="bg-white hover:bg-[#F9D43A] text-[#0F1F33] border border-[#0F1F33] px-2.5 py-1 text-[11px] font-bold transition-colors"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-3 bg-white border-t-2 border-[#0F1F33] flex items-center gap-2"
          >
            <label htmlFor="luzia-chat-input" className="sr-only">
              Mensagem para a Luzia
            </label>
            <input
              id="luzia-chat-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pergunte sobre LIA, combos, prazos..."
              className="flex-1 border-2 border-[#0F1F33] px-3 py-2 text-sm text-[#0F1F33] placeholder:text-[#526277] focus:outline-none focus:ring-2 focus:ring-[#2BA3E6] min-h-[42px]"
            />
            <button
              type="submit"
              disabled={sending || !input.trim()}
              aria-label="Enviar mensagem"
              className="btn-nb bg-[#2BA3E6] text-[#0F1F33] px-3.5 py-2 min-w-[44px] min-h-[42px] inline-flex items-center justify-center disabled:opacity-50"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>

          {/* Direct WhatsApp Bar */}
          <a
            href={`${WHATSAPP_LINK}?text=${encodeURIComponent('Olá! Estava conversando com a Luzia no site e quero falar com a equipe.')}`}
            target="_blank"
            rel="noreferrer"
            className="bg-[#27C46B] text-[#0F1F33] border-t-2 border-[#0F1F33] px-4 py-2 text-xs font-black flex items-center justify-center gap-2 hover:brightness-95"
          >
            <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Falar com humano no WhatsApp</span>
          </a>
        </section>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Minimizar chat da Luzia' : 'Abrir chat da Luzia para tirar dúvidas'}
        aria-expanded={open}
        className="btn-nb bg-[#F9D43A] text-[#0F1F33] px-4 py-3 text-sm inline-flex items-center gap-2.5 min-h-[48px]"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-[#27C46B] border border-[#0F1F33]" aria-hidden="true" />
        <Sparkles className="w-4 h-4" aria-hidden="true" />
        <span>{open ? 'Fechar Luzia' : 'Dúvidas? Fale com a Luzia'}</span>
      </button>
    </div>
  );
}
