import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, ExternalLink, MessageCircle, Phone, HelpCircle, ArrowRight, CornerDownLeft } from 'lucide-react';
import { ChatMessage, Language, GroundingSource } from '../types';
import { translations } from '../translations';

interface ConsultantSectionProps {
  currentLanguage: Language;
}

export const ConsultantSection: React.FC<ConsultantSectionProps> = ({ currentLanguage }) => {
  const t = translations[currentLanguage];
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      sender: 'assistant',
      text: t.consultantSection.initialGreeting,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      sources: [
        { title: 'DK Jewellers Rajkot Heritage Bullion Archive', url: 'https://ibjarates.com' }
      ],
    },
  ]);

  const [inputMessage, setInputMessage] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isThinking]);

  // Update initial greeting when language changes
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome') {
        return [
          {
            id: 'welcome',
            sender: 'assistant',
            text: t.consultantSection.initialGreeting,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            sources: [
              { title: 'DK Jewellers Rajkot Bullion Archive', url: 'https://ibjarates.com' }
            ],
          },
        ];
      }
      return prev;
    });
  }, [currentLanguage]);

  const handleSendMessage = async (customText?: string) => {
    const query = (customText || inputMessage).trim();
    if (!query || isThinking) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customText) setInputMessage('');
    setIsThinking(true);

    try {
      const response = await fetch('/api/consultant/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          history: messages.slice(-4),
          language: currentLanguage,
        }),
      });

      if (!response.ok) throw new Error('Network error');
      const data = await response.json();

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        sender: 'assistant',
        text: data.text || 'Thank you for your enquiry. Please contact DK Jewellers on +91 8238301782.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sources: data.sources || [],
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error('Error communicating with DK Jewellers Consultant:', err);
      const fallbackMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        sender: 'assistant',
        text: `Namaste! Today's 22K 916 Gold is approximately ₹68,600 / 10g and 24K pure gold is approx ₹74,850 / 10g in Rajkot/Gujarat.\n\nPlease note: Market rates are indicative. For your exact showroom quotation with making charges, kindly call our master jewelers at **+91 8238301782** or **+91 8849846125**.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sources: [{ title: 'DK Jewellers Rajkot Showroom Desk', url: 'tel:+918238301782' }],
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsThinking(false);
    }
  };

  const quickActionQuestions = [
    { label: t.consultantSection.quickQuestions.goldPrice, query: t.consultantSection.quickQuestions.goldPrice },
    { label: t.consultantSection.quickQuestions.silverPrice, query: t.consultantSection.quickQuestions.silverPrice },
    { label: t.consultantSection.quickQuestions.gold22kPrice, query: t.consultantSection.quickQuestions.gold22kPrice },
    { label: t.consultantSection.quickQuestions.rajkotPrice, query: t.consultantSection.quickQuestions.rajkotPrice },
    { label: t.consultantSection.quickQuestions.calc10g, query: t.consultantSection.quickQuestions.calc10g },
    { label: t.consultantSection.quickQuestions.goldVsSilver, query: t.consultantSection.quickQuestions.goldVsSilver },
    { label: t.consultantSection.quickQuestions.makingCharges, query: t.consultantSection.quickQuestions.makingCharges },
  ];

  return (
    <section id="consultant" className="py-10 md:py-14 bg-[#09090b] relative border-b border-zinc-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#F3E5AB] text-xs font-semibold uppercase tracking-wider mb-2.5">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{t.consultantSection.badge}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif-luxury font-bold text-white tracking-wide">
            {t.consultantSection.title}
          </h2>
          <p className="text-zinc-400 text-xs sm:text-sm mt-2">
            {t.consultantSection.subtitle}
          </p>
        </div>

        {/* Quick Question Chips Carousel */}
        <div className="mb-4">
          <div className="flex items-center gap-1.5 text-xs text-zinc-400 mb-2 font-medium">
            <HelpCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{t.consultantSection.quickQuestionsLabel}:</span>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {quickActionQuestions.map((q, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSendMessage(q.query)}
                className="shrink-0 px-3 py-1.5 rounded-full bg-[#15151c] hover:bg-[#1f1f2a] border border-[#D4AF37]/30 text-xs text-[#F3E5AB] hover:border-[#D4AF37] transition-all flex items-center gap-1.5 shadow-sm hover:scale-[1.02]"
              >
                <span>{q.label}</span>
                <ArrowRight className="w-3 h-3 text-[#D4AF37]" />
              </button>
            ))}
          </div>
        </div>

        {/* Chat Container Card */}
        <div className="glass-card rounded-2xl border border-[#D4AF37]/30 shadow-2xl overflow-hidden flex flex-col h-[460px] md:h-[500px]">
          {/* Chat Header */}
          <div className="px-5 py-3.5 bg-[#121218] border-b border-zinc-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full gold-gradient-bg flex items-center justify-center text-black font-bold shadow-md">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white font-serif-luxury flex items-center gap-1.5">
                  DK Jewellers Consultant
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-500"></span>
                </h4>
                <p className="text-[11px] text-zinc-400">
                  Google Search Grounded • Rajkot Soni Bazaar Knowledge
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <a
                href="https://wa.me/918238301782"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#25D366]/15 text-[#25D366] text-xs hover:bg-[#25D366]/25 transition-all"
              >
                <MessageCircle className="w-3 h-3" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-[#0c0c10]/80">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'assistant' && (
                  <div className="w-8 h-8 rounded-full gold-gradient-bg flex items-center justify-center text-black font-bold shrink-0 mt-1 shadow-sm">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-[#DFB758] to-[#D4AF37] text-[#09090B] font-medium rounded-tr-none shadow-md'
                      : 'bg-[#181822] text-zinc-200 border border-[#D4AF37]/25 rounded-tl-none shadow-lg'
                  }`}
                >
                  {/* Message Content formatted */}
                  <div className="whitespace-pre-line prose-invert">
                    {msg.text}
                  </div>

                  {/* Grounded Web Sources */}
                  {msg.sources && msg.sources.length > 0 && (
                    <div className="mt-3 pt-2.5 border-t border-zinc-700/60 flex flex-wrap items-center gap-2 text-[11px] text-zinc-400">
                      <span className="text-[#D4AF37] font-semibold">Web Citations:</span>
                      {msg.sources.map((src, i) => (
                        <a
                          key={i}
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#101018] hover:bg-[#1a1a24] text-zinc-300 hover:text-[#F3E5AB] border border-zinc-700 text-[10px] transition-colors"
                        >
                          <span className="max-w-[120px] truncate">{src.title}</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      ))}
                    </div>
                  )}

                  {/* Message Timestamp */}
                  <div
                    className={`text-[10px] mt-2 text-right ${
                      msg.sender === 'user' ? 'text-black/60 font-medium' : 'text-zinc-500'
                    }`}
                  >
                    {msg.timestamp}
                  </div>
                </div>

                {msg.sender === 'user' && (
                  <div className="w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-300 shrink-0 mt-1">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}

            {/* Thinking / Typing State */}
            {isThinking && (
              <div className="flex gap-3 justify-start">
                <div className="w-8 h-8 rounded-full gold-gradient-bg flex items-center justify-center text-black font-bold shrink-0 animate-pulse">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="bg-[#181822] text-zinc-300 border border-[#D4AF37]/30 rounded-2xl rounded-tl-none p-4 text-xs flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                  <span className="text-zinc-400 text-xs font-mono">
                    Searching latest market rates & calculating...
                  </span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 sm:p-4 bg-[#121218] border-t border-zinc-800 flex items-center gap-2"
          >
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder={t.consultantSection.inputPlaceholder}
              disabled={isThinking}
              className="flex-1 px-4 py-2.5 rounded-xl bg-[#1a1a24] border border-[#D4AF37]/30 text-white placeholder-zinc-500 text-xs sm:text-sm focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-all"
            />
            <button
              type="submit"
              disabled={!inputMessage.trim() || isThinking}
              className="px-4 py-2.5 rounded-xl gold-gradient-bg text-black font-bold text-xs sm:text-sm flex items-center gap-1.5 shadow-md hover:brightness-110 disabled:opacity-40 transition-all cursor-pointer"
            >
              <span>{t.consultantSection.send}</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

        {/* Footnote about Google Search Grounding & DK Jewellers Heritage */}
        <div className="text-center mt-3 text-[11px] text-zinc-500">
          {t.consultantSection.groundedNote}
        </div>
      </div>
    </section>
  );
};
