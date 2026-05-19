// 'use client';

// import { useState, useEffect } from 'react';
// import Link from 'next/link';
// import { usePrivy } from '@privy-io/react-auth';

// export default function Home() {
//   const [trending, setTrending] = useState<any[]>([]);
//   const { login, logout, authenticated, user } = usePrivy();

//   useEffect(() => {
//     // Fetching the top 20 trending meme pairs from DexScreener
//     fetch('https://api.dexscreener.com/latest/dex/search?q=meme')
//       .then(res => res.json())
//       .then(data => data.pairs && setTrending(data.pairs.slice(0, 20)));
//   }, []);

//   return (
//     <div className="min-h-screen bg-[#050505] text-white p-8 font-mono">
//       {/* HEADER SECTION */}
//       <header className="mb-12 border-b border-zinc-800 pb-6 flex justify-between items-center">
//         <div>
//           <h1 className="text-4xl font-black text-orange-500 italic uppercase tracking-tighter">
//             Fun.Pump Pro
//           </h1>
//           <p className="text-zinc-500 text-xs tracking-widest mt-1">
//             OMNICHAIN DISCOVERY TERMINAL
//           </p>
//         </div>
        
//         <div className="flex items-center gap-4">
//           <button 
//             onClick={authenticated ? logout : login} 
//             className="bg-orange-500 text-black px-6 py-2 rounded-xl font-bold transition-all hover:scale-105 active:scale-95"
//           >
//             {authenticated ? `LOGOUT (${user?.email?.address?.slice(0, 6)})` : 'LOGIN / CONNECT'}
//           </button>
//         </div>
//       </header>

//       {/* DISCOVERY GRID */}
//       <div className="max-w-7xl mx-auto">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//           {trending.length > 0 ? trending.map((pair) => (
//             <Link 
//               key={pair.pairAddress} 
//               href={`/token/${pair.chainId}/${pair.baseToken.address}`}
//               className="block group"
//             >
//               <div className="bg-zinc-900/50 p-5 rounded-2xl border border-zinc-800 transition-all group-hover:border-orange-500 group-hover:bg-zinc-900 group-hover:-translate-y-1">
//                 <div className="flex justify-between items-start mb-4">
//                   <div>
//                     <h3 className="font-bold text-lg group-hover:text-orange-500 transition-colors">
//                       {pair.baseToken.name}
//                     </h3>
//                     <p className="text-zinc-500 text-xs uppercase tracking-widest font-bold">
//                       {pair.chainId}
//                     </p>
//                   </div>
//                   <div className="text-right">
//                     <div className="text-green-400 font-bold text-sm">
//                       ${Number(pair.priceUsd).toFixed(8)}
//                     </div>
//                     <div className={`text-[10px] font-bold ${pair.priceChange.h24 > 0 ? 'text-green-500' : 'text-red-500'}`}>
//                       {pair.priceChange.h24 > 0 ? '+' : ''}{pair.priceChange.h24}%
//                     </div>
//                   </div>
//                 </div>

//                 <div className="space-y-2 mb-4">
//                   <div className="flex justify-between text-[10px]">
//                     <span className="text-zinc-600 uppercase">Liquidity</span>
//                     <span className="text-zinc-300">${pair.liquidity?.usd?.toLocaleString()}</span>
//                   </div>
//                   <div className="flex justify-between text-[10px]">
//                     <span className="text-zinc-600 uppercase">Volume 24h</span>
//                     <span className="text-zinc-300">${pair.volume?.h24?.toLocaleString()}</span>
//                   </div>
//                 </div>

//                 <button className="w-full bg-zinc-800 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest group-hover:bg-orange-500 group-hover:text-black transition-all">
//                   Enter Terminal
//                 </button>
//               </div>
//             </Link>
//           )) : (
//             // LOADING STATE
//             Array.from({ length: 8 }).map((_, i) => (
//               <div key={i} className="h-48 bg-zinc-900/20 border border-zinc-800/50 rounded-2xl animate-pulse" />
//             ))
//           )}
//         </div>
//       </div>
      
