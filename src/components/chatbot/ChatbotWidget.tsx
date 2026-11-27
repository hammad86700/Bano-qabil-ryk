import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  RotateCcw,
  ThumbsUp,
  ThumbsDown,
  ExternalLink,
  ChevronRight,
  Bot,
  User,
  Globe,
  Languages,
} from 'lucide-react';
import { dbService } from '../../services/dbService';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  language?: 'roman_urdu' | 'english';
  feedback?: 'helpful' | 'not_helpful';
}

export const ChatbotWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [languageMode, setLanguageMode] = useState<'auto' | 'roman_urdu' | 'english'>('auto');

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Assalam-o-Alaikum! Welcome to **Bano Qabil Rahim Yar Khan Virtual Assistant**.\n\nMain aap ki **Roman Urdu** aur **English** dono zabanon mein mukammal rehnumai kar sakta hoon. You can ask about:\n- 🎓 100% Free IT Courses & Syllabus\n- 📝 [How to Apply Online](/apply) & Deadlines\n- 📅 Entry Test Syllabus & Roll No Slips\n- 🏢 Campuses in RYK (Railway Rd, Khanpur Rd, Sadiqabad)\n- 👩‍💻 Female Batches & Timings\n- 📜 Certificate Verification with QR Code',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isTyping]);

  const handleSend = async (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      // Query the bilingual assistant engine
      const response = await dbService.queryChatbot(text, languageMode);
      setTimeout(() => {
        const botMsg: ChatMessage = {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: response.answer,
          language: response.language,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages((prev) => [...prev, botMsg]);
        setIsTyping(false);
      }, 400);
    } catch {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-err-${Date.now()}`,
          sender: 'bot',
          text: languageMode === 'roman_urdu'
            ? 'Maazrat, rabtay mein rukawat aai hai. Baraye meharbani hamare helpline number **+92 68 5871234** ya WhatsApp **+92 300 1234567** par rabta karein.'
            : 'We are temporarily having trouble connecting to the knowledge base. Please contact our admissions desk at **+92 68 5871234** or WhatsApp **+92 300 1234567**.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }
  };

  const handleFeedback = (id: string, feedback: 'helpful' | 'not_helpful') => {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, feedback } : m))
    );
  };

  const handleClear = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: 'bot',
        text: languageMode === 'roman_urdu'
          ? 'Guftugu clear kar di gayi hai! Main Bano Qabil Rahim Yar Khan k baray mein aap ki kya madad kar sakta hoon?'
          : 'Conversation cleared! How can I assist you with Bano Qabil Rahim Yar Khan programs?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  // Quick Prompt Chips by Selected Language
  const promptsEnglish = [
    'Available IT Courses',
    'How to Apply Online',
    'Are courses 100% free?',
    'Entry Test Syllabus',
    'Campuses in RYK',
    'Female Batch Timings',
    'Is laptop required?',
    'Track my Application',
  ];

  const promptsRomanUrdu = [
    'Dakhlay ki aakhri tareekh?',
    'Apply kaise karein?',
    'Kya sach me 100% free hai?',
    'Test me kya aayega?',
    'Larkiyon k liye alag class?',
    'Laptop zaroori hai?',
    'Campuses kahan kahan hain?',
    'Status kaise check karein?',
  ];

  const currentPrompts = languageMode === 'roman_urdu' ? promptsRomanUrdu : promptsEnglish;

  // Custom text renderer with support for clickable markdown links [label](url) and **bold**
  const renderFormattedText = (content: string) => {
    // Split by markdown link pattern [label](url)
    const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = linkRegex.exec(content)) !== null) {
      // Push preceding text
      if (match.index > lastIndex) {
        parts.push(content.substring(lastIndex, match.index));
      }
      const label = match[1];
      const url = match[2];

      // Internal or external link
      if (url.startsWith('http')) {
        parts.push(
          <a
            key={match.index}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-600 dark:text-emerald-400 font-bold underline hover:text-emerald-700 inline-flex items-center gap-0.5"
          >
            {label}
            <ExternalLink className="w-3 h-3" />
          </a>
        );
      } else {
        parts.push(
          <Link
            key={match.index}
            to={url}
            onClick={() => setIsOpen(false)}
            className="text-emerald-600 dark:text-emerald-400 font-bold underline hover:text-emerald-700 dark:hover:text-emerald-300"
          >
            {label}
          </Link>
        );
      }

      lastIndex = linkRegex.lastIndex;
    }

    if (lastIndex < content.length) {
      parts.push(content.substring(lastIndex));
    }

    return parts.map((part, i) => {
      if (typeof part === 'string') {
        // Simple bold parser
        const boldParts = part.split(/(\*\*[^*]+\*\*)/g);
        return (
          <span key={i}>
            {boldParts.map((bp, bIdx) => {
              if (bp.startsWith('**') && bp.endsWith('**')) {
                return (
                  <strong key={bIdx} className="font-bold text-slate-900 dark:text-white">
                    {bp.slice(2, -2)}
                  </strong>
                );
              }
              return bp;
            })}
          </span>
        );
      }
      return part;
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center gap-2.5 px-4 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-full shadow-lg hover:shadow-xl shadow-emerald-700/30 transition-all transform hover:-translate-y-0.5"
          aria-label="Open Bano Qabil Assistant Chat"
        >
          <div className="relative">
            <Bot className="w-5 h-5 text-white animate-pulse" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-400 rounded-full ring-2 ring-emerald-600" />
          </div>
          <div className="text-left">
            <span className="text-sm font-bold tracking-wide block leading-tight">
              Bano Qabil Assistant
            </span>
            <span className="text-[10px] text-emerald-100 flex items-center gap-1 font-medium">
              <span>English & Roman Urdu</span>
            </span>
          </div>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="w-[92vw] sm:w-[420px] h-[600px] max-h-[85vh] bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200 transition-colors">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white p-3.5 sm:p-4 flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-400 shrink-0">
                <Bot className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold flex items-center gap-1.5 truncate">
                  Bano Qabil Assistant
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                </h3>
                <p className="text-[11px] text-slate-300 truncate">
                  Rahim Yar Khan • Bilingual Helpline
                </p>
              </div>
            </div>

            {/* Header Right Actions */}
            <div className="flex items-center gap-1">
              <button
                onClick={handleClear}
                title="Restart Conversation"
                className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                aria-label="Restart"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                title="Close Chat"
                className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Language Switcher Bar */}
          <div className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              <Languages className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Language:</span>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setLanguageMode('auto')}
                className={`px-2 py-0.5 rounded-md text-[11px] font-medium transition-colors ${
                  languageMode === 'auto'
                    ? 'bg-emerald-600 text-white shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                Auto 🌐
              </button>
              <button
                type="button"
                onClick={() => setLanguageMode('english')}
                className={`px-2 py-0.5 rounded-md text-[11px] font-medium transition-colors ${
                  languageMode === 'english'
                    ? 'bg-emerald-600 text-white shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                English 🇬🇧
              </button>
              <button
                type="button"
                onClick={() => setLanguageMode('roman_urdu')}
                className={`px-2 py-0.5 rounded-md text-[11px] font-medium transition-colors ${
                  languageMode === 'roman_urdu'
                    ? 'bg-emerald-600 text-white shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                Roman Urdu 🇵🇰
              </button>
            </div>
          </div>

          {/* Quick Questions Pill Bar */}
          <div className="px-3 py-2 bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 overflow-x-auto whitespace-nowrap flex gap-1.5 text-xs text-slate-600 dark:text-slate-300 scrollbar-none">
            {currentPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => handleSend(prompt)}
                className="px-2.5 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-400 rounded-full font-medium transition-colors shadow-2xs shrink-0 text-slate-700 dark:text-slate-200"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-slate-50/50 dark:bg-slate-950/40">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.sender === 'bot' && (
                  <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                    <Bot className="w-4 h-4" />
                  </div>
                )}
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed shadow-2xs ${
                    m.sender === 'user'
                      ? 'bg-emerald-600 text-white rounded-br-none'
                      : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200/80 dark:border-slate-700/80 rounded-bl-none'
                  }`}
                >
                  <div className="whitespace-pre-line prose-sm">
                    {renderFormattedText(m.text)}
                  </div>

                  <div
                    className={`text-[10px] mt-1.5 flex items-center justify-between gap-3 ${
                      m.sender === 'user' ? 'text-emerald-100' : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    <span>{m.timestamp}</span>

                    {/* Feedback thumbs for bot responses */}
                    {m.sender === 'bot' && m.id !== 'welcome' && (
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleFeedback(m.id, 'helpful')}
                          title="Helpful"
                          className={`p-0.5 rounded hover:text-emerald-600 dark:hover:text-emerald-400 ${
                            m.feedback === 'helpful' ? 'text-emerald-600 dark:text-emerald-400 font-bold' : ''
                          }`}
                        >
                          <ThumbsUp className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => handleFeedback(m.id, 'not_helpful')}
                          title="Not Helpful"
                          className={`p-0.5 rounded hover:text-rose-600 ${
                            m.feedback === 'not_helpful' ? 'text-rose-600 font-bold' : ''
                          }`}
                        >
                          <ThumbsDown className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                {m.sender === 'user' && (
                  <div className="w-7 h-7 rounded-lg bg-slate-800 dark:bg-slate-700 text-white flex items-center justify-center shrink-0 mt-0.5">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex gap-2.5 items-center text-slate-400 text-xs">
                <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl px-3.5 py-2 shadow-2xs flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                languageMode === 'roman_urdu'
                  ? 'Urdu ya English mein sawal poochein (e.g. fees kitni hai?)...'
                  : 'Ask in English or Roman Urdu (e.g. how to apply?)...'
              }
              className="flex-1 px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="p-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white rounded-xl shadow-xs transition-colors"
              aria-label="Send Message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
