'use client';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, Minimize2 } from 'lucide-react';
import { useTheme } from '../../lib/ThemeContext';
import { cn } from '../../lib/utils';

const quickQuestions = [
  "What services do you offer?",
  "How can I get a quote?",
  "Do you offer SEO services?",
  "How long does it take?"
];

const botResponses: Record<string, string> = {
  "What services do you offer?": "We offer SEO Services, Social Media Marketing, Website Design, Performance Marketing, AI Chatbots, and Advertising. Our digital marketing solutions help businesses grow online.",
  "How can I get a quote?": "You can get a free quote by clicking 'Get Quote' in the navigation or filling out our contact form. We'll respond within 24 hours!",
  "Do you offer SEO services?": "Yes! We offer comprehensive SEO services including On-Page SEO, Off-Page SEO, Technical SEO, and Local SEO to help your business rank higher on Google.",
  "How long does it take?": "Project timelines vary based on scope. Typically: Website Design (2-4 weeks), SEO (3-6 months for results), Social Media (ongoing).",
  "default": "Thank you for your interest in Graphikardia! For more details, please visit our Services page or contact us directly. We'd love to help grow your business!"
};

export function ChatWidget() {
  const { isDark } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string }[]>([
    { role: 'bot', text: "Hi! I'm Graphikard's AI assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState('');
  const messagesEnd = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEnd.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');

    setTimeout(() => {
      const response = botResponses[userMsg] || botResponses["default"];
      setMessages(prev => [...prev, { role: 'bot', text: response }]);
    }, 500);
  };

  const handleQuickQuestion = (q: string) => {
    setMessages(prev => [...prev, { role: 'user', text: q }]);
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'bot', text: botResponses[q] || botResponses["default"] }]);
    }, 500);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9999]">
      <AnimatePresence>
        {isOpen && !isMinimized && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className={cn(
              "absolute bottom-16 right-0 w-[350px] h-[450px] rounded-2xl shadow-2xl flex flex-col overflow-hidden",
              isDark ? "bg-zinc-900 border border-white/10" : "bg-white border border-gray-100"
            )}
          >
            {/* Header */}
            <div className={cn("px-5 py-4 flex items-center justify-between border-b", isDark ? "border-white/10" : "border-gray-100")}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#DC143C] rounded-full flex items-center justify-center">
                  <Bot size={20} className="text-white" />
                </div>
                <div>
                  <p className={cn("font-semibold", isDark ? "text-white" : "text-gray-900")}>Graphikardia AI</p>
                  <p className={cn("text-xs", isDark ? "text-white/50" : "text-gray-500")}>Online now</p>
                </div>
              </div>
              <button onClick={() => setIsMinimized(true)} className={cn("p-2 rounded-lg", isDark ? "hover:bg-white/10" : "hover:bg-gray-100")}>
                <Minimize2 size={16} className={isDark ? "text-white/60" : "text-gray-400"} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn("flex", msg.role === 'user' ? "justify-end" : "justify-start")}
                >
                  <div className={cn(
                    "max-w-[80%] px-4 py-2 rounded-2xl text-sm",
                    msg.role === 'user' 
                      ? "bg-[#DC143C] text-white rounded-br-md" 
                      : isDark 
                        ? "bg-white/10 text-white rounded-bl-md" 
                        : "bg-gray-100 text-gray-800 rounded-bl-md"
                  )}>
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEnd} />
            </div>

            {/* Quick Questions */}
            {messages.length <= 2 && (
              <div className="px-4 pb-2 flex flex-wrap gap-2">
                {quickQuestions.map((q) => (
                  <button
                    key={q}
                    onClick={() => handleQuickQuestion(q)}
                    className={cn(
                      "text-xs px-3 py-1.5 rounded-full transition-colors",
                      isDark ? "bg-white/10 text-white/70 hover:bg-white/20" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    )}
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className={cn("p-4 border-t flex gap-2", isDark ? "border-white/10" : "border-gray-100")}>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your message..."
                className={cn(
                  "flex-1 px-4 py-2 rounded-xl text-sm outline-none",
                  isDark ? "bg-white/10 text-white placeholder:text-white/40" : "bg-gray-100 text-gray-800 placeholder:text-gray-400"
                )}
              />
              <button
                onClick={handleSend}
                className="w-10 h-10 bg-[#DC143C] rounded-xl flex items-center justify-center hover:bg-[#B01030] transition-colors"
              >
                <Send size={16} className="text-white" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        onClick={() => { setIsOpen(!isOpen); setIsMinimized(false); }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={cn(
          "w-14 h-14 rounded-full shadow-xl flex items-center justify-center",
          isOpen ? "bg-gray-500" : "bg-[#DC143C] hover:bg-[#B01030]"
        )}
      >
        {isOpen ? (
          <X size={24} className="text-white" />
        ) : (
          <MessageCircle size={24} className="text-white" />
        )}
      </motion.button>
    </div>
  );
}