//       <footer className="mt-20 text-center border-t border-zinc-900 pt-8">
//         <p className="text-zinc-700 text-[10px] uppercase tracking-[0.2em]">
//           Data provided by DexScreener API • Powered by LI.FI & Privy
//         </p>
//       </footer>
//     </div>
//   );
// }
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useOmnichainStream } from '@/hooks/useOmnichainStream';
import { useBaseStream } from '@/hooks/useBaseStream';
import LiveMintCard from '@/components/LiveMintCard';
import SearchBar from '@/components/SearchBar';

export default function Home() {
  const [trending, setTrending] = useState<any[]>([]);
  const solanaMints = useOmnichainStream('solana');
  const baseMints = useBaseStream();

  useEffect(() => {
    fetch('https://api.dexscreener.com/latest/dex/search?q=meme')
      .then(res => res.json())
      .then(data => data.pairs && setTrending(data.pairs.slice(0, 10)))
      .catch(err => console.error("DexScreener Error:", err));
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white p-8 font-mono">
      <header className="mb-12 border-b border-zinc-800 pb-6 flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-black text-orange-500 italic uppercase">Fun.Pump Pro</h1>
          <p className="text-zinc-500 text-[10px] tracking-widest mt-1">OMNICHAIN TERMINAL v1.1.0 // BASE SENSOR: ONLINE</p>
        </div>
        <SearchBar />
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-zinc-900/40 rounded-lg border border-zinc-800">
            <div className={`w-2 h-2 rounded-full ${solanaMints.length > 0 ? 'bg-purple-500 animate-ping' : 'bg-red-500'}`} />
            <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">
              Solana Stream
            </span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-zinc-900/40 rounded-lg border border-zinc-800">
            <div className={`w-2 h-2 rounded-full ${baseMints.length > 0 ? 'bg-blue-500 animate-ping' : 'bg-red-500'}`} />
            <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">
              Base Stream
            </span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* SOLANA MINTS */}
        <div className="lg:col-span-3 border-r border-zinc-900 pr-6">
          <h2 className="text-xs font-black text-zinc-500 mb-6 uppercase tracking-[0.3em]">Live Mints (Solana)</h2>
          <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
            {solanaMints.length > 0 ? solanaMints.map((token) => (
              /* PROPER WIRING: No Link wrapper, explicit chain prop */
              <LiveMintCard key={token.id} token={token} chain="solana" />
            )) : (
               <div className="p-8 border border-dashed border-zinc-900 rounded-xl text-center text-zinc-800 text-[10px] uppercase font-bold italic">
                Awaiting Solana events...
              </div>
            )}
          </div>
        </div>

        {/* BASE MINTS */}
        <div className="lg:col-span-3 border-r border-zinc-900 pr-6">
          <h2 className="text-xs font-black text-zinc-500 mb-6 uppercase tracking-[0.3em] text-blue-500/70">Live Mints (Base)</h2>
          <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
            {baseMints.length > 0 ? baseMints.map((token) => (
              /* PROPER WIRING: No Link wrapper, explicit chain prop */
              <LiveMintCard key={token.id} token={token} chain="base" />
            )) : (
               <div className="p-8 border border-dashed border-zinc-900 rounded-xl text-center text-zinc-800 text-[10px] uppercase font-bold italic">
                Awaiting Base Network events...
              </div>
            )}
          </div>
        </div>

        {/* TRENDING */}
        <div className="lg:col-span-6">
          <h2 className="text-xs font-black text-zinc-500 mb-6 uppercase tracking-[0.3em]">Market Trends</h2>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            {trending.map((pair) => (
              <Link key={pair.pairAddress} href={`/token/${pair.chainId}/${pair.baseToken.address}`}>
                <div className="bg-zinc-900/50 p-5 rounded-2xl border border-zinc-800 hover:border-orange-500 transition-all group">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-bold text-lg group-hover:text-orange-500 truncate max-w-[200px]">{pair.baseToken.name}</h3>
                      <p className="text-zinc-600 text-[10px] uppercase font-black tracking-tighter">{pair.chainId}</p>
                    </div>
                    <div className="text-right text-green-400 font-bold">${Number(pair.priceUsd).toFixed(8)}</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}