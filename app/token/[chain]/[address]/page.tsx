// // // 'use client';

// // // import { useState, useEffect, useMemo, use as reactUse } from 'react';
// // // import dynamic from 'next/dynamic';
// // // import Link from 'next/link';
// // // import { enrichToken } from '@/utils/enricher';

// // // const LiFiWidget = dynamic(
// // //   () => import('@lifi/widget').then((mod) => mod.LiFiWidget),
// // //   { ssr: false }
// // // );

// // // const WIDGET_THEME = {
// // //   palette: { mode: 'dark' as const, primary: { main: '#f97316' } },
// // //   container: { border: '1px solid rgb(39, 39, 42)', borderRadius: '16px' },
// // // };

// // // const CHAIN_MAP: Record<string, number> = {
// // //   'ethereum': 1, 
// // //   'bsc': 56, 
// // //   'base': 8453, 
// // //   'solana': 1151111081099710 
// // // };

// // // export default function TokenPage({ params }: { params: Promise<{ chain: string, address: string }> }) {
// // //   const resolvedParams = reactUse(params);
// // //   const { chain, address } = resolvedParams;

// // //   const [tokenData, setTokenData] = useState<any>(null);
// // //   const [realCA, setRealCA] = useState<string>(address);

// // //   useEffect(() => {
// // //     async function initializeTerminal() {
// // //       const enriched = await enrichToken(address, chain);
// // //       const contractAddress = enriched?.address || address;
// // //       setRealCA(contractAddress);

// // //       try {
// // //         const res = await fetch(`https://api.dexscreener.com/latest/dex/tokens/${contractAddress}`);
// // //         const data = await res.json();
        
// // //         if (data.pairs && data.pairs.length > 0) {
// // //           setTokenData(data.pairs[0]);
// // //           return; 
// // //         }
// // //       } catch (e) {
// // //         console.error("DexScreener sync failed");
// // //       }

// // //       // Skeleton fallback for ultra-new tokens
// // //       setTokenData({
// // //         baseToken: { 
// // //           name: enriched?.name || "NEW MINT (PENDING INDEX)", 
// // //           symbol: enriched?.symbol || "???" 
// // //         },
// // //         priceUsd: "0.00",
// // //         priceChange: { h24: 0 },
// // //         fdv: 0,
// // //         liquidity: { usd: 0 },
// // //         volume: { h24: 0 }
// // //       });
// // //     }

// // //     initializeTerminal();
// // //   }, [address, chain]);

// // //   const widgetConfig = useMemo(() => {
// // //     const mappedChainId = CHAIN_MAP[chain.toLowerCase()];
// // //     if (!mappedChainId) return null;

// // //     return {
// // //       integrator: 'fun-pump-pro',
// // //       feeConfig: { fee: 0.005 },
// // //       theme: WIDGET_THEME,
// // //       toChain: mappedChainId,
// // //       toToken: realCA,
// // //     };
// // //   }, [chain, realCA]);

// // //   if (!tokenData) return (
// // //     <div className="min-h-screen bg-[#050505] flex items-center justify-center font-mono text-orange-500">
// // //       <div className="flex flex-col items-center gap-4">
// // //         <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
// // //         <p className="tracking-widest uppercase">Initializing {chain} Terminal...</p>
// // //       </div>
// // //     </div>
// // //   );

// // //   // RATIONAL FIX: Safe fallbacks (?. || 0) added to all numerical values
// // //   const safeLiquidity = tokenData?.liquidity?.usd || 0;
// // //   const safePrice = Number(tokenData?.priceUsd || 0).toFixed(8);
// // //   const safePriceChange = tokenData?.priceChange?.h24 || 0;

// // //   return (
// // //     <div className="min-h-screen bg-[#050505] text-white p-6 font-mono">
// // //       <nav className="mb-6">
// // //         <Link href="/" className="text-zinc-500 hover:text-orange-500 transition-colors text-sm font-bold">
// // //           &larr; BACK TO AGGREGATOR
// // //         </Link>
// // //       </nav>

// // //       <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-[1600px] mx-auto">
// // //         <div className="lg:col-span-8 space-y-6">
// // //           <header className="border-b border-zinc-800 pb-6 flex justify-between items-end">
// // //             <div>
// // //               <h1 className="text-5xl font-black text-orange-500 italic uppercase">
// // //                 {tokenData?.baseToken?.name || 'UNKNOWN'} <span className="text-zinc-700 not-italic">/{tokenData?.baseToken?.symbol || '???'}</span>
// // //               </h1>
// // //               <p className="text-zinc-600 mt-2 text-xs font-bold uppercase tracking-tighter">CA: {realCA}</p>
// // //             </div>
// // //             <div className="text-right">
// // //               <div className="text-4xl font-black text-green-400">${safePrice}</div>
// // //               <div className={`text-sm font-black ${safePriceChange >= 0 ? 'text-green-500' : 'text-red-500'}`}>
// // //                 {safePriceChange >= 0 ? '▲' : '▼'} {safePriceChange}% (24H)
// // //               </div>
// // //             </div>
// // //           </header>

// // //           <div className="w-full h-[600px] bg-zinc-900 rounded-2xl border border-zinc-800 overflow-hidden relative">
// // //             {safeLiquidity > 0 ? (
// // //               <iframe 
// // //                 src={`https://dexscreener.com/${chain}/${realCA}?embed=1&theme=dark&trades=0&info=0`}
// // //                 className="absolute inset-0 w-full h-full border-0"
// // //               />
// // //             ) : (
// // //               <div className="absolute inset-0 flex flex-col items-center justify-center text-zinc-700 p-10 text-center">
// // //                  <div className="text-5xl mb-4">⏳</div>
// // //                  <p className="uppercase font-black text-xs tracking-widest mb-2">Awaiting DexScreener Index</p>
// // //                  <p className="text-[10px] text-zinc-800 max-w-xs">
// // //                    Token detected on-chain. Chart will generate once liquidity is fully indexed.
// // //                  </p>
// // //                </div>
// // //             )}
// // //           </div>
// // //         </div>

// // //         <div className="lg:col-span-4">
// // //           <div className="sticky top-8 space-y-4">
// // //             <div className="bg-orange-500 text-black px-4 py-2 rounded-t-2xl font-black text-xs uppercase tracking-widest">
// // //               Execution Terminal
// // //             </div>
// // //             {widgetConfig ? (
// // //               <LiFiWidget key={`${chain}-${realCA}`} integrator="fun-pump-pro" config={widgetConfig} />
// // //             ) : (
// // //               <div className="p-8 bg-zinc-900 border border-zinc-800 rounded-b-2xl text-center text-zinc-500 text-xs uppercase font-black">
// // //                 Routing Not Supported for {chain}
// // //               </div>
// // //             )}
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // 'use client';

// // import { useState, useEffect, useMemo, use as reactUse } from 'react';
// // import dynamic from 'next/dynamic';
// // import Link from 'next/link';
// // import { enrichToken } from '@/utils/enricher';

// // // --- LIFI WIDGET SETUP ---
// // const LiFiWidget = dynamic(
// //   () => import('@lifi/widget').then((mod) => mod.LiFiWidget),
// //   { ssr: false }
// // );

// // const WIDGET_THEME = {
// //   palette: { mode: 'dark' as const, primary: { main: '#f97316' } },
// //   container: { border: '1px solid rgb(39, 39, 42)', borderRadius: '16px' },
// // };

// // const CHAIN_MAP: Record<string, number> = {
// //   'ethereum': 1, 
// //   'bsc': 56, 
// //   'base': 8453, 
// //   'solana': 1151111081099710 
// // };

// // // --- BIRDEYE LIVE TAPE MODULE ---
// // function LiveTape({ address, chain }: { address: string, chain: string }) {
// //   const [trades, setTrades] = useState<any[]>([]);
// //   const [status, setStatus] = useState<string>("CONNECTING...");

// //   useEffect(() => {
// //     const apiKey = process.env.NEXT_PUBLIC_BIRDEYE_API_KEY;
// //     if (!apiKey) {
// //       setStatus("MISSING API KEY");
// //       return;
// //     }

// //     let isMounted = true;
// //     let ws: WebSocket;

// //     // 1. Initial Load: Fetch last 20 trades via REST so the tape isn't empty
// //     const fetchInitialTrades = async () => {
// //       try {
// //         const res = await fetch(`https://public-api.birdeye.so/defi/txs/token?address=${address}&limit=20`, {
// //           headers: { 'X-API-KEY': apiKey, 'x-chain': chain.toLowerCase() }
// //         });
// //         const json = await res.json();
// //         if (json.success && json.data?.items && isMounted) {
// //           setTrades(json.data.items);
// //           setStatus("LIVE");
// //         }
// //       } catch (err) {
// //         console.error("Birdeye REST failed:", err);
// //       }
// //     };

// //     fetchInitialTrades();

// //     // 2. Real-Time Stream: Connect to Birdeye Enhanced WebSockets
// //     try {
// //       ws = new WebSocket(`wss://public-api.birdeye.so/socket/${chain.toLowerCase()}?x-api-key=${apiKey}`, ['echo-protocol']);
      
// //       ws.onopen = () => {
// //         ws.send(JSON.stringify({
// //           type: 'SUBSCRIBE_TXS',
// //           data: { queryType: 'simple', address: address, txsType: 'all' }
// //         }));
// //       };

