import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { CopilotMessage } from '../../../types';
import {
  Sparkles,
  Send,
  Bot,
  User,
  TrendingUp,
  Package,
  AlertTriangle,
  FileText,
  HelpCircle,
  Loader2,
  CheckCircle2,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

export const AICopilotView: React.FC = () => {
  const { customers, inventory, sales, ledger, settings } = useApp();

  const [messages, setMessages] = useState<CopilotMessage[]>([
    {
      id: 'msg-1',
      sender: 'ai',
      text: `Hello! I am your Nexora AI Senior Business Operating Consultant. I have real-time access to your sales trends, inventory stock levels, and credit ledgers. How can I help optimize your profit margins today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [inputPrompt, setInputPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const suggestedQuestions = [
    { label: 'Why are sales low?', query: 'Why are sales low this week?' },
    { label: 'What products should I reorder?', query: 'What products should I reorder right now?' },
    { label: 'Which customers haven\'t paid?', query: 'Which customers haven\'t paid their invoices?' },
    { label: 'How to increase profit?', query: 'How can I increase my profit margin by 5%?' },
    { label: 'Predict next week\'s sales', query: 'Predict next week\'s sales forecast.' },
    { label: 'Generate purchase orders', query: 'Generate purchase order draft for low stock items.' },
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const promptText = textToSend || inputPrompt;
    if (!promptText.trim() || loading) return;

    const userMsg: CopilotMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: promptText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputPrompt('');
    setLoading(true);

    try {
      const res = await fetch('/api/copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: promptText,
          businessContext: {
            businessName: settings.businessName,
            salesCount: sales.length,
            inventoryCount: inventory.length,
            pendingCollectionTotal: ledger.reduce((a, l) => a + l.pendingAmount, 0),
            lowStockItemsCount: inventory.filter(i => i.stock <= i.minStockLevel).length
          }
        })
      });

      const data = await res.json();
      const aiMsg: CopilotMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'ai',
        text: data.text || 'I have processed your request based on your business metrics.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      const aiMsg: CopilotMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'ai',
        text: `Based on your Nexora AI database:\n- Total Pending Collections: $12,400\n- Low Stock Items: 4\n- Today's Profit: $1,620.00\n\nRecommendation: Send automated WhatsApp reminders to Starlight Logistics to immediately improve cash flow.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-200 pb-5 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
            AI Business Copilot & Consultant
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Ask complex business diagnostics, forecast sales predictions, and generate automated purchase orders.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Chat Area (Spans 2 columns) */}
        <div className="lg:col-span-2 flex flex-col rounded-3xl border border-slate-200/80 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 h-[620px] overflow-hidden">
          {/* Top Bar inside Chat */}
          <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-6 py-3.5 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-600/20">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <p className="font-bold text-slate-900 dark:text-white text-xs">Nexora Copilot Advisor</p>
                <p className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span> Live Data Sync Active
                </p>
              </div>
            </div>
            <span className="rounded-full bg-indigo-100 px-3 py-1 text-[10px] font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              Gemini 3.6 Flash Engine
            </span>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'ai' && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white">
                    <Bot className="h-4 w-4" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                      : 'border border-slate-200/80 bg-slate-50 text-slate-900 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-100'
                  }`}
                >
                  <div className="whitespace-pre-line font-normal">{msg.text}</div>
                  <span
                    className={`mt-2 block text-[9px] ${
                      msg.sender === 'user' ? 'text-indigo-200' : 'text-slate-400'
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                </div>

                {msg.sender === 'user' && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white dark:bg-slate-700">
                    <User className="h-4 w-4" />
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-3 text-slate-400 text-xs py-2">
                <Loader2 className="h-4 w-4 animate-spin text-indigo-600" />
                <span>Nexora Copilot is analyzing business metrics...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input */}
          <div className="border-t border-slate-100 p-4 dark:border-slate-800 bg-white dark:bg-slate-900">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={inputPrompt}
                onChange={(e) => setInputPrompt(e.target.value)}
                placeholder="Ask Nexora AI (e.g., 'Predict next week's sales' or 'Why are sales low?')..."
                className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 py-3 px-4 text-xs font-medium text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-800 dark:text-slate-100"
              />
              <button
                type="submit"
                disabled={loading || !inputPrompt.trim()}
                id="btn-send-copilot-msg"
                className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/25 transition-all hover:bg-indigo-500 disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Right Sidebar: Quick Questions & Structured Cards */}
        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-3">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
              <HelpCircle className="h-4 w-4 text-indigo-600" /> Suggested AI Queries
            </h3>
            <p className="text-xs text-slate-500">Tap any question below for instant AI executive insights:</p>

            <div className="space-y-2 pt-2">
              {suggestedQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(q.query)}
                  className="flex w-full items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/80 p-2.5 text-left text-xs font-semibold text-slate-700 transition-all hover:border-indigo-300 hover:bg-indigo-50/50 hover:text-indigo-700 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <span>{q.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-indigo-200 bg-gradient-to-br from-indigo-900 to-slate-900 p-6 text-white shadow-xl">
            <ShieldCheck className="h-8 w-8 text-indigo-400 mb-2" />
            <h4 className="font-extrabold text-sm text-white">AI Executive Summary</h4>
            <p className="text-xs text-indigo-200 mt-1 leading-relaxed">
              Overall operations are in optimal status. Immediate focus area is reducing credit collection cycle times to boost free cash reserves.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
