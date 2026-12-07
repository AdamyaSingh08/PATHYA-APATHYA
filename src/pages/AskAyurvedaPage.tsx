import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Send, ShieldAlert, MessageCircle, Sparkles, ArrowRight } from 'lucide-react';
import type { ChatMessage } from '../types/ayurveda';
import { useLanguage } from '../context/LanguageContext';
import { foodsData } from '../data/foods';
import { ayurvedaChatService, isGeminiConfigured } from '../services/ayurvedaChatService';

function renderInlineBold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function renderFormattedMessage(text: string) {
  const lines = text.split('\n');
  const elements: React.ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (keyPrefix: string) => {
    if (listItems.length === 0) return;
    elements.push(
      <ul key={`${keyPrefix}-ul`} className="list-disc pl-5 space-y-1 my-1.5">
        {listItems.map((item, i) => (
          <li key={i}>{renderInlineBold(item)}</li>
        ))}
      </ul>
    );
    listItems = [];
  };

  lines.forEach((line, idx) => {
    const bulletMatch = line.match(/^\s*[-*•]\s+(.*)$/);
    if (bulletMatch) {
      listItems.push(bulletMatch[1]);
    } else {
      flushList(`line-${idx}`);
      if (line.trim() === '') {
        elements.push(<div key={`sp-${idx}`} className="h-2" />);
      } else {
        elements.push(
          <p key={`p-${idx}`} className="leading-relaxed">
            {renderInlineBold(line)}
          </p>
        );
      }
    }
  });
  flushList('end');
  return elements;
}