// //       ws.onmessage = (event) => {
// //         if (!isMounted) return;
// //         try {
// //           const parsed = JSON.parse(event.data);
// //           // Birdeye pushes trade payloads under TXS_DATA
// //           if (parsed.type === "TXS_DATA" && parsed.data) {
// //             setTrades(prev => [parsed.data, ...prev].slice(0, 50)); // Keep last 50
// //           }
// //         } catch (e) {}
// //       };

// //       ws.onerror = () => setStatus("WS ERROR");
// //       ws.onclose = () => setStatus("DISCONNECTED");

// //     } catch (err) {
// //       setStatus("CONNECTION FAILED");
// //     }

// //     return () => {
// //       isMounted = false;
// //       if (ws) ws.close();
// //     };
// //   }, [address, chain]);

// //   return (
// //     <div className="bg-[#0a0a0a] border border-zinc-800 rounded-2xl overflow-hidden flex flex-col h-[400px]">
// //       {/* Tape Header */}
// //       <div className="bg-zinc-950 px-4 py-3 border-b border-zinc-800 flex justify-between items-center">
// //         <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400">Live Tape</h3>
// //         <div className="flex items-center gap-2">
// //           <span className="text-[9px] font-mono text-zinc-500">{status}</span>
// //           <div className={`w-2 h-2 rounded-full ${status === 'LIVE' ? 'bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'bg-red-500'}`}></div>
// //         </div>
// //       </div>

// //       {/* Tape Feed */}
// //       <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-1">
// //         {trades.length === 0 ? (
// //           <div className="h-full flex items-center justify-center text-[10px] text-zinc-600 font-mono animate-pulse">
// //             AWAITING TRANSACTIONS...
// //           </div>
// //         ) : (
// //           trades.map((t, i) => {
// //             const isBuy = t.side === 'buy';
// //             const time = new Date((t.blockUnixTime || t.blockTime || Date.now() / 1000) * 1000).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
            
// //             // THE FIX: Safely calculate USD value from the base or quote token payloads
// //             let usdVal = 0;
// //             if (t.volumeUSD) {
// //               usdVal = t.volumeUSD;
// //             } else if (t.base?.uiAmount && t.base?.price) {
// //               usdVal = t.base.uiAmount * t.base.price;
// //             } else if (t.quote?.uiAmount && t.quote?.price) {
// //               usdVal = t.quote.uiAmount * t.quote.price;
// //             }

// //             const value = usdVal > 0 
// //               ? `$${usdVal >= 1000 ? Math.round(usdVal).toLocaleString() : usdVal.toFixed(2)}` 
// //               : 'N/A';
            
// //             return (
// //               <div key={t.txHash || i} className="flex justify-between items-center py-1.5 px-2 hover:bg-zinc-900/50 rounded font-mono text-[11px] border border-transparent hover:border-zinc-800 transition-colors">
// //                 <div className={`w-12 font-black ${isBuy ? 'text-green-500' : 'text-red-500'}`}>
// //                   {isBuy ? 'BUY' : 'SELL'}
// //                 </div>
// //                 <div className="flex-1 text-zinc-300 text-right pr-4">
// //                   {value}
// //                 </div>
// //                 <div className="text-zinc-600 w-16 text-right">
// //                   {time}
// //                 </div>
// //               </div>
// //             );
// //           })
// //         )}
// //       </div>
// //     </div>
// //   );
// // }

// // // --- MAIN TERMINAL COMPONENT ---
// // export default function TokenPage({ params }: { params: Promise<{ chain: string, address: string }> }) {
// //   const resolvedParams = reactUse(params);
// //   const { chain, address } = resolvedParams;

// //   const [tokenData, setTokenData] = useState<any>(null);
// //   const [realCA, setRealCA] = useState<string>(address);

// //   useEffect(() => {
// //     async function initializeTerminal() {
// //       const enriched = await enrichToken(address, chain);
// //       const contractAddress = enriched?.address || address;
// //       setRealCA(contractAddress);

// //       try {
// //         const res = await fetch(`https://api.dexscreener.com/latest/dex/tokens/${contractAddress}`);
// //         const data = await res.json();
        
// //         if (data.pairs && data.pairs.length > 0) {
// //           setTokenData(data.pairs[0]);
// //           return; 
// //         }
// //       } catch (e) {
// //         console.error("DexScreener sync failed");
// //       }

// //       setTokenData({
// //         baseToken: { 
// //           name: enriched?.name || "NEW MINT (PENDING INDEX)", 
// //           symbol: enriched?.symbol || "???" 
// //         },
// //         priceUsd: "0.00",
// //         priceChange: { h24: 0 },
// //         fdv: 0,
// //         liquidity: { usd: 0 },
// //         volume: { h24: 0 }
// //       });
// //     }

// //     initializeTerminal();
// //   }, [address, chain]);

// //   const widgetConfig = useMemo(() => {
// //     const mappedChainId = CHAIN_MAP[chain.toLowerCase()];
// //     if (!mappedChainId) return null;

// //     return {
// //       integrator: 'fun-pump-pro',
// //       feeConfig: { fee: 0.005 },
// //       theme: WIDGET_THEME,
// //       toChain: mappedChainId,
// //       toToken: realCA,
// //     };
// //   }, [chain, realCA]);

// //   if (!tokenData) return (
// //     <div className="min-h-screen bg-[#050505] flex items-center justify-center font-mono text-orange-500">
// //       <div className="flex flex-col items-center gap-4">
// //         <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
// //         <p className="tracking-widest uppercase">Initializing {chain} Terminal...</p>
// //       </div>
// //     </div>
// //   );

// //   const safeLiquidity = tokenData?.liquidity?.usd || 0;
// //   const safePrice = Number(tokenData?.priceUsd || 0).toFixed(8);
// //   const safePriceChange = tokenData?.priceChange?.h24 || 0;

// //   return (
// //     <div className="min-h-screen bg-[#050505] text-white p-6 font-mono">
// //       <nav className="mb-6">
// //         <Link href="/" className="text-zinc-500 hover:text-orange-500 transition-colors text-sm font-bold">
// //           &larr; BACK TO AGGREGATOR
// //         </Link>
// //       </nav>

// //       <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-[1600px] mx-auto">
        
// //         {/* LEFT COLUMN: HEADER & CHART */}
// //         <div className="lg:col-span-8 space-y-6">
// //           <header className="border-b border-zinc-800 pb-6 flex justify-between items-end">
// //             <div>
// //               <h1 className="text-5xl font-black text-orange-500 italic uppercase">
// //                 {tokenData?.baseToken?.name || 'UNKNOWN'} <span className="text-zinc-700 not-italic">/{tokenData?.baseToken?.symbol || '???'}</span>
// //               </h1>
// //               <p className="text-zinc-600 mt-2 text-xs font-bold uppercase tracking-tighter">CA: {realCA}</p>
// //             </div>
// //             <div className="text-right">
// //               <div className="text-4xl font-black text-green-400">${safePrice}</div>
// //               <div className={`text-sm font-black ${safePriceChange >= 0 ? 'text-green-500' : 'text-red-500'}`}>
// //                 {safePriceChange >= 0 ? '▲' : '▼'} {safePriceChange}% (24H)
// //               </div>
// //             </div>
// //           </header>

// //           <div className="w-full h-[600px] bg-zinc-900 rounded-2xl border border-zinc-800 overflow-hidden relative">
// //             {safeLiquidity > 0 ? (
// //               <iframe 
// //                 src={`https://dexscreener.com/${chain}/${realCA}?embed=1&theme=dark&trades=0&info=0`}
// //                 className="absolute inset-0 w-full h-full border-0"
// //               />
// //             ) : (
// //               <div className="absolute inset-0 flex flex-col items-center justify-center text-zinc-700 p-10 text-center">
// //                  <div className="text-5xl mb-4">⏳</div>
// //                  <p className="uppercase font-black text-xs tracking-widest mb-2">Awaiting DexScreener Index</p>
// //                  <p className="text-[10px] text-zinc-800 max-w-xs">
// //                    Token detected on-chain. Chart will generate once liquidity is fully indexed.
// //                  </p>
// //                </div>
// //             )}
// //           </div>
// //         </div>

// //         {/* RIGHT COLUMN: EXECUTION WIDGET & LIVE TAPE */}
// //         <div className="lg:col-span-4 space-y-6">
// //           <div className="space-y-4">
// //             <div className="bg-orange-500 text-black px-4 py-2 rounded-t-2xl font-black text-xs uppercase tracking-widest shadow-[0_0_15px_rgba(249,115,22,0.3)]">
// //               Execution Terminal
// //             </div>
// //             {widgetConfig ? (
// //               <LiFiWidget key={`${chain}-${realCA}`} integrator="fun-pump-pro" config={widgetConfig} />
// //             ) : (
// //               <div className="p-8 bg-zinc-900 border border-zinc-800 rounded-b-2xl text-center text-zinc-500 text-xs uppercase font-black">
// //                 Routing Not Supported for {chain}
// //               </div>
// //             )}
// //           </div>

// //           <LiveTape address={realCA} chain={chain} />
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// 'use client';

