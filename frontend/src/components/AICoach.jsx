import React, { useState } from 'react';
import { Bot, Send, Sparkles, User, Loader2 } from 'lucide-react';
import { askAICoach } from '../services/api';

export default function AICoach({ userGoals }) {
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: `Hello Alex! 👋 I'm your AI Dietitian and Nutrition Coach. I can analyze your daily intake, help you hit your ${userGoals?.protein || 140}g protein goal, or craft meal plans for you. What's on your mind today?`
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const samplePrompts = [
    "How can I easily hit 140g protein daily?",
    "What is the ideal post-workout recovery meal?",
    "Should I cut carbs or fats for weight loss?",
    "Suggest a high protein breakfast under 400 kcal"
  ];

  const handleSend = async (textToSend) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const newMessages = [...messages, { sender: 'user', text: query }];
    setMessages(newMessages);
    if (!textToSend) setInput('');
    setIsLoading(true);

    try {
      const response = await askAICoach(query, userGoals);
      setMessages([...newMessages, { sender: 'ai', text: response.reply || response }]);
    } catch (err) {
      setMessages([...newMessages, { sender: 'ai', text: 'Sorry, I hit a temporary network error. Please try asking again!' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="text-center space-y-1">
        <div className="inline-flex items-center gap-1.5 bg-teal-500/10 text-teal-400 border border-teal-500/20 px-3 py-1 rounded-full text-xs font-bold">
          <Bot className="w-4 h-4 text-emerald-400" /> AI Dietitian Assistant
        </div>
        <h2 className="text-2xl font-black text-white">Ask Your AI Nutrition Coach</h2>
        <p className="text-xs text-slate-400">Personalized dietary guidance, macro calculations, and meal advice</p>
      </div>

      {/* Suggested prompts */}
      <div className="flex flex-wrap gap-2 justify-center">
        {samplePrompts.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(prompt)}
            className="text-xs bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 hover:border-emerald-500/30 px-3 py-1.5 rounded-full transition flex items-center gap-1"
          >
            <Sparkles className="w-3 h-3 text-emerald-400" />
            {prompt}
          </button>
        ))}
      </div>

      {/* Chat Messages Box */}
      <div className="glass-card rounded-3xl border border-slate-800 overflow-hidden flex flex-col h-[460px]">
        
        {/* Messages Scrollable Area */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex items-start space-x-3 ${msg.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}
            >
              <div
                className={`h-8 w-8 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${
                  msg.sender === 'user'
                    ? 'bg-emerald-500 text-slate-950 shadow-md'
                    : 'bg-slate-800 border border-slate-700 text-emerald-400'
                }`}
              >
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div
                className={`max-w-md p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-emerald-500 text-slate-950 font-semibold rounded-tr-none'
                    : 'bg-slate-900/90 border border-slate-800 text-slate-200 rounded-tl-none'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center space-x-3">
              <div className="h-8 w-8 rounded-xl bg-slate-800 border border-slate-700 text-emerald-400 flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-slate-900 border border-slate-800 text-slate-400 p-3 rounded-2xl rounded-tl-none text-xs flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-emerald-400" />
                Thinking...
              </div>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-slate-900/90 border-t border-slate-800">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask anything about foods, macros, or nutrition..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-slate-950 border border-slate-700 rounded-2xl px-4 py-3 text-xs sm:text-sm text-slate-100 focus:outline-none focus:border-emerald-500"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 p-3 rounded-2xl font-bold transition disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}
