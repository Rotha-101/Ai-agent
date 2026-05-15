import React, { useState, useEffect, useRef } from 'react';
import { Bot, Send, Settings2, Key, Cpu, Sparkles, Loader2, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { GoogleGenAI } from "@google/genai";
import Markdown from 'react-markdown';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export function AIAgent() {
  const [provider, setProvider] = useState<'gemini' | 'chatgpt' | 'claude'>('gemini');
  const [apiKey, setApiKey] = useState('');
  const [connectionStatus, setConnectionStatus] = useState<'disconnected' | 'connecting' | 'connected' | 'error'>('disconnected');
  const [systemInstructions, setSystemInstructions] = useState('You are a helpful AI assistant analyzing telemetry and grid data.');
  
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Connection established. Ready to analyze data.' }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleConnect = async () => {
      setConnectionStatus('connecting');
      try {
          if (provider === 'gemini') {
              const ai = new GoogleGenAI({ apiKey: apiKey || process.env.GEMINI_API_KEY });
              // Simple test to see if the key is valid by fetching the model
              await ai.models.generateContent({
                  model: 'gemini-2.5-flash',
                  contents: [{ role: 'user', parts: [{ text: 'Hello' }] }]
              });
              setConnectionStatus('connected');
              setMessages(prev => [...prev, { role: 'assistant', content: `Successfully connected to GEMINI API.` }]);
          } else {
              // Mock success for others since we don't have SDKs installed
              setTimeout(() => {
                  setConnectionStatus('connected');
                  setMessages(prev => [...prev, { role: 'assistant', content: `Mock connected to ${provider.toUpperCase()} API.` }]);
              }, 1000);
          }
      } catch (err) {
          console.error("Connection error:", err);
          setConnectionStatus('error');
          setMessages(prev => [...prev, { role: 'assistant', content: `Failed to connect to ${provider.toUpperCase()} API. Please check your API key.` }]);
      }
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;
    
    const newUserMessage: Message = { role: 'user', content: inputMessage.trim() };
    setMessages(prev => [...prev, newUserMessage]);
    setInputMessage('');
    setIsLoading(true);
    
    try {
      if (provider === 'gemini') {
        const ai = new GoogleGenAI({ apiKey: apiKey || process.env.GEMINI_API_KEY });
        const chat = ai.chats.create({
          model: 'gemini-2.5-flash',
          config: {
            systemInstruction: systemInstructions
          }
        });
        
        // Filter out initial welcome message and ensure alternate turns
        const apiMessages = messages.filter(m => m.content !== 'Connection established. Ready to analyze data.');
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: apiMessages.concat(newUserMessage).map(msg => ({
                role: msg.role === 'assistant' ? 'model' : 'user',
                parts: [{text: msg.content}]
            })),
            config: {
                systemInstruction: systemInstructions
            }
        });
        
        if (response.text !== undefined) {
           setMessages(prev => [...prev, { role: 'assistant', content: response.text as string }]);
        } else {
           setMessages(prev => [...prev, { role: 'assistant', content: "An error occurred fetching response." }]);
        }

      } else {
        // Fallback for demo for other APIs since we don't have their SDKs installed
        setTimeout(() => {
          setMessages(prev => [...prev, { 
            role: 'assistant', 
            content: `Connected to ${provider.toUpperCase()} API. (Note: Only Gemini has full SDK integration in this demo, but the fetch logic for ${provider} can be enabled here.)` 
          }]);
          setIsLoading(false);
        }, 1500);
        return;
      }
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', content: `Error communicating with ${provider.toUpperCase()} API. Check your API key.` }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="flex-1 min-h-0 bg-panel border border-border-v rounded-sm flex flex-col lg:flex-row relative overflow-hidden">
      
      {/* Settings Panel */}
      <div className="w-full lg:w-80 flex flex-col bg-background/50 border-r border-border-v shrink-0 h-48 lg:h-auto overflow-hidden">
        <div className="px-3 py-2 border-b border-border-v flex items-center justify-between bg-surface/50 shrink-0">
          <div className="font-bold text-[11px] uppercase tracking-wider flex items-center gap-2">
            <Settings2 size={14} className="text-accent-blue" />
            Agent Configuration
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 text-[12px]">
          <div className="space-y-1.5">
            <label className="font-medium text-foreground/80 flex items-center gap-1.5"><Cpu size={13} /> LLM Provider</label>
            <div className="grid grid-cols-3 gap-2">
               <button 
                 onClick={() => setProvider('gemini')}
                 className={cn("py-1.5 rounded border transition-colors flex items-center justify-center gap-1", provider === 'gemini' ? "bg-accent-blue/10 border-accent-blue/50 text-accent-blue" : "bg-foreground/5 border-foreground/10 text-foreground/60 hover:text-foreground")}
               >
                 Gemini
               </button>
               <button 
                 onClick={() => setProvider('chatgpt')}
                 className={cn("py-1.5 rounded border transition-colors flex items-center justify-center gap-1", provider === 'chatgpt' ? "bg-green-500/10 border-green-500/50 text-green-500" : "bg-foreground/5 border-foreground/10 text-foreground/60 hover:text-foreground")}
               >
                 ChatGPT
               </button>
               <button 
                 onClick={() => setProvider('claude')}
                 className={cn("py-1.5 rounded border transition-colors flex items-center justify-center gap-1", provider === 'claude' ? "bg-orange-500/10 border-orange-500/50 text-orange-500" : "bg-foreground/5 border-foreground/10 text-foreground/60 hover:text-foreground")}
               >
                 Claude
               </button>
            </div>
          </div>
          
          <div className="space-y-1.5">
            <label className="font-medium text-foreground/80 flex items-center justify-between">
               <div className="flex items-center gap-1.5"><Key size={13} /> API Key (Optional)</div>
               <div className="flex items-center gap-1">
                 {connectionStatus === 'connected' && <span className="flex h-2 w-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]"></span>}
                 {connectionStatus === 'error' && <span className="flex h-2 w-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]"></span>}
                 {connectionStatus === 'connecting' && <span className="flex h-2 w-2 rounded-full bg-yellow-500 animate-pulse"></span>}
                 {connectionStatus === 'disconnected' && <span className="flex h-2 w-2 rounded-full bg-foreground/20"></span>}
               </div>
            </label>
            <div className="flex gap-2">
              <input 
                type="password" 
                value={apiKey}
                onChange={(e) => {
                  setApiKey(e.target.value);
                  setConnectionStatus('disconnected');
                }}
                placeholder="Leave blank to use default..."
                className="flex-1 h-8 bg-surface/50 border border-foreground/10 rounded px-2 text-[11px] font-mono focus:outline-none focus:border-accent-blue/50 transition-colors min-w-0"
              />
              <button 
                onClick={handleConnect}
                disabled={connectionStatus === 'connecting'}
                className="h-8 px-3 bg-accent-blue/10 border border-accent-blue/30 text-accent-blue hover:bg-accent-blue hover:text-white rounded text-[11px] font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
              >
                {connectionStatus === 'connecting' ? 'Connecting...' : 'Connect'}
              </button>
            </div>
          </div>

          <div className="space-y-1.5 flex-1 flex flex-col min-h-[100px]">
            <label className="font-medium text-foreground/80 flex items-center gap-1.5"><Sparkles size={13} /> System Instructions</label>
            <textarea 
              value={systemInstructions}
              onChange={(e) => setSystemInstructions(e.target.value)}
              className="w-full flex-1 bg-surface/50 border border-foreground/10 rounded p-2 text-[11px] font-mono focus:outline-none focus:border-accent-blue/50 transition-colors resize-none"
            />
          </div>
        </div>
      </div>
      
      {/* Chat Interface */}
      <div className="flex-1 flex flex-col bg-background shadow-inner relative min-w-0">
        <div className="px-3 py-2 flex items-center justify-between border-b border-border-v bg-surface/50 shrink-0">
          <div className="font-bold text-[11px] uppercase tracking-wider flex items-center gap-2">
            <Bot size={14} className={cn(provider === 'gemini' ? "text-accent-blue" : provider === 'chatgpt' ? "text-green-500" : "text-orange-500")} />
            AI Analytical Assistant <span className="opacity-50">({provider.toUpperCase()})</span>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-6 w-full max-w-4xl mx-auto">
          {messages.map((msg, idx) => (
            <div key={idx} className={cn("flex gap-4 w-full", msg.role === 'user' ? "flex-row-reverse" : "flex-row")}>
              <div className="shrink-0 h-8 w-8 rounded-full flex items-center justify-center border border-border-v" style={{ backgroundColor: msg.role === 'user' ? 'rgba(var(--foreground-rgb), 0.05)' : msg.role === 'assistant' && provider === 'gemini' ? 'rgba(0,163,255,0.1)' : msg.role === 'assistant' && provider === 'chatgpt' ? 'rgba(34,197,94,0.1)' : 'rgba(249,115,22,0.1)' }}>
                {msg.role === 'user' ? <User size={14} className="text-foreground/60" /> : <Bot size={14} className={cn(provider === 'gemini' ? "text-accent-blue" : provider === 'chatgpt' ? "text-green-500" : "text-orange-500")} />}
              </div>
              <div className={cn("flex flex-col gap-1 max-w-[80%]", msg.role === 'user' ? "items-end" : "items-start")}>
                <span className="text-[10px] text-foreground/40 font-mono font-medium tracking-wide">
                  {msg.role === 'user' ? 'YOU' : provider.toUpperCase()}
                </span>
                <div className={cn("px-4 py-3 rounded-2xl text-[13px] leading-relaxed", msg.role === 'user' ? "bg-surface border border-border-v/50 text-foreground/90 rounded-tr-sm" : "bg-transparent text-foreground w-full")}>
                  {msg.role === 'user' ? (
                    msg.content
                  ) : (
                    <div className="markdown-body">
                      <Markdown>{msg.content}</Markdown>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-4 w-full">
               <div className="shrink-0 h-8 w-8 rounded-full flex items-center justify-center border border-border-v" style={{ backgroundColor: provider === 'gemini' ? 'rgba(0,163,255,0.1)' : provider === 'chatgpt' ? 'rgba(34,197,94,0.1)' : 'rgba(249,115,22,0.1)' }}>
                  <Bot size={14} className={cn(provider === 'gemini' ? "text-accent-blue" : provider === 'chatgpt' ? "text-green-500" : "text-orange-500")} />
               </div>
               <div className="flex items-center text-foreground/50 gap-2 px-2 h-8">
                 <Loader2 size={12} className="animate-spin" />
                 <span className="text-[11px] font-mono animate-pulse">Generating response...</span>
               </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        
        {/* Input Area */}
        <div className="p-4 border-t border-border-v bg-background shrink-0 flex justify-center w-full">
           <div className="w-full max-w-4xl relative">
              <textarea
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
                placeholder="Ask about grid stability, cycle calculations, or analysis..."
                className="w-full min-h-[56px] max-h-32 bg-surface/50 border border-border-v rounded-xl pl-4 pr-12 py-3 text-[13px] focus:outline-none focus:border-accent-blue/50 focus:ring-1 focus:ring-accent-blue/20 transition-all resize-none scrollbar-thin"
                rows={1}
              />
              <button 
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isLoading}
                className="absolute right-2 top-2 h-10 w-10 flex items-center justify-center rounded-lg bg-accent-blue/10 text-accent-blue hover:bg-accent-blue hover:text-white disabled:opacity-30 disabled:hover:bg-accent-blue/10 disabled:hover:text-accent-blue transition-colors group"
              >
                <Send size={16} className="group-hover:scale-110 transition-transform" />
              </button>
           </div>
        </div>
      </div>
    </section>
  );
}