// import { useState, useEffect, useMemo, useRef, use as reactUse } from 'react';
// import dynamic from 'next/dynamic';
// import Link from 'next/link';
// import { enrichToken } from '@/utils/enricher';

// const LiFiWidget = dynamic(() => import('@lifi/widget').then((mod) => mod.LiFiWidget), { ssr: false });
// const NativeChart = dynamic(() => import('@/components/NativeChart'), { 
//   ssr: false, 
//   loading: () => <div className="w-full h-full flex items-center justify-center text-zinc-600 font-mono text-xs animate-pulse">MOUNTING CHART ENGINE...</div> 
// });

// const WIDGET_THEME = {
//   palette: { mode: 'dark' as const, primary: { main: '#f97316' } },
//   container: { border: '1px solid rgb(39, 39, 42)', borderRadius: '16px' },
// };

// const CHAIN_MAP: Record<string, number> = {
//   'ethereum': 1, 'bsc': 56, 'base': 8453, 'solana': 1151111081099710 
// };

// const formatCurrency = (num: number) => {
//   if (!num) return '$0.00';
//   if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
//   if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
//   if (num >= 1e3) return `$${(num / 1e3).toFixed(2)}K`;
//   return `$${num.toFixed(2)}`;
// };

// // --- MODULE 1: TOP HOLDERS ---
// function TopHolders({ address, chain }: { address: string, chain: string }) {
//   const [holders, setHolders] = useState<any[]>([]);
//   const [status, setStatus] = useState<string>("LOADING...");

//   useEffect(() => {
//     let isMounted = true;
//     const fetchHolders = async () => {
//       const apiKey = process.env.NEXT_PUBLIC_BIRDEYE_API_KEY;
//       if (!apiKey) return setStatus("MISSING API KEY");

//       try {
//         const res = await fetch(`https://public-api.birdeye.so/defi/v3/token/holder?address=${address}&offset=0&limit=50`, {
//           headers: { 'X-API-KEY': apiKey, 'x-chain': chain.toLowerCase() }
//         });
        
//         if (res.status === 429) return setStatus("RATE LIMITED");
//         if (!res.ok) return setStatus("API ERROR"); 

//         const json = await res.json();
//         if (json.success && json.data?.items && isMounted) {
//           setHolders(json.data.items);
//           setStatus("LOADED");
//         } else {
//           setStatus("NO DATA");
//         }
//       } catch (err) {
//         setStatus("FETCH FAILED");
//       }
//     };

//     fetchHolders();
//     return () => { isMounted = false; };
//   }, [address, chain]);

//   return (
//     <div className="bg-[#0a0a0a] border border-zinc-800 rounded-2xl overflow-hidden flex flex-col h-[400px]">
//       <div className="bg-zinc-950 px-4 py-3 border-b border-zinc-800 flex justify-between items-center">
//         <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400">Top 50 Holders</h3>
//         <span className="text-[9px] font-mono text-zinc-500">{status}</span>
//       </div>

//       <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-1">
//         {holders.length === 0 ? (
//           <div className="h-full flex items-center justify-center text-[10px] text-zinc-600 font-mono uppercase">
//             {status}
//           </div>
//         ) : (
//           holders.map((h, i) => (
//             <div key={i} className="flex justify-between items-center py-1.5 px-2 hover:bg-zinc-900/50 rounded font-mono text-[11px] border border-transparent hover:border-zinc-800 transition-colors">
//               <div className="text-zinc-500 w-6">{i + 1}.</div>
//               <div className="flex-1 text-zinc-300">
//                 {h.owner.slice(0, 6)}...{h.owner.slice(-4)}
//               </div>
//               <div className="text-orange-500 font-black text-right">
//                 {h.ui_amount ? h.ui_amount.toLocaleString(undefined, { maximumFractionDigits: 2 }) : '0'}
//               </div>
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// }

// // --- MODULE 2: BIRDEYE LIVE TAPE ---
// function LiveTape({ address, chain }: { address: string, chain: string }) {
//   const [trades, setTrades] = useState<any[]>([]);
//   const [status, setStatus] = useState<string>("CONNECTING...");
//   const [isFetchingHistory, setIsFetchingHistory] = useState(false);
  
//   const offsetRef = useRef(50);
//   const fetchingRef = useRef(false);
//   const apiKey = process.env.NEXT_PUBLIC_BIRDEYE_API_KEY;

//   useEffect(() => {
//     if (!apiKey) return setStatus("MISSING API KEY");

//     let isMounted = true;
//     let ws: WebSocket;

//     const fetchInitialTrades = async () => {
//       try {
//         const res = await fetch(`https://public-api.birdeye.so/defi/txs/token?address=${address}&limit=50&offset=0`, {
//           headers: { 'X-API-KEY': apiKey, 'x-chain': chain.toLowerCase() }
//         });

//         if (res.status === 429) return setStatus("RATE LIMITED");
//         if (!res.ok) return setStatus("API ERROR");

//         const json = await res.json();
//         if (json.success && json.data?.items && isMounted) {
//           setTrades(json.data.items);
//           setStatus("LIVE");
//           connectWebSocket();
//         } else {
//           setStatus("NO DATA");
//         }
//       } catch (err) {
//         setStatus("FETCH FAILED");
//       }
//     };

//     const connectWebSocket = () => {
//       try {
//         ws = new WebSocket(`wss://public-api.birdeye.so/socket/${chain.toLowerCase()}?x-api-key=${apiKey}`, ['echo-protocol']);
//         ws.onopen = () => {
//           if (isMounted) ws.send(JSON.stringify({ type: 'SUBSCRIBE_TXS', data: { queryType: 'simple', address, txsType: 'all' } }));
//         };
//         ws.onmessage = (e) => {
//           if (!isMounted) return;
//           try {
//             const parsed = JSON.parse(e.data);
//             if (parsed.type === "TXS_DATA" && parsed.data) {
//               setTrades(prev => [parsed.data, ...prev]);
//             }
//           } catch (err) {}
//         };
//         ws.onerror = () => { if (isMounted) setStatus("WS ERROR") };
//         ws.onclose = () => { if (isMounted) setStatus("DISCONNECTED"); };
//       } catch (err) {
//         if (isMounted) setStatus("CONNECTION FAILED");
//       }
//     };

//     fetchInitialTrades();

//     return () => {
//       isMounted = false;
//       if (ws) ws.close();
//     };
//   }, [address, chain, apiKey]);

//   const handleScroll = async (e: React.UIEvent<HTMLDivElement>) => {
//     const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
//     const scrollDepth = scrollTop / (scrollHeight - clientHeight);
    
//     if (scrollDepth >= 0.70) {
//       if (fetchingRef.current || status !== "LIVE") return;
      
//       fetchingRef.current = true;
//       setIsFetchingHistory(true);

//       try {
//         const res = await fetch(`https://public-api.birdeye.so/defi/txs/token?address=${address}&limit=50&offset=${offsetRef.current}`, {
//           headers: { 'X-API-KEY': apiKey!, 'x-chain': chain.toLowerCase() }
//         });

//         if (!res.ok) throw new Error("API Limit");

//         const json = await res.json();
//         if (json.success && json.data?.items) {
//           setTrades(prev => {
//             const newIds = new Set(json.data.items.map((i:any) => i.txHash));
//             const filteredPrev = prev.filter(p => !newIds.has(p.txHash));
//             return [...filteredPrev, ...json.data.items];
//           });
//           offsetRef.current += 50;
//         }
//       } catch (err) {
//         console.error("Failed to fetch history");
//       } finally {
//         fetchingRef.current = false;
//         setIsFetchingHistory(false);
//       }
//     }
//   };

//   return (
//     <div className="bg-[#0a0a0a] border border-zinc-800 rounded-2xl overflow-hidden flex flex-col h-[400px]">
//       <div className="bg-zinc-950 px-4 py-3 border-b border-zinc-800 flex justify-between items-center">
//         <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400">Live Tape</h3>
//         <div className="flex items-center gap-2">
//           <span className="text-[9px] font-mono text-zinc-500">{status}</span>
//           <div className={`w-2 h-2 rounded-full ${status === 'LIVE' ? 'bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'bg-red-500'}`}></div>
//         </div>
//       </div>

//       <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-1" onScroll={handleScroll}>
//         {trades.length === 0 ? (
//           <div className="h-full flex items-center justify-center text-[10px] text-zinc-600 font-mono uppercase">
//             {status === "LIVE" ? "AWAITING TRANSACTIONS..." : status}
//           </div>
//         ) : (
//           <>
//             {trades.map((t, i) => {
//               const isBuy = t.side === 'buy';
//               const time = new Date((t.blockUnixTime || t.blockTime || Date.now() / 1000) * 1000).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
              
//               let usdVal = 0;
//               if (t.volumeUSD) usdVal = t.volumeUSD;
//               else if (t.base?.uiAmount && t.base?.price) usdVal = t.base.uiAmount * t.base.price;
//               else if (t.quote?.uiAmount && t.quote?.price) usdVal = t.quote.uiAmount * t.quote.price;

//               const value = usdVal > 0 ? `$${usdVal >= 1000 ? Math.round(usdVal).toLocaleString() : usdVal.toFixed(2)}` : 'N/A';
              