export const AskAyurvedaPage: React.FC = () => {
  const { lang } = useLanguage();
  const foodCount = foodsData.length;

  const getWelcomeText = (l: 'en' | 'hi') =>
    l === 'hi'
      ? `नमस्ते। मैं पथ्य–अपथ्य शैक्षिक सहायक हूँ। आप मुझसे अंग्रेज़ी या हिन्दी में हमारे 8 विकारों, ${foodCount} खाद्य पदार्थों और रस-गुण-वीर्य-विपाक जैसे सिद्धांतों के बारे में पूछ सकते हैं।`
      : `Namaste. I am the PATHYA–APATHYA educational assistant. Ask me in English or Hindi about our 8 covered health conditions, ${foodCount} catalogued foods, or classical principles like Pathya, Rasa, Virya, Vipaka, and Agni.`;

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: getWelcomeText(lang),
    },
  ]);

  useEffect(() => {
    setMessages((prev) =>
      prev.map((m) => (m.id === 'welcome' ? { ...m, text: getWelcomeText(lang) } : m))
    );
  }, [lang, foodCount]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const suggestedPrompts =
    lang === 'hi'
      ? [
          'पथ्य और अपथ्य क्या हैं?',
          'एसिड रिफ्लक्स (GERD) में दही कैसा है?',
          'टाइप 2 मधुमेह में जौ क्यों पथ्य है?',
          'विपाक क्या होता है?',
          'एनीमिया में आँवला कैसे मदद करता है?',
        ]
      : [
          'What is Pathya and Apathya?',
          'Is curd good for GERD / Acid Reflux?',
          'Why is barley Pathya for Type 2 Diabetes?',
          'Explain Virya and Vipaka',
          'How does amla support Iron-deficiency Anaemia?',
        ];

  const handleSend = async (promptText?: string) => {
    const text = (promptText ?? input).trim();
    if (!text || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!promptText) setInput('');
    setLoading(true);

    try {
      const response = await ayurvedaChatService.ask(text, lang, messages);
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        text: response.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        citations: response.citations,
        references: response.references,
        isSafetyNotice: response.isSafetyNotice,
        isOutOfScope: response.isOutOfScope,
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Left Sidebar: Scope & Suggested Prompts */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.16em] text-[#4E7A5B] font-semibold">
              {lang === 'hi' ? 'द्विभाषी शैक्षिक संवाद' : 'Knowledge-Grounded Assistant'}
            </p>
            <h1 className="font-editorial text-4xl font-semibold text-[#222B29]">
              {lang === 'hi' ? 'आयुर्वेद संवाद' : 'Ask Ayurveda'}
            </h1>
            <p className="text-sm text-[#4B5854] leading-relaxed">
              {lang === 'hi'
                ? 'यह चैटबॉट केवल वेबसाइट के स्थानीय ज्ञान कोष से उत्तर देता है और अनिश्चित या अज्ञात विषयों पर स्पष्ट रूप से सूचित करता है।'
                : 'Rule-based conversational guide wired directly to our verified local dataset (structured for future AI API integration).'}
            </p>
          </div>

          <div className="rounded-lg border border-[#EBBDB5] bg-[#FCECE9]/70 p-4 space-y-1.5 text-xs text-[#4B5854]">
            <div className="flex items-center gap-2 font-semibold text-[#B94E3E]">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>{lang === 'hi' ? 'चिकित्सकीय सुरक्षा सीमा' : 'Medical Safety Boundaries'}</span>
            </div>
            <p className="leading-relaxed">
              {lang === 'hi'
                ? 'यह रोग निदान, उपचार, दवा बंद करने या व्यक्तिगत क्लिनिकल डाइट चार्ट नहीं बनाता।'
                : 'Does not diagnose diseases, prescribe treatments, advise stopping medicines, or build personalized clinical diets.'}
            </p>
          </div>

          <div className="editorial-card p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1A5653]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'सुझाए गए प्रश्न' : 'Try Asking'}</span>
            </div>
            <div className="space-y-2">
              {suggestedPrompts.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => handleSend(p)}
                  className="w-full text-left rounded-md border border-[#DCE3DD] bg-[#F9F6EE] px-3 py-2 text-xs text-[#222B29] hover:border-[#1A5653] hover:bg-[#E8F2EB]/50 transition-colors cursor-pointer"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Chat Workspace */}
        <section className="lg:col-span-8 editorial-card flex flex-col h-[620px] overflow-hidden">
          <div className="border-b border-[#DCE3DD] bg-[#E8F2EB]/65 px-5 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <MessageCircle className="w-4 h-4 text-[#1A5653]" />
              <span className="font-medium text-sm text-[#222B29]">
                {lang === 'hi' ? 'पथ्य–अपथ्य ज्ञान संवाद (EN / हिन्दी)' : 'Pathya–Apathya Study Dialogue (EN / हिन्दी)'}
              </span>
            </div>
            <span className="text-[11px] text-[#4E7A5B] font-medium">
              {isGeminiConfigured
                ? lang === 'hi'
                  ? 'Gemini API · ज्ञान कोष आधारित'
                  : 'Gemini · KB Grounded'
                : lang === 'hi'
                ? 'स्थानीय ज्ञान कोष सक्रिय'
                : 'Local KB Active'}
            </span>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#F9F6EE]/50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[88%] sm:max-w-[80%] rounded-lg px-4 py-3 text-sm leading-relaxed space-y-2 ${
                    msg.sender === 'user'
                      ? 'bg-[#1A5653] text-[#F9F6EE]'
                      : msg.isSafetyNotice
                      ? 'border border-[#EBBDB5] bg-[#FCECE9] text-[#222B29]'
                      : msg.isOutOfScope
                      ? 'border border-[#EDD3A1] bg-[#FDF4E3] text-[#222B29]'
                      : 'border border-[#DCE3DD] bg-[#FFFFFF] text-[#222B29]'
                  }`}
                >
                  <div className="space-y-1">{renderFormattedMessage(msg.text)}</div>

                  {msg.citations && msg.citations.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {msg.citations.map((cit) => (
                        <Link
                          key={cit.linkTo + cit.label}
                          to={cit.linkTo}
                          className="inline-flex items-center gap-1 rounded border border-[#BBD6C3] bg-[#E8F2EB] px-2.5 py-1 text-xs font-medium text-[#1A5653] hover:bg-[#1A5653] hover:text-[#F9F6EE] transition-colors"
                        >
                          <span>{cit.label}</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      ))}
                    </div>
                  )}

                  {msg.references && msg.references.length > 0 && (
                    <div className="border-t border-[#DCE3DD] pt-1.5 text-[11px] text-[#6B7873]">
                      {lang === 'hi' ? 'संदर्भ:' : 'Sources:'} {msg.references.join(' · ')}
                    </div>
                  )}

                  <div
                    className={`text-[10px] ${
                      msg.sender === 'user' ? 'text-[#F9F6EE]/75 text-right' : 'text-[#6B7873]'
                    }`}
                  >
                    {msg.timestamp}
                  </div>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="rounded-lg border border-[#DCE3DD] bg-[#FFFFFF] px-4 py-3 text-xs text-[#6B7873]">
                  {lang === 'hi' ? 'ज्ञान कोष खोजा जा रहा है...' : 'Consulting knowledge base...'}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="border-t border-[#DCE3DD] bg-[#FFFFFF] p-3 sm:p-4 flex items-center gap-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                lang === 'hi'
                  ? 'हिन्दी या अंग्रेज़ी में अपना प्रश्न पूछें...'
                  : 'Ask in English or Hindi (e.g., "Is curd good for GERD?")...'
              }
              className="flex-1 rounded-md border border-[#DCE3DD] bg-[#F9F6EE] px-3.5 py-2.5 text-sm text-[#222B29] placeholder:text-[#6B7873] focus:border-[#1A5653] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#1A5653] px-4 py-2.5 text-sm font-medium text-[#F9F6EE] hover:bg-[#13413F] disabled:opacity-50 transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">{lang === 'hi' ? 'भेजें' : 'Send'}</span>
            </button>
          </form>
        </section>
      </div>
    </div>
  );
};
