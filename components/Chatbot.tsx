
import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader } from 'lucide-react';
import { ChatMessage } from '../types';
import { getChatbotResponse } from '../services/geminiService';

const Chatbot: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      text: "Hello! I'm Lumina, your AI mental health first-aid assistant. How are you feeling today? Remember, I'm here to offer support, not medical advice.",
      sender: 'ai',
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() === '' || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now(),
      text: input,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    
    const aiResponseText = await getChatbotResponse(input);
    
    const aiMessage: ChatMessage = {
        id: Date.now() + 1,
        text: aiResponseText,
        sender: 'ai',
        timestamp: new Date().toLocaleTimeString(),
    };
    setMessages((prev) => [...prev, aiMessage]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-xl shadow-md">
      <div className="p-4 border-b">
        <h1 className="text-xl font-bold text-brand-dark">AI First-Aid Support</h1>
        <p className="text-sm text-gray-500">A safe space to talk. Powered by Gemini.</p>
      </div>
      <div className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.sender === 'ai' && <div className="w-8 h-8 rounded-full bg-brand-primary flex items-center justify-center text-white"><Bot size={20} /></div>}
              <div className={`max-w-md p-3 rounded-xl ${msg.sender === 'user' ? 'bg-brand-primary text-white rounded-br-none' : 'bg-gray-200 text-brand-dark rounded-bl-none'}`}>
                <p className="text-sm">{msg.text}</p>
                <p className={`text-xs mt-1 ${msg.sender === 'user' ? 'text-blue-200' : 'text-gray-500'}`}>{msg.timestamp}</p>
              </div>
               {msg.sender === 'user' && <div className="w-8 h-8 rounded-full bg-brand-secondary flex items-center justify-center text-white"><User size={20} /></div>}
            </div>
          ))}
          {isLoading && (
             <div className="flex items-end gap-2 justify-start">
                 <div className="w-8 h-8 rounded-full bg-brand-primary flex items-center justify-center text-white"><Bot size={20} /></div>
                 <div className="max-w-md p-3 rounded-xl bg-gray-200 text-brand-dark rounded-bl-none flex items-center">
                    <Loader className="animate-spin" size={20}/>
                 </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>
      <div className="p-4 border-t">
        <form onSubmit={handleSendMessage} className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message here..."
            className="flex-1 p-3 border rounded-full focus:outline-none focus:ring-2 focus:ring-brand-primary"
            disabled={isLoading}
          />
          <button type="submit" className="bg-brand-primary text-white p-3 rounded-full hover:bg-brand-primary/90 disabled:bg-gray-400 transition-colors" disabled={isLoading}>
            <Send size={24} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chatbot;