//               return (
//                 <div key={`${t.txHash || 'hash'}-${i}`} className="flex justify-between items-center py-1.5 px-2 hover:bg-zinc-900/50 rounded font-mono text-[11px] border border-transparent hover:border-zinc-800 transition-colors">
//                   <div className={`w-12 font-black ${isBuy ? 'text-green-500' : 'text-red-500'}`}>
//                     {isBuy ? 'BUY' : 'SELL'}
//                   </div>
//                   <div className="flex-1 text-zinc-300 text-right pr-4">
//                     {value}
//                   </div>
//                   <div className="text-zinc-600 w-16 text-right">
//                     {time}
//                   </div>
//                 </div>
//               );
//             })}
//             {isFetchingHistory && (
//               <div className="py-2 text-center text-[9px] text-zinc-600 font-mono animate-pulse uppercase">
//                 [ Fetching Logs... ]
//               </div>
//             )}
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

// // --- MAIN TERMINAL COMPONENT ---
// export default function TokenPage({ params }: { params: Promise<{ chain: string, address: string }> }) {
//   const resolvedParams = reactUse(params);
//   const { chain, address } = resolvedParams;

//   const [tokenData, setTokenData] = useState<any>(null);
//   const [realCA, setRealCA] = useState<string>(address);
//   const [activeTab, setActiveTab] = useState<'TAPE' | 'HOLDERS'>('TAPE');

//   useEffect(() => {
//     async function initializeTerminal() {
//       const enriched = await enrichToken(address, chain);
//       const contractAddress = enriched?.address || address;
//       setRealCA(contractAddress);

//       try {
//         const res = await fetch(`https://api.dexscreener.com/latest/dex/tokens/${contractAddress}`);
//         const data = await res.json();
//         if (data.pairs && data.pairs.length > 0) return setTokenData(data.pairs[0]);
//       } catch (e) {
//         console.error("DexScreener sync failed");
//       }

//       setTokenData({
//         baseToken: { name: enriched?.name || "NEW MINT", symbol: enriched?.symbol || "???" },
//         priceUsd: "0.00", priceChange: { h24: 0 }, fdv: 0, liquidity: { usd: 0 }, volume: { h24: 0 }
//       });
//     }

//     initializeTerminal();
//   }, [address, chain]);

//   const widgetConfig = useMemo(() => {
//     const mappedChainId = CHAIN_MAP[chain.toLowerCase()];
//     if (!mappedChainId) return null;
//     return { integrator: 'fun-pump-pro', feeConfig: { fee: 0.005 }, theme: WIDGET_THEME, toChain: mappedChainId, toToken: realCA };
//   }, [chain, realCA]);

//   if (!tokenData) return (
//     <div className="min-h-screen bg-[#050505] flex items-center justify-center font-mono text-orange-500">
//       <div className="flex flex-col items-center gap-4">
//         <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
//         <p className="tracking-widest uppercase">Initializing {chain} Terminal...</p>
//       </div>
//     </div>
//   );

//   const safePrice = Number(tokenData?.priceUsd || 0).toFixed(8);
//   const safePriceChange = tokenData?.priceChange?.h24 || 0;

//   return (
//     <div className="min-h-screen bg-[#050505] text-white p-6 font-mono">
//       <nav className="mb-6">
//         <Link href="/" className="text-zinc-500 hover:text-orange-500 transition-colors text-sm font-bold">
//           &larr; BACK TO AGGREGATOR
//         </Link>
//       </nav>

//       <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-[1600px] mx-auto">
//         <div className="lg:col-span-8 space-y-6">
//           <header className="space-y-4">
//             <div className="flex justify-between items-end pb-4 border-b border-zinc-800">
//               <div>
//                 <h1 className="text-5xl font-black text-orange-500 italic uppercase">
//                   {tokenData?.baseToken?.name || 'UNKNOWN'} <span className="text-zinc-700 not-italic">/{tokenData?.baseToken?.symbol || '???'}</span>
//                 </h1>
//                 <p className="text-zinc-600 mt-2 text-xs font-bold uppercase tracking-tighter">CA: {realCA}</p>
//               </div>
//               <div className="text-right">
//                 <div className="text-4xl font-black text-green-400">${safePrice}</div>
//                 <div className={`text-sm font-black ${safePriceChange >= 0 ? 'text-green-500' : 'text-red-500'}`}>
//                   {safePriceChange >= 0 ? '▲' : '▼'} {safePriceChange}% (24H)
//                 </div>
//               </div>
//             </div>
            
//             <div className="grid grid-cols-4 gap-4 px-2">
//               <div>
//                 <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1">Liquidity</p>
//                 <p className="text-lg font-mono font-bold text-zinc-200">{formatCurrency(tokenData?.liquidity?.usd)}</p>
//               </div>
//               <div>
//                 <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1">Volume (24H)</p>
//                 <p className="text-lg font-mono font-bold text-zinc-200">{formatCurrency(tokenData?.volume?.h24)}</p>
//               </div>
//               <div>
//                 <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1">FDV / MCap</p>
//                 <p className="text-lg font-mono font-bold text-zinc-200">{formatCurrency(tokenData?.fdv)}</p>
//               </div>
//               <div>
//                 <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1">Txns (24H)</p>
//                 <div className="flex gap-2 text-sm font-mono font-bold">
//                   <span className="text-green-500">{tokenData?.txns?.h24?.buys || 0} B</span>
//                   <span className="text-zinc-600">/</span>
//                   <span className="text-red-500">{tokenData?.txns?.h24?.sells || 0} S</span>
//                 </div>
//               </div>
//             </div>
//           </header>

//           <div className="w-full h-[600px] bg-zinc-950 rounded-2xl border border-zinc-800 overflow-hidden relative shadow-[inset_0_0_50px_rgba(0,0,0,0.5)] mt-2">
//             <NativeChart address={realCA} chain={chain} />
//           </div>
//         </div>

//         <div className="lg:col-span-4 space-y-6">
//           <div className="space-y-4">
//             <div className="bg-orange-500 text-black px-4 py-2 rounded-t-2xl font-black text-xs uppercase tracking-widest shadow-[0_0_15px_rgba(249,115,22,0.3)]">
//               Execution Terminal
//             </div>
//             {widgetConfig ? (
//               <LiFiWidget key={`${chain}-${realCA}`} integrator="fun-pump-pro" config={widgetConfig} />
//             ) : (
//               <div className="p-8 bg-zinc-900 border border-zinc-800 rounded-b-2xl text-center text-zinc-500 text-xs uppercase font-black">
//                 Routing Not Supported for {chain}
//               </div>
//             )}
//           </div>
          
//           <div className="space-y-3">
//             <div className="flex gap-2">
//               <button 
//                 onClick={() => setActiveTab('TAPE')} 
//                 className={`px-4 py-2 rounded-lg text-[10px] font-black tracking-widest uppercase transition-all ${activeTab === 'TAPE' ? 'bg-orange-500 text-black shadow-[0_0_10px_rgba(249,115,22,0.3)]' : 'bg-zinc-900 text-zinc-500 hover:text-zinc-300'}`}
//               >
//                 Live Tape
//               </button>
//               <button 
//                 onClick={() => setActiveTab('HOLDERS')} 
//                 className={`px-4 py-2 rounded-lg text-[10px] font-black tracking-widest uppercase transition-all ${activeTab === 'HOLDERS' ? 'bg-orange-500 text-black shadow-[0_0_10px_rgba(249,115,22,0.3)]' : 'bg-zinc-900 text-zinc-500 hover:text-zinc-300'}`}
//               >
//                 Top Holders
//               </button>
//             </div>

//             {activeTab === 'TAPE' ? (
//               <LiveTape address={realCA} chain={chain} />
//             ) : (
//               <TopHolders address={realCA} chain={chain} />
//             )}
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }
// 'use client';

// import { createClient } from '@supabase/supabase-js';
// import { useState, useEffect, useMemo, useRef, use as reactUse } from 'react';
// import dynamic from 'next/dynamic';
// import Link from 'next/link';
// import { enrichToken } from '@/utils/enricher';

// // THE FIX: Use the ANON key for client-side frontend connections!
// const supabase = createClient(
//   process.env.NEXT_PUBLIC_SUPABASE_URL!,
//   process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
// );

// const LiFiWidget = dynamic(() => import('@lifi/widget').then((mod) => mod.LiFiWidget), { ssr: false });
// const NativeChart = dynamic(() => import('@/components/NativeChart'), { 
//   ssr: false, 
//   loading: () => <div className="w-full h-full flex items-center justify-center text-zinc-600 font-mono text-xs animate-pulse">MOUNTING CHART ENGINE...</div> 
// });

// const WIDGET_THEME = {
//   palette: { mode: 'dark' as const, primary: { main: '#f97316' } },
//   container: { border: '1px solid rgb(39, 39, 42)', borderRadius: '16px' },
// };

// const CHAIN_MAP: Record<string, number> = {
//   'ethereum': 1, 'bsc': 56, 'base': 8453, 'solana': 1151111081099710 
// };

// const formatCurrency = (num: number) => {
//   if (!num) return '$0.00';
//   if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
//   if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
//   if (num >= 1e3) return `$${(num / 1e3).toFixed(2)}K`;
//   return `$${num.toFixed(2)}`;
// };

// // --- MODULE 1: TOP HOLDERS ---
// function TopHolders({ address, chain }: { address: string, chain: string }) {
//   const [holders, setHolders] = useState<any[]>([]);
//   const [status, setStatus] = useState<string>("LOADING...");

