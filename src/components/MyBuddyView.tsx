import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, Sparkles, User, Lightbulb, HelpCircle, ArrowRight } from 'lucide-react';
import { BuddyMessage, UserProfile } from '../types';
import { sounds } from '../utils/audio';

interface MyBuddyViewProps {
  user: UserProfile;
  messages: BuddyMessage[];
  onSendMessage: (text: string) => void;
  onNavigateTab: (tab: any) => void;
}

const KNOWLEDGE_BASE: Record<string, string> = {
  split:
    "Here is the golden rule for Indian teens: The 50-30-20 rule! 🎯\n• 50% Need: Essentials like your bus/metro card, school canteen, stationery.\n• 30% Wants: Fun stuff like boba tea, gaming passes, weekend movies with friends.\n• 20% Save: Drops directly into your Gullak! Pay your Gullak before anything else.",
  headphones:
    "Great question! 🎧 If you use headphones daily for studying, online classes, and chill music, they give huge value. Check your Gullak: if you're already 60%+ towards them, keep saving! A great tip: wait 24 hours before buying to make sure it's genuine.",
  sneakers:
    "Sneakers look awesome, but ask yourself the Samosa vs Sneakers test! 👟 If your current shoes are torn, it's a Need. If you just want limited edition drip, it's a 30% Want. Put it as a Gullak goal and save ₹100/week so you get them with zero guilt!",
  starbucks:
    "Let's be real: thirst is a Need, but a ₹350 caramel frappuccino is 100% a Want! 🧋 That single drink equals 7 days of school snacks or 35% of a ₹1,000 headphones goal! Have it once a month as a reward, not every week.",
  compounding:
    "Compounding is pure magic! ✨ If you drop just ₹20 every single day into a savings fund at 10% interest:\n• In 1 year: ₹7,700+\n• In 5 years: ₹48,000+\n• In 10 years: ₹1,28,000+!\nYou deposited only a fraction—the rest is interest on top of interest.",
  streak:
    "Your streak represents habit power! 🚀 Saving even ₹10 daily trains your subconscious mind to prioritize your future self over impulse traps.",
};

