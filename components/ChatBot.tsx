/** @jsx React.createElement */
/** @jsxFrag React.Fragment */
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X } from 'lucide-react';
import { chatWithAI } from '../services/geminiService';
import { ChatMessage } from '../types';
import { backend } from '../services/mockBackend';

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', role: 'model', text: 'Welcome to Dolor Tech Nigeria! I can help you find the best solar systems or phones. How can I assist you?', timestamp: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', text: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    // Prepare context: Products + Policy Snippets
    const products = backend.getProducts().map(p => `PRODUCT: ${p.name} | Price: ₦${p.price.toLocaleString()} | Stock: ${p.stock} | Desc: ${p.description}`).join('\n');
    const policies = "RETURN POLICY: 30 days. WARRANTY: 3 years on systems. DELIVERY: Nationwide across Nigeria (Lagos, Abuja, PH, etc).";
    
    const context = `
      CATALOG DATA (Currency: Naira ₦):
      ${products}
      
      POLICIES:
      ${policies}
    `;

    // Updated System Prompt per Governance Rules
    const governancePrompt = `
      You are an Enterprise AI Sales & Support Agent for Dolor Tech Nigeria.
      
      GOVERNANCE RULES (STRICT):
      1. Answer ONLY using the CATALOG DATA and POLICIES provided.
      2. If info is missing, say: "I don't have that exact detail, but I can recommend our best selling alternatives."
      3. Currency is Nigerian Naira (₦).
      4. Intent: CLOSE THE SALE. Emphasize quality and warranty.
      5. Context: We solve power issues in Nigeria.
      
      User Input: ${input}
    `;
    
    const responseText = await chatWithAI(governancePrompt, context);
    
    const aiMsg: ChatMessage = { id: (Date.now() + 1).toString(), role: 'model', text: responseText || "I apologize, I cannot answer that right now.", timestamp: new Date() };
    setMessages(prev => [...prev, aiMsg]);
    setLoading(false);
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition-transform hover:scale-110"
        title="Chat with AI"
      >
        <MessageSquare size={24} />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 h-[500px] bg-gray-900 border border-gray-800 rounded-xl shadow-2xl flex flex-col z-50 overflow-hidden font-sans animate-fade-in-up">
      <div className="bg-gray-800 p-4 flex justify-between items-center border-b border-gray-700">
        <div className="flex items-center gap-2">
           <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
           <span className="font-semibold text-white">Dolor Assistant (NG)</span>
        </div>
        <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-black/50" ref={scrollRef}>
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-3 rounded-lg text-sm ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-200'}`}>
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-800 p-3 rounded-lg text-sm text-gray-400">Thinking...</div>
          </div>
        )}
      </div>

      <div className="p-4 bg-gray-800 border-t border-gray-700">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your message..."
            className="flex-1 bg-gray-900 border border-gray-700 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 text-sm"
          />
          <button 
            onClick={handleSend}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg disabled:opacity-50"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;