//   useEffect(() => {
//     let isMounted = true;
//     const fetchHolders = async () => {
//       const apiKey = process.env.NEXT_PUBLIC_BIRDEYE_API_KEY;
//       if (!apiKey) return setStatus("MISSING API KEY");

//       try {
//         const res = await fetch(`https://public-api.birdeye.so/defi/v3/token/holder?address=${address}&offset=0&limit=50`, {
//           headers: { 'X-API-KEY': apiKey, 'x-chain': chain.toLowerCase() }
//         });
        
//         if (res.status === 429) return setStatus("RATE LIMITED");
//         if (!res.ok) return setStatus("UNSUPPORTED CHAIN"); 

//         const json = await res.json();
//         if (json.success && json.data?.items && isMounted) {
//           setHolders(json.data.items);
//           setStatus("LOADED");
//         } else {
//           setStatus("NO DATA");
//         }
//       } catch (err) {
//         setStatus("FETCH FAILED");
//       }
//     };

//     fetchHolders();
//     return () => { isMounted = false; };
//   }, [address, chain]);

//   return (
//     <div className="bg-[#0a0a0a] border border-zinc-800 rounded-2xl overflow-hidden flex flex-col h-[400px]">
//       <div className="bg-zinc-950 px-4 py-3 border-b border-zinc-800 flex justify-between items-center">
//         <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400">Top 50 Holders</h3>
//         <span className="text-[9px] font-mono text-zinc-500">{status}</span>
//       </div>

//       <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-1">
//         {holders.length === 0 ? (
//           <div className="h-full flex items-center justify-center text-[10px] text-zinc-600 font-mono uppercase">
//             {status}
//           </div>
//         ) : (
//           holders.map((h, i) => (
//             <div key={i} className="flex justify-between items-center py-1.5 px-2 hover:bg-zinc-900/50 rounded font-mono text-[11px] border border-transparent hover:border-zinc-800 transition-colors">
//               <div className="text-zinc-500 w-6">{i + 1}.</div>
//               <div className="flex-1 text-zinc-300">
//                 {h.owner.slice(0, 6)}...{h.owner.slice(-4)}
//               </div>
//               <div className="text-orange-500 font-black text-right">
//                 {h.ui_amount ? h.ui_amount.toLocaleString(undefined, { maximumFractionDigits: 2 }) : '0'}
//               </div>
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// }

// // --- MODULE 2: LIVE TAPE (SUPABASE REALTIME) ---
// function LiveTape({ address, chain }: { address: string, chain: string }) {
//   const [trades, setTrades] = useState<any[]>([]);
//   const [status, setStatus] = useState<string>("CONNECTING...");
//   const [isFetchingHistory, setIsFetchingHistory] = useState(false);
  
//   const offsetRef = useRef(50);
//   const fetchingRef = useRef(false);
  
//   const isSolana = chain.toLowerCase() === 'solana';
//   const isBase = chain.toLowerCase() === 'base';

//   useEffect(() => {
//     let isMounted = true;
//     let channel: any;

//     const initTape = async () => {
//       // 1. Fetch initial history via our local Next.js proxy
//       try {
//         const res = await fetch(`/api/history/${chain.toLowerCase()}/${address}?offset=0`);
//         const json = await res.json();
//         if (json.success && json.data?.items && isMounted) {
//           setTrades(json.data.items);
//         }
//       } catch (err) {
//         console.warn("[HISTORY] Proxy fetch failed.");
//       }

//       if (!isMounted) return;
      
//       // 2. Register with the Helius Webhook (Solana Only)
//       if (isSolana) {
//         fetch('/api/stream/solana', {
//           method: 'POST',
//           body: JSON.stringify({ address })
//         }).catch(console.error);
//       }

//       setStatus("SUPABASE LIVE");

//       // 3. Listen directly to Supabase Realtime (No Browser WebSockets!)
//       const tableName = isSolana ? 'solana_trades' : 'base_trades';
//       channel = supabase
//         .channel(`live_tape_${address}`)
//         .on(
//           'postgres_changes',
//           { event: 'INSERT', schema: 'public', table: tableName, filter: `token_address=eq.${address}` },
//           (payload) => {
//             if (isMounted) {
//               const newTrade = {
//                 side: payload.new.side,
//                 volumeUSD: payload.new.volume_usd,
//                 blockUnixTime: payload.new.block_unix_time,
//                 txHash: payload.new.tx_hash
//               };
//               // setTrades(prev => [newTrade, ...prev].slice(0, 50));
//               // Cap the DOM at 500 trades so the browser doesn't crash, but don't wipe out infinite scroll history!
//               setTrades(prev => [newTrade, ...prev].slice(0, Math.max(50, prev.length + 1)).slice(0, 500));
//             }
//           }
//         )
//         .subscribe();
//     };

//     initTape();

//     return () => {
//       isMounted = false;
//       if (channel) supabase.removeChannel(channel);
//     };
//   }, [address, chain]);

//   const handleScroll = async (e: React.UIEvent<HTMLDivElement>) => {
//     const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
//     const scrollDepth = scrollTop / (scrollHeight - clientHeight);
    
//     if (scrollDepth >= 0.70) {
//       if (fetchingRef.current || status.includes("ERROR") || status.includes("RATE")) return;
      
//       fetchingRef.current = true;
//       setIsFetchingHistory(true);

//       try {
//         // Hit our local proxy for infinite scroll
//         const res = await fetch(`/api/history/${chain.toLowerCase()}/${address}?offset=${offsetRef.current}`);
//         const json = await res.json();
        
//         if (json.success && json.data?.items) {
//           setTrades(prev => {
//             const newIds = new Set(json.data.items.map((i: any) => i.txHash));
//             const filteredPrev = prev.filter(p => !newIds.has(p.txHash));
//             return [...filteredPrev, ...json.data.items];
//           });
//           offsetRef.current += 50;
//         }
//       } catch (err) {
//         console.error("Failed to fetch historical chunk");
//       } finally {
//         fetchingRef.current = false;
//         setIsFetchingHistory(false);
//       }
//     }
//   };

//   return (
//     <div className="bg-[#0a0a0a] border border-zinc-800 rounded-2xl overflow-hidden flex flex-col h-[400px]">
//       <div className="bg-zinc-950 px-4 py-3 border-b border-zinc-800 flex justify-between items-center">
//         <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400">Live Tape</h3>
//         <div className="flex items-center gap-2">
//           <span className={`text-[9px] font-mono ${status.includes('ERROR') || status.includes('DISCONNECTED') || status.includes('RATE') ? 'text-red-500' : 'text-zinc-500'}`}>{status}</span>
//           <div className={`w-2 h-2 rounded-full ${status.includes('LIVE') ? 'bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'bg-red-500'}`}></div>
//         </div>
//       </div>

//       <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-1" onScroll={handleScroll}>
//         {trades.length === 0 ? (
//           <div className="h-full flex items-center justify-center text-[10px] text-zinc-600 font-mono uppercase">
//             AWAITING BLOCKS...
//           </div>
//         ) : (
//           <>
//             {trades.map((t, i) => {
//               const isBuy = t.side === 'buy';
//               const time = new Date((t.blockUnixTime || t.blockTime || Date.now() / 1000) * 1000).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
              
//               let usdVal = 0;
//               if (t.volumeUSD) usdVal = t.volumeUSD;
//               else if (t.base?.uiAmount && t.base?.price) usdVal = t.base.uiAmount * t.base.price;
//               else if (t.quote?.uiAmount && t.quote?.price) usdVal = t.quote.uiAmount * t.quote.price;

//               const value = usdVal > 0 ? `$${usdVal >= 1000 ? Math.round(usdVal).toLocaleString() : usdVal.toFixed(2)}` : 'N/A';
              
//               return (
//                 <div key={`${t.txHash || 'hash'}-${i}`} className="flex justify-between items-center py-1.5 px-2 hover:bg-zinc-900/50 rounded font-mono text-[11px] border border-transparent hover:border-zinc-800 transition-colors">
//                   <div className={`w-12 font-black ${isBuy ? 'text-green-500' : 'text-red-500'}`}>
//                     {isBuy ? 'BUY' : 'SELL'}
//                   </div>
//                   <div className="flex-1 text-zinc-300 text-right pr-4">
//                     {value}
//                   </div>
//                   <div className="text-zinc-600 w-16 text-right">
//                     {time}
//                   </div>
//                 </div>
//               );
//             })}
//             {isFetchingHistory && (
//               <div className="py-2 text-center text-[9px] text-zinc-600 font-mono animate-pulse uppercase">
//                 [ Fetching Logs... ]
//               </div>
//             )}
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

// // --- MAIN TERMINAL COMPONENT ---
// export default function TokenPage({ 
//   params,
//   searchParams 
// }: { 
//   params: Promise<{ chain: string, address: string }>,
//   searchParams: Promise<{ name?: string, symbol?: string }> 
// }) {
//   const resolvedParams = reactUse(params);
//   const resolvedSearchParams = reactUse(searchParams);
  
//   const { chain, address } = resolvedParams;
//   const urlName = resolvedSearchParams.name;
//   const urlSymbol = resolvedSearchParams.symbol;