export const MyBuddyView: React.FC<MyBuddyViewProps> = ({
  user,
  messages,
  onSendMessage,
  onNavigateTab,
}) => {
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    'How does 50-30-20 split work?',
    'Is Starbucks / boba a need or a want?',
    'What happens if I save ₹20 every day?',
    'Should I buy headphones or sneakers?',
    'How do I avoid impulse online shopping?',
  ];

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    sounds.playTap();
    onSendMessage(text);
    setInputText('');

    // Buddy Smart Simulation Response
    setIsTyping(true);
    setTimeout(() => {
      sounds.playSuccess();
      setIsTyping(false);

      const lower = text.toLowerCase();
      let reply =
        "That's a smart thought! Remember, money isn't about hoarding every rupee—it's about spending mindfully on what you truly love while keeping your future protected in your Gullak. What goal are you currently saving for?";

      if (lower.includes('50') || lower.includes('split') || lower.includes('rule')) {
        reply = KNOWLEDGE_BASE.split;
      } else if (lower.includes('headphone')) {
        reply = KNOWLEDGE_BASE.headphones;
      } else if (lower.includes('sneaker') || lower.includes('shoe')) {
        reply = KNOWLEDGE_BASE.sneakers;
      } else if (lower.includes('starbucks') || lower.includes('boba') || lower.includes('coffee') || lower.includes('need or want')) {
        reply = KNOWLEDGE_BASE.starbucks;
      } else if (lower.includes('20') || lower.includes('compound') || lower.includes('every day')) {
        reply = KNOWLEDGE_BASE.compounding;
      } else if (lower.includes('impulse') || lower.includes('shopping')) {
        reply =
          "Use the 24-Hour Rule! ⏳ When you see something you want to impulse buy online at night, add it to a wishlist and sleep on it. If you still want it 24 hours later and it fits your budget, go for it!";
      }

      onSendMessage(reply);
    }, 800);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] pb-20">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-purple-100">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#6C5CE7] to-[#88D9C0] flex items-center justify-center text-2xl shadow-sm shadow-purple-900/10">
            🐷
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="text-base font-bold text-slate-900 font-display">
                Gullak Buddy
              </h1>
              <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 px-1.5 py-0.2 rounded-full border border-emerald-200">
                Online
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium">
              Your teen financial mentor & advisor
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigateTab('learning')}
          className="text-xs font-bold text-[#6C5CE7] hover:underline flex items-center gap-1 bg-purple-50 px-2.5 py-1.5 rounded-xl border border-purple-100"
        >
          <span>Lessons</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto py-4 space-y-3.5 no-scrollbar">
        {/* Intro Card */}
        <div className="p-3.5 rounded-3xl bg-gradient-to-br from-purple-50 via-indigo-50/60 to-emerald-50 border border-purple-100/80 shadow-2xs space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-purple-900">
            <Sparkles className="w-4 h-4 text-[#6C5CE7]" />
            <span>Ask me anything in plain English or Hinglish!</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            I can calculate your savings timeline, test if an item is a need or a want, or show you how to split your pocket money.
          </p>
        </div>

        {messages.map((msg, i) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id || i}
              className={`flex items-start gap-2.5 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm shrink-0 ${
                  isUser
                    ? 'bg-purple-100 text-purple-900'
                    : 'bg-gradient-to-tr from-[#6C5CE7] to-[#88D9C0] text-white shadow-2xs'
                }`}
              >
                {isUser ? user.avatar || '👧' : '🐷'}
              </div>

              <div
                className={`max-w-[82%] p-3.5 rounded-3xl text-xs leading-relaxed shadow-2xs whitespace-pre-line ${
                  isUser
                    ? 'bg-[#6C5CE7] text-white rounded-tr-xs'
                    : 'bg-white text-slate-800 border border-slate-200/90 rounded-tl-xs'
                }`}
              >
                <p>{msg.text}</p>
                <span
                  className={`text-[9px] mt-1 block ${
                    isUser ? 'text-purple-200 text-right' : 'text-slate-400'
                  }`}
                >
                  {msg.timestamp || 'Just now'}
                </span>
              </div>
            </div>
          );
        })}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex items-center gap-2 text-xs text-slate-400 pl-10">
            <div className="w-2 h-2 rounded-full bg-[#6C5CE7] animate-bounce" />
            <div className="w-2 h-2 rounded-full bg-[#88D9C0] animate-bounce [animation-delay:0.2s]" />
            <div className="w-2 h-2 rounded-full bg-[#E6A740] animate-bounce [animation-delay:0.4s]" />
            <span className="text-[11px] text-slate-500">Gullak Buddy is typing...</span>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Quick Prompts */}
      <div className="flex items-center gap-1.5 overflow-x-auto py-1.5 no-scrollbar">
        {quickPrompts.map((prompt, i) => (
          <button
            key={i}
            type="button"
            onClick={() => handleSend(prompt)}
            className="shrink-0 px-3 py-1 rounded-full bg-purple-50 hover:bg-purple-100 text-purple-800 border border-purple-200 text-[11px] font-semibold transition-all"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend(inputText);
        }}
        className="relative flex items-center gap-2 pt-1"
      >
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Ask Gullak Buddy a money question..."
          className="flex-1 px-4 py-3 rounded-2xl bg-white border border-slate-200 text-xs font-medium text-slate-900 focus:border-[#6C5CE7] focus:ring-2 focus:ring-purple-100 shadow-2xs outline-none"
        />
        <button
          type="submit"
          disabled={!inputText.trim()}
          className="w-11 h-11 rounded-2xl bg-[#6C5CE7] hover:bg-purple-700 disabled:opacity-40 text-white flex items-center justify-center shadow-xs transition-all shrink-0"
        >
          <Send className="w-4 h-4 ml-0.5" />
        </button>
      </form>
    </div>
  );
};
