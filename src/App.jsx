import React, { useState } from 'react';
import { MessageSquare, Upload, FileText, Send, Layout, Search } from 'lucide-react';
import axios from 'axios';

function App() {
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Hello Saurabh! I am DeepRead AI. Ask any questions related to the PDFs you have uploaded.' }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async () => {
    if (!input.trim()) return;
    
    const userMsg = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      // Backend call (Ensure your .NET API is running)
      const res = await axios.get(`https://localhost:7199/api/Chat/ask?question=${input}`);
      setMessages(prev => [...prev, { role: 'ai', text: res.data.answer }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', text: "Bhai, backend se connect nahi ho pa raha. Check karo API run ho rahi hai?" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-200 overflow-hidden">
      
      {/* SIDEBAR */}
      <aside className="w-72 bg-slate-900 border-r border-slate-800 flex flex-col">
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="bg-sky-500 p-2 rounded-lg">
            <Layout size={20} className="text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight text-white">DeepRead AI</span>
        </div>

        <div className="flex-1 p-4 overflow-y-auto">
          <p className="text-xs font-bold text-slate-500 uppercase mb-4 px-2">Knowledge Base</p>
          <div className="space-y-2">
            {/* Sample PDF Entry */}
            <div className="flex items-center gap-3 p-3 bg-slate-800/50 border border-slate-700 rounded-xl cursor-pointer hover:bg-slate-800 transition-all">
              <FileText size={18} className="text-sky-400" />
              <div className="overflow-hidden">
                <p className="text-sm font-medium truncate">Saurabh-Mishra-Resume.pdf</p>
                <p className="text-[10px] text-slate-500">350 KB • Vectorized</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4">
          <button className="w-full flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-500 text-white py-3 rounded-xl font-semibold transition-all shadow-lg shadow-sky-900/20">
            <Upload size={18} /> New Document
          </button>
        </div>
      </aside>

      {/* CHAT MAIN SECTION */}
      <main className="flex-1 flex flex-col relative">
        {/* Header */}
        <header className="h-16 border-b border-slate-800 bg-slate-950/50 backdrop-blur-md flex items-center px-8 justify-between">
          <h2 className="font-semibold text-slate-300 italic">Chatting with Saurabh Memory</h2>
          <div className="flex items-center gap-4">
             <Search size={18} className="text-slate-500" />
             <div className="w-8 h-8 bg-sky-500 rounded-full flex items-center justify-center font-bold text-xs">SM</div>
          </div>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-8 space-y-6">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex gap-3 max-w-[70%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center ${msg.role === 'user' ? 'bg-sky-500' : 'bg-slate-800 border border-slate-700'}`}>
                  {msg.role === 'user' ? 'S' : <MessageSquare size={16} />}
                </div>
                <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${msg.role === 'user' ? 'bg-sky-600 text-white rounded-tr-none' : 'bg-slate-900 border border-slate-800 rounded-tl-none'}`}>
                  {msg.text}
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-3 animate-pulse">
              <div className="w-8 h-8 bg-slate-800 rounded-lg"></div>
              <div className="h-10 w-48 bg-slate-800 rounded-2xl"></div>
            </div>
          )}
        </div>

        {/* Input area */}
        <div className="p-6 bg-gradient-to-t from-slate-950 via-slate-950 to-transparent">
          <div className="max-w-4xl mx-auto flex gap-4 bg-slate-900 border border-slate-800 p-2 rounded-2xl shadow-2xl focus-within:border-sky-500 transition-all">
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask anything about your documents..."
              className="flex-1 bg-transparent border-none focus:ring-0 px-4 text-sm"
            />
            <button 
              onClick={handleSendMessage}
              className="bg-sky-500 hover:bg-sky-400 p-3 rounded-xl transition-colors shadow-lg shadow-sky-500/20"
            >
              <Send size={18} className="text-white" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;