//   const [tokenData, setTokenData] = useState<any>(null);
//   const [realCA, setRealCA] = useState<string>(address);
//   const [activeTab, setActiveTab] = useState<'TAPE' | 'HOLDERS'>('TAPE');

//   useEffect(() => {
//     async function initializeTerminal() {
//       const enriched = await enrichToken(address, chain);
//       const contractAddress = enriched?.address || address;
//       setRealCA(contractAddress);

//       try {
//         const res = await fetch(`https://api.dexscreener.com/latest/dex/tokens/${contractAddress}`);
//         const data = await res.json();
//         // If DexScreener has it, use their verified data
//         if (data.pairs && data.pairs.length > 0) return setTokenData(data.pairs[0]);
//       } catch (e) {
//         console.error("DexScreener sync failed");
//       }

//       // THE FIX: Use URL parameters if DexScreener is too slow, fallback to "NEW MINT" if URL is empty
//       setTokenData({
//         baseToken: { 
//           name: enriched?.name || urlName || "NEW MINT", 
//           symbol: enriched?.symbol || urlSymbol || "???" 
//         },
//         priceUsd: "0.00", 
//         priceChange: { h24: 0 }, 
//         fdv: 0, 
//         liquidity: { usd: 0 }, 
//         volume: { h24: 0 }
//       });
//     }

//     initializeTerminal();
//   }, [address, chain, urlName, urlSymbol]);

//   const widgetConfig = useMemo(() => {
//     const mappedChainId = CHAIN_MAP[chain.toLowerCase()];
//     if (!mappedChainId) return null;
//     return { integrator: 'fun-pump-pro', feeConfig: { fee: 0.005 }, theme: WIDGET_THEME, toChain: mappedChainId, toToken: realCA };
//   }, [chain, realCA]);

//   if (!tokenData) return (
//     <div className="min-h-screen bg-[#050505] flex items-center justify-center font-mono text-orange-500">
//       <div className="flex flex-col items-center gap-4">
//         <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
//         <p className="tracking-widest uppercase">Initializing {chain} Terminal...</p>
//       </div>
//     </div>
//   );

//   const safePrice = Number(tokenData?.priceUsd || 0).toFixed(8);
//   const safePriceChange = tokenData?.priceChange?.h24 || 0;

//   return (
//     <div className="min-h-screen bg-[#050505] text-white p-6 font-mono">
//       <nav className="mb-6">
//         <Link href="/" className="text-zinc-500 hover:text-orange-500 transition-colors text-sm font-bold">
//           &larr; BACK TO AGGREGATOR
//         </Link>
//       </nav>

//       <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-[1600px] mx-auto">
//         <div className="lg:col-span-8 space-y-6">
//           <header className="space-y-4">
//             <div className="flex justify-between items-end pb-4 border-b border-zinc-800">
//               <div>
//                 <h1 className="text-5xl font-black text-orange-500 italic uppercase">
//                   {tokenData?.baseToken?.name || 'UNKNOWN'} <span className="text-zinc-700 not-italic">/{tokenData?.baseToken?.symbol || '???'}</span>
//                 </h1>
//                 <p className="text-zinc-600 mt-2 text-xs font-bold uppercase tracking-tighter">CA: {realCA}</p>
//               </div>
//               <div className="text-right">
//                 <div className="text-4xl font-black text-green-400">${safePrice}</div>
//                 <div className={`text-sm font-black ${safePriceChange >= 0 ? 'text-green-500' : 'text-red-500'}`}>
//                   {safePriceChange >= 0 ? '▲' : '▼'} {safePriceChange}% (24H)
//                 </div>
//               </div>
//             </div>
            
//             <div className="grid grid-cols-4 gap-4 px-2">
//               <div>
//                 <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1">Liquidity</p>
//                 <p className="text-lg font-mono font-bold text-zinc-200">{formatCurrency(tokenData?.liquidity?.usd)}</p>
//               </div>
//               <div>
//                 <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1">Volume (24H)</p>
//                 <p className="text-lg font-mono font-bold text-zinc-200">{formatCurrency(tokenData?.volume?.h24)}</p>
//               </div>
//               <div>
//                 <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1">FDV / MCap</p>
//                 <p className="text-lg font-mono font-bold text-zinc-200">{formatCurrency(tokenData?.fdv)}</p>
//               </div>
//               <div>
//                 <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1">Txns (24H)</p>
//                 <div className="flex gap-2 text-sm font-mono font-bold">
//                   <span className="text-green-500">{tokenData?.txns?.h24?.buys || 0} B</span>
//                   <span className="text-zinc-600">/</span>
//                   <span className="text-red-500">{tokenData?.txns?.h24?.sells || 0} S</span>
//                 </div>
//               </div>
//             </div>
//           </header>

//           <div className="w-full h-[600px] bg-zinc-950 rounded-2xl border border-zinc-800 overflow-hidden relative shadow-[inset_0_0_50px_rgba(0,0,0,0.5)] mt-2">
//             <NativeChart address={realCA} chain={chain} />
//           </div>
//         </div>

//         <div className="lg:col-span-4 space-y-6">
//           <div className="space-y-4">
//             <div className="bg-orange-500 text-black px-4 py-2 rounded-t-2xl font-black text-xs uppercase tracking-widest shadow-[0_0_15px_rgba(249,115,22,0.3)]">
//               Execution Terminal
//             </div>
//             {widgetConfig ? (
//               <LiFiWidget key={`${chain}-${realCA}`} integrator="fun-pump-pro" config={widgetConfig} />
//             ) : (
//               <div className="p-8 bg-zinc-900 border border-zinc-800 rounded-b-2xl text-center text-zinc-500 text-xs uppercase font-black">
//                 Routing Not Supported for {chain}
//               </div>
//             )}
//           </div>
          
//           <div className="space-y-3">
//             <div className="flex gap-2">
//               <button 
//                 onClick={() => setActiveTab('TAPE')} 
//                 className={`px-4 py-2 rounded-lg text-[10px] font-black tracking-widest uppercase transition-all ${activeTab === 'TAPE' ? 'bg-orange-500 text-black shadow-[0_0_10px_rgba(249,115,22,0.3)]' : 'bg-zinc-900 text-zinc-500 hover:text-zinc-300'}`}
//               >
//                 Live Tape
//               </button>
//               <button 
//                 onClick={() => setActiveTab('HOLDERS')} 
//                 className={`px-4 py-2 rounded-lg text-[10px] font-black tracking-widest uppercase transition-all ${activeTab === 'HOLDERS' ? 'bg-orange-500 text-black shadow-[0_0_10px_rgba(249,115,22,0.3)]' : 'bg-zinc-900 text-zinc-500 hover:text-zinc-300'}`}
//               >
//                 Top Holders
//               </button>
//             </div>

//             {activeTab === 'TAPE' ? (
//               <LiveTape address={realCA} chain={chain} />
//             ) : (
//               <TopHolders address={realCA} chain={chain} />
//             )}
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }



'use client';

import { createClient } from '@supabase/supabase-js';
import { useState, useEffect, useMemo, useRef, use as reactUse } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { enrichToken } from '@/utils/enricher';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

const LiFiWidget = dynamic(() => import('@lifi/widget').then((mod) => mod.LiFiWidget), { ssr: false });
const NativeChart = dynamic(() => import('@/components/NativeChart'), { 
  ssr: false, 
  loading: () => <div className="w-full h-full flex items-center justify-center text-zinc-600 font-mono text-xs animate-pulse">MOUNTING CHART ENGINE...</div> 
});

// Tweaked theme to blend better with our dark UI
const WIDGET_THEME = {
  palette: { 
    mode: 'dark' as const, 
    primary: { main: '#f97316' },
    background: { default: 'transparent', paper: '#09090b' }
  },
  shape: { borderRadius: 12 },
  container: { border: '1px solid rgb(39, 39, 42)', borderRadius: '12px' },
};

const CHAIN_MAP: Record<string, number> = {
  'ethereum': 1, 'bsc': 56, 'base': 8453, 'solana': 1151111081099710 
};

const formatCurrency = (num: number) => {
  if (!num) return '$0.00';
  if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
  if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
  if (num >= 1e3) return `$${(num / 1e3).toFixed(2)}K`;
  return `$${num.toFixed(2)}`;
};

