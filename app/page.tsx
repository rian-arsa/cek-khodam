'use client';

import { useState } from 'react';
import { checkKhodam, KhodamResult } from '@/lib/khodam';
import ResultCard from '@/components/ResultCard';

const LOADING_MESSAGES = [
  "Mengirim sinyal ke semesta...",
  "Mendengarkan bisikan gaib...",
  "Merasakan auramu...",
  "Menyelami batin...",
  "Membuka tabir misteri..."
];

export default function Home() {
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<KhodamResult | null>(null);
  const [loadingMsg, setLoadingMsg] = useState(LOADING_MESSAGES[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setLoading(true);
    setResult(null);

    // Cycle messages gently
    let i = 0;
    const interval = setInterval(() => {
      setLoadingMsg(LOADING_MESSAGES[Math.floor(Math.random() * LOADING_MESSAGES.length)]);
      i++;
    }, 800);

    setTimeout(() => {
      clearInterval(interval);
      const hasil = checkKhodam(name);
      setResult(hasil);
      setLoading(false);
    }, 3000);
  };

  const reset = () => {
    setName('');
    setResult(null);
  };

  return (
    <main className="min-h-screen relative flex flex-col items-center justify-center p-6 md:p-12 overflow-hidden">

      {/* Ambient Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[10%] left-[20%] w-72 h-72 bg-purple-900/20 rounded-full blur-[100px] animate-float"></div>
        <div className="absolute bottom-[20%] right-[20%] w-96 h-96 bg-blue-900/10 rounded-full blur-[120px] animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 w-full max-w-2xl text-center">

        {/* Header */}
        <div className="mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-mystic text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 mb-4 drop-shadow-lg">
            Cek Khodam
          </h1>
          <p className="text-indigo-200/60 font-serif tracking-widest text-sm uppercase">
            Kenali Siapa Penjagamu
          </p>
        </div>

        {/* Input Form */}
        {!result && !loading && (
          <form onSubmit={handleSubmit} className="space-y-10 animate-fade-in w-full max-w-md mx-auto">
            <div className="group relative">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Tulis nama lengkapmu..."
                className="w-full bg-transparent border-b border-white/20 py-4 px-2 text-xl text-center text-white placeholder-white/20 focus:outline-none focus:border-purple-400 transition-colors duration-500 font-serif"
                maxLength={40}
              />
            </div>

            <button
              type="submit"
              disabled={!name.trim()}
              className="px-10 py-3 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-full transition-all duration-300 backdrop-blur-sm tracking-widest uppercase text-sm disabled:opacity-30 disabled:cursor-not-allowed hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]"
            >
              Terawang
            </button>
          </form>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center space-y-8 py-10 animate-fade-in">
            <div className="w-16 h-16 border-[1px] border-white/20 border-t-purple-400 rounded-full animate-spin"></div>
            <p className="text-indigo-200/80 font-serif italic tracking-wide animate-pulse">
              {loadingMsg}
            </p>
          </div>
        )}

        {/* Result */}
        {result && (
          <ResultCard data={result} onReset={reset} />
        )}
      </div>

      <div className="fixed bottom-6 text-center w-full z-0 opacity-30">
        <p className="text-[10px] text-white tracking-[0.3em] uppercase">Hiburan Semata • Jangan Dipercaya</p>
      </div>

    </main>
  );
}
