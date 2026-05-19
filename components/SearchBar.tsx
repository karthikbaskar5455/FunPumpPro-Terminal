'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SearchBar() {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const ca = input.trim();

    if (!ca) return;

    // EVM Regex: Starts with 0x, exactly 40 hex characters after
    const isEVM = /^0x[a-fA-F0-9]{40}$/.test(ca);
    
    // Solana Regex: Base58 string, typically 32-44 characters
    const isSolana = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(ca);

    if (isEVM) {
      router.push(`/token/base/${ca}`);
      setInput('');
    } else if (isSolana) {
      router.push(`/token/solana/${ca}`);
      setInput('');
    } else {
      setError('Invalid Contract Address');
      setTimeout(() => setError(''), 3000);
    }
  };

  return (
    <form onSubmit={handleSearch} className="relative w-full max-w-xl">
      <div className="relative flex items-center">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <span className="text-zinc-500 text-sm font-black tracking-widest">⌕</span>
        </div>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="PASTE SOLANA OR BASE CONTRACT ADDRESS..."
          className="w-full bg-zinc-950/50 border border-zinc-800 text-zinc-200 text-xs font-mono tracking-widest placeholder-zinc-700 rounded-full py-3 pl-10 pr-4 focus:outline-none focus:ring-1 focus:ring-orange-500/50 focus:border-orange-500/50 transition-all"
        />
        <button 
          type="submit"
          className="absolute inset-y-1 right-1 bg-zinc-900 hover:bg-orange-500 hover:text-black text-zinc-500 text-[10px] font-black tracking-widest uppercase px-4 rounded-full transition-colors border border-zinc-800 hover:border-orange-500"
        >
          Scan
        </button>
      </div>
      {error && (
        <div className="absolute -bottom-6 left-0 text-red-500 text-[10px] font-mono tracking-widest animate-pulse">
          {error}
        </div>
      )}
    </form>
  );
}