// --- MODULE 1: TOP HOLDERS ---
function TopHolders({ address, chain }: { address: string, chain: string }) {
  const [holders, setHolders] = useState<any[]>([]);
  const [status, setStatus] = useState<string>("LOADING...");

  useEffect(() => {
    let isMounted = true;
    const fetchHolders = async () => {
      const apiKey = process.env.NEXT_PUBLIC_BIRDEYE_API_KEY;
      if (!apiKey) return setStatus("MISSING API KEY");

      try {
        const res = await fetch(`https://public-api.birdeye.so/defi/v3/token/holder?address=${address}&offset=0&limit=50`, {
          headers: { 'X-API-KEY': apiKey, 'x-chain': chain.toLowerCase() }
        });
        
        if (res.status === 429) return setStatus("RATE LIMITED");
        if (!res.ok) return setStatus("UNSUPPORTED CHAIN"); 

        const json = await res.json();
        if (json.success && json.data?.items && isMounted) {
          setHolders(json.data.items);
          setStatus("LOADED");
        } else {
          setStatus("NO DATA");
        }
      } catch (err) {
        setStatus("FETCH FAILED");
      }
    };

    fetchHolders();
    return () => { isMounted = false; };
  }, [address, chain]);

  return (
    <div className="bg-[#0a0a0a] border border-zinc-800 rounded-2xl overflow-hidden flex flex-col h-[400px]">
      <div className="bg-zinc-950 px-4 py-3 border-b border-zinc-800 flex justify-between items-center">
        <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400">Top 50 Holders</h3>
        <span className="text-[9px] font-mono text-zinc-500">{status}</span>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-1">
        {holders.length === 0 ? (
          <div className="h-full flex items-center justify-center text-[10px] text-zinc-600 font-mono uppercase">
            {status}
          </div>
        ) : (
          holders.map((h, i) => (
            <div key={i} className="flex justify-between items-center py-1.5 px-2 hover:bg-zinc-900/50 rounded font-mono text-[11px] border border-transparent hover:border-zinc-800 transition-colors">
              <div className="text-zinc-500 w-6">{i + 1}.</div>
              <div className="flex-1 text-zinc-300">
                {h.owner.slice(0, 6)}...{h.owner.slice(-4)}
              </div>
              <div className="text-orange-500 font-black text-right">
                {h.ui_amount ? h.ui_amount.toLocaleString(undefined, { maximumFractionDigits: 2 }) : '0'}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// --- MODULE 2: LIVE TAPE (SUPABASE REALTIME) ---
function LiveTape({ address, chain }: { address: string, chain: string }) {
  const [trades, setTrades] = useState<any[]>([]);
  const [status, setStatus] = useState<string>("CONNECTING...");
  const [isFetchingHistory, setIsFetchingHistory] = useState(false);
  
  const offsetRef = useRef(50);
  const fetchingRef = useRef(false);
  
  const isSolana = chain.toLowerCase() === 'solana';

  useEffect(() => {
    let isMounted = true;
    let channel: any; 

    const initTape = async () => {
      // 1. Ask Supabase for history FIRST to bypass Birdeye rate limits what the fuck 
      const tableName = isSolana ? 'solana_trades' : 'base_trades';
      
      const { data: dbHistory, error } = await supabase
        .from(tableName)
        .select('*')
        .eq('token_address', address)
        .order('block_unix_time', { ascending: false })
        .limit(50);

      if (dbHistory && dbHistory.length > 0 && isMounted) {
        console.log(`🟢 [HISTORY HIT] Loaded ${dbHistory.length} trades from Supabase`);
        // Map DB snake_case to UI camelCase
        const formattedHistory = dbHistory.map(t => ({
          side: t.side,
          volumeUSD: t.volume_usd,
          blockUnixTime: t.block_unix_time,
          txHash: t.tx_hash
        }));
        setTrades(formattedHistory);
      } else {
        // 2. ONLY fallback to Birdeye if Supabase has zero data for this coin
        try {
          console.log(`🟡 [HISTORY MISS] Fetching from Birdeye...`);
          const res = await fetch(`/api/history/${chain.toLowerCase()}/${address}?offset=0`);
          const json = await res.json();
          if (json.success && json.data?.items && isMounted) {
            setTrades(json.data.items);
          }
        } catch (err) { 
          console.warn("[HISTORY] Birdeye proxy fetch failed."); 
        }
      }

      if (!isMounted) return;
      
      // 3. Register Webhook and start Realtime subscription
      if (isSolana) {
        fetch('/api/stream/solana', { method: 'POST', body: JSON.stringify({ address }) }).catch(console.error);
      }

      setStatus("SUPABASE LIVE");

      const channelName = `live_tape_${address}`;
      const existingChannel = supabase.getChannels().find(c => c.topic === `realtime:public:${tableName}:token_address=eq.${address}`);
      if (existingChannel) await supabase.removeChannel(existingChannel);

      channel = supabase
        .channel(channelName)
        .on(
          'postgres_changes',
          { event: 'INSERT', schema: 'public', table: tableName, filter: `token_address=eq.${address}` },
          (payload) => {
            if (isMounted) {
              const newTrade = {
                side: payload.new.side,
                volumeUSD: payload.new.volume_usd,
                blockUnixTime: payload.new.block_unix_time,
                txHash: payload.new.tx_hash
              };
              setTrades(prev => [newTrade, ...prev].slice(0, Math.max(50, prev.length + 1)).slice(0, 500));
            }
          }
        )
        .subscribe();
    };

    initTape();

    return () => {
      isMounted = false;
      if (channel) supabase.removeChannel(channel);
    };
  }, [address, chain, isSolana]);

  const handleScroll = async (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    const scrollDepth = scrollTop / (scrollHeight - clientHeight);
    
    if (scrollDepth >= 0.70) {
      if (fetchingRef.current || status.includes("ERROR") || status.includes("RATE")) return;
      
      fetchingRef.current = true;
      setIsFetchingHistory(true);

      try {
        const res = await fetch(`/api/history/${chain.toLowerCase()}/${address}?offset=${offsetRef.current}`);
        const json = await res.json();
        
        if (json.success && json.data?.items) {
          setTrades(prev => {
            const newIds = new Set(json.data.items.map((i: any) => i.txHash));
            const filteredPrev = prev.filter(p => !newIds.has(p.txHash));
            return [...filteredPrev, ...json.data.items];
          });
          offsetRef.current += 50;
        }
      } catch (err) {
        console.error("Failed to fetch historical chunk");
      } finally {
        fetchingRef.current = false;
        setIsFetchingHistory(false);
      }
    }
  };

  return (
    <div className="bg-[#0a0a0a] border border-zinc-800 rounded-2xl overflow-hidden flex flex-col h-[400px]">
      <div className="bg-zinc-950 px-4 py-3 border-b border-zinc-800 flex justify-between items-center">
        <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400">Live Tape</h3>
        <div className="flex items-center gap-2">
          <span className={`text-[9px] font-mono ${status.includes('ERROR') || status.includes('DISCONNECTED') || status.includes('RATE') ? 'text-red-500' : 'text-zinc-500'}`}>{status}</span>
          <div className={`w-2 h-2 rounded-full ${status.includes('LIVE') ? 'bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'bg-red-500'}`}></div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-1" onScroll={handleScroll}>
        {trades.length === 0 ? (
          <div className="h-full flex items-center justify-center text-[10px] text-zinc-600 font-mono uppercase">
            AWAITING BLOCKS...
          </div>
        ) : (
          <>
            {trades.map((t, i) => {
              const isBuy = t.side === 'buy';
              const time = new Date((t.blockUnixTime || t.blockTime || Date.now() / 1000) * 1000).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
              
              let usdVal = 0;
              if (t.volumeUSD) usdVal = t.volumeUSD;
              else if (t.base?.uiAmount && t.base?.price) usdVal = t.base.uiAmount * t.base.price;
              else if (t.quote?.uiAmount && t.quote?.price) usdVal = t.quote.uiAmount * t.quote.price;

              const value = usdVal > 0 ? `$${usdVal >= 1000 ? Math.round(usdVal).toLocaleString() : usdVal.toFixed(2)}` : 'N/A';
              
              return (
                <div key={`${t.txHash || 'hash'}-${i}`} className="flex justify-between items-center py-1.5 px-2 hover:bg-zinc-900/50 rounded font-mono text-[11px] border border-transparent hover:border-zinc-800 transition-colors">
                  <div className={`w-12 font-black ${isBuy ? 'text-green-500' : 'text-red-500'}`}>
                    {isBuy ? 'BUY' : 'SELL'}
                  </div>
                  <div className="flex-1 text-zinc-300 text-right pr-4">
                    {value}
                  </div>
                  <div className="text-zinc-600 w-16 text-right">
                    {time}
                  </div>
                </div>
              );
            })}
            {isFetchingHistory && (
              <div className="py-2 text-center text-[9px] text-zinc-600 font-mono animate-pulse uppercase">
                [ Fetching Logs... ]
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

// --- MODULE 3: RETAIL EXECUTION COCKPIT ---
function ExecutionCockpit({ tokenSymbol, chain, widgetConfig }: { tokenSymbol: string, chain: string, widgetConfig: any }) {
  const [mode, setMode] = useState<'BUY' | 'SELL'>('BUY');
  const [amount, setAmount] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);

  const isSolana = chain.toLowerCase() === 'solana';
  const nativeSymbol = isSolana ? 'SOL' : 'ETH';
  const quickAmounts = isSolana ? ['0.1', '0.5', '1.0', 'MAX'] : ['0.01', '0.05', '0.1', 'MAX'];

  return (
    <div className="bg-[#050505] border border-zinc-800 rounded-2xl overflow-hidden flex flex-col shadow-[0_0_20px_rgba(0,0,0,0.8)] w-full">
      {/* Header Tabs */}
      <div className="flex text-xs font-black tracking-widest uppercase">
        <button 
          onClick={() => setMode('BUY')}
          className={`flex-1 py-4 transition-colors ${mode === 'BUY' ? 'bg-green-500/10 text-green-500 border-b-2 border-green-500' : 'bg-zinc-950 text-zinc-500 hover:text-zinc-300 border-b-2 border-zinc-900'}`}
        >
          Buy {tokenSymbol}
        </button>
        <button 
          onClick={() => setMode('SELL')}
          className={`flex-1 py-4 transition-colors ${mode === 'SELL' ? 'bg-red-500/10 text-red-500 border-b-2 border-red-500' : 'bg-zinc-950 text-zinc-500 hover:text-zinc-300 border-b-2 border-zinc-900'}`}
        >
          Sell {tokenSymbol}
        </button>
      </div>

      {/* Main Input Area */}
      <div className="p-4 space-y-4">
        {/* Slippage & Settings Bar */}
        <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500">
          <span>SLIPPAGE: <span className="text-orange-500 font-bold">1.5%</span></span>
          <button className="hover:text-zinc-300 transition-colors tracking-widest uppercase font-bold">⚙️ Settings</button>
        </div>

        {/* Amount Input */}
        <div className="relative">
          <input 
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-5 px-4 text-3xl font-black text-zinc-200 focus:outline-none focus:border-orange-500/50 transition-colors placeholder-zinc-800 font-mono"
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2 bg-zinc-900 px-3 py-1.5 rounded-lg border border-zinc-800">
            <span className="text-sm font-bold text-zinc-300">{mode === 'BUY' ? nativeSymbol : tokenSymbol}</span>
          </div>
        </div>

        {/* Quick Amount Pills */}
        <div className="flex gap-2">
          {quickAmounts.map((amt) => (
            <button 
              key={amt}
              onClick={() => setAmount(amt === 'MAX' ? '100' : amt)}
              className="flex-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg py-2.5 text-[11px] font-mono font-bold text-zinc-400 hover:text-zinc-200 transition-all"
            >
              {amt}
            </button>
          ))}
        </div>

        {/* Execute Button */}
        <button 
          className={`w-full py-4 rounded-xl font-black tracking-widest uppercase text-sm transition-all shadow-[0_0_15px_rgba(0,0,0,0.5)] ${
            mode === 'BUY' 
              ? 'bg-green-500 hover:bg-green-400 text-black hover:shadow-[0_0_20px_rgba(34,197,94,0.4)]' 
              : 'bg-red-500 hover:bg-red-400 text-white hover:shadow-[0_0_20px_rgba(239,68,68,0.4)]'
          }`}
        >
          {mode === 'BUY' ? 'Quick Buy' : 'Quick Sell'}
        </button>
      </div>

      {/* Advanced Toggle Footer */}
      <div className="border-t border-zinc-900 bg-zinc-950/50 p-3">
        <button 
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="w-full flex justify-between items-center text-[10px] font-mono font-bold text-zinc-500 hover:text-orange-500 transition-colors uppercase tracking-widest"
        >
          <span>Advanced Routing (Li.Fi)</span>
          <span>{showAdvanced ? '▲ CLOSE' : '▼ OPEN'}</span>
        </button>
      </div>

      {/* Hidden Li.Fi Widget */}
      {showAdvanced && (
        <div className="p-2 border-t border-zinc-900 bg-[#09090b]">
          {widgetConfig ? (
            <div className="origin-top w-full">
              <LiFiWidget integrator="fun-pump-pro" config={widgetConfig} />
            </div>
          ) : (
             <div className="text-center text-zinc-500 text-xs py-4 font-mono">Routing Not Supported</div>
          )}
        </div>
      )}
    </div>
  );
}

// --- MAIN TERMINAL COMPONENT ---
export default function TokenPage({ 
  params,
  searchParams 
}: { 
  params: Promise<{ chain: string, address: string }>,
  searchParams: Promise<{ name?: string, symbol?: string }> 
}) {
  const resolvedParams = reactUse(params);
  const resolvedSearchParams = reactUse(searchParams);
  
  const { chain, address } = resolvedParams;
  const urlName = resolvedSearchParams.name;
  const urlSymbol = resolvedSearchParams.symbol;

  const [tokenData, setTokenData] = useState<any>(null);
  const [realCA, setRealCA] = useState<string>(address);
  const [activeTab, setActiveTab] = useState<'TAPE' | 'HOLDERS'>('TAPE');

  useEffect(() => {
    async function initializeTerminal() {
      const enriched = await enrichToken(address, chain);
      const contractAddress = enriched?.address || address;
      setRealCA(contractAddress);

      try {
        const res = await fetch(`https://api.dexscreener.com/latest/dex/tokens/${contractAddress}`);
        const data = await res.json();
        if (data.pairs && data.pairs.length > 0) return setTokenData(data.pairs[0]);
      } catch (e) {
        console.error("DexScreener sync failed");
      }

      setTokenData({
        baseToken: { 
          name: enriched?.name || urlName || "NEW MINT", 
          symbol: enriched?.symbol || urlSymbol || "???" 
        },
        priceUsd: "0.00", 
        priceChange: { h24: 0 }, 
        fdv: 0, 
        liquidity: { usd: 0 }, 
        volume: { h24: 0 }
      });
    }

    initializeTerminal();
  }, [address, chain, urlName, urlSymbol]);

  const widgetConfig = useMemo(() => {
    const mappedChainId = CHAIN_MAP[chain.toLowerCase()];
    if (!mappedChainId) return null;
    return { integrator: 'fun-pump-pro', feeConfig: { fee: 0.005 }, theme: WIDGET_THEME, toChain: mappedChainId, toToken: realCA };
  }, [chain, realCA]);

  if (!tokenData) return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center font-mono text-orange-500">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="tracking-widest uppercase">Initializing {chain} Terminal...</p>
      </div>
    </div>
  );

  const safePrice = Number(tokenData?.priceUsd || 0).toFixed(8);
  const safePriceChange = tokenData?.priceChange?.h24 || 0;

  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 font-mono">
      <nav className="mb-6">
        <Link href="/" className="text-zinc-500 hover:text-orange-500 transition-colors text-sm font-bold">
          &larr; BACK TO AGGREGATOR
        </Link>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-[1600px] mx-auto">
        <div className="lg:col-span-8 space-y-6">
          <header className="space-y-4">
            <div className="flex justify-between items-end pb-4 border-b border-zinc-800">
              <div>
                <h1 className="text-5xl font-black text-orange-500 italic uppercase">
                  {tokenData?.baseToken?.name || 'UNKNOWN'} <span className="text-zinc-700 not-italic">/{tokenData?.baseToken?.symbol || '???'}</span>
                </h1>
                <p className="text-zinc-600 mt-2 text-xs font-bold uppercase tracking-tighter">CA: {realCA}</p>
              </div>
              <div className="text-right">
                <div className="text-4xl font-black text-green-400">${safePrice}</div>
                <div className={`text-sm font-black ${safePriceChange >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {safePriceChange >= 0 ? '▲' : '▼'} {safePriceChange}% (24H)
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-4 gap-4 px-2">
              <div>
                <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1">Liquidity</p>
                <p className="text-lg font-mono font-bold text-zinc-200">{formatCurrency(tokenData?.liquidity?.usd)}</p>
              </div>
              <div>
                <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1">Volume (24H)</p>
                <p className="text-lg font-mono font-bold text-zinc-200">{formatCurrency(tokenData?.volume?.h24)}</p>
              </div>
              <div>
                <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1">FDV / MCap</p>
                <p className="text-lg font-mono font-bold text-zinc-200">{formatCurrency(tokenData?.fdv)}</p>
              </div>
              <div>
                <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1">Txns (24H)</p>
                <div className="flex gap-2 text-sm font-mono font-bold">
                  <span className="text-green-500">{tokenData?.txns?.h24?.buys || 0} B</span>
                  <span className="text-zinc-600">/</span>
                  <span className="text-red-500">{tokenData?.txns?.h24?.sells || 0} S</span>
                </div>
              </div>
            </div>
          </header>

          <div className="w-full h-[600px] bg-zinc-950 rounded-2xl border border-zinc-800 overflow-hidden relative shadow-[inset_0_0_50px_rgba(0,0,0,0.5)] mt-2">
            <NativeChart address={realCA} chain={chain} />
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          
          <ExecutionCockpit 
            tokenSymbol={tokenData?.baseToken?.symbol || 'TOKEN'} 
            chain={chain} 
            widgetConfig={widgetConfig} 
          />
          
          <div className="space-y-3">
            <div className="flex gap-2">
              <button 
                onClick={() => setActiveTab('TAPE')} 
                className={`px-4 py-2 rounded-lg text-[10px] font-black tracking-widest uppercase transition-all ${activeTab === 'TAPE' ? 'bg-orange-500 text-black shadow-[0_0_10px_rgba(249,115,22,0.3)]' : 'bg-zinc-900 text-zinc-500 hover:text-zinc-300'}`}
              >
                Live Tape
              </button>
              <button 
                onClick={() => setActiveTab('HOLDERS')} 
                className={`px-4 py-2 rounded-lg text-[10px] font-black tracking-widest uppercase transition-all ${activeTab === 'HOLDERS' ? 'bg-orange-500 text-black shadow-[0_0_10px_rgba(249,115,22,0.3)]' : 'bg-zinc-900 text-zinc-500 hover:text-zinc-300'}`}
              >
                Top Holders
              </button>
            </div>

            {activeTab === 'TAPE' ? (
              <LiveTape address={realCA} chain={chain} />
            ) : (
              <TopHolders address={realCA} chain={chain} />
            )}
          </div>

        </div> 
      </div>
    </div>
  );
}