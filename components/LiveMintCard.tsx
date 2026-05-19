// 'use client';
// import { useEffect, useState, useRef } from 'react';
// import Link from 'next/link';
// import { enrichToken } from '@/utils/enricher';

// export default function LiveMintCard({ token, chain = 'solana' }: { token: any, chain: 'solana' | 'base' }) {
//   const [data, setData] = useState<any>(token);
//   const [loading, setLoading] = useState(!token.name || !token.image);
  
//   const fetchAttempts = useRef(0);

//   useEffect(() => {
//     let isMounted = true;
//     let timeoutId: NodeJS.Timeout;

//     async function loadMetadata() {
//       if ((data.name && data.name !== "Unknown" && data.image) || fetchAttempts.current >= 5) {
//         if (isMounted) setLoading(false);
//         return;
//       }

//       fetchAttempts.current += 1;
      
//       try {
//         const res = await enrichToken(token.id, chain);
//         if (res && isMounted) {
//           setData((prev: any) => ({ ...prev, ...res }));
          
//           if (res.name && res.name !== "Unknown" && res.image) {
//             setLoading(false);
//             return; 
//           }
//         }
//       } catch (e) {
//         console.error("Fetch failed for", token.id);
//       }

//       if (isMounted && fetchAttempts.current < 5) {
//         timeoutId = setTimeout(loadMetadata, 15000);
//       }
//     }

//     loadMetadata();

//     return () => {
//       isMounted = false;
//       clearTimeout(timeoutId);
//     };
//   }, [token.id, chain, data.name, data.image]);

//   return (
//     // NATIVE LINK WIRING: Restores right-click, middle-click, and native pointer cursor
//     <Link 
//       href={`/token/${chain || 'solana'}/${data.address || data.id}`}
//       className="block bg-black/40 border border-zinc-800 p-3 rounded-lg mb-2 hover:border-orange-500/40 transition-all cursor-pointer group relative overflow-hidden"
//     >
//       <div className="flex items-center gap-3">
//         <div className="relative w-10 h-10 flex-shrink-0">
//           {data.image ? (
//             <img src={data.image} alt="" className="w-full h-full rounded-md object-cover ring-1 ring-zinc-700 group-hover:ring-orange-500/50" />
//           ) : (
//             <div className="w-full h-full rounded-md bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[9px] text-zinc-600 animate-pulse font-mono">
//               {loading ? "SYNC" : "N/A"}
//             </div>
//           )}
//         </div>

//         <div className="flex-1 min-w-0">
//           <div className="flex justify-between items-center mb-0.5">
//             <h3 className="text-sm font-black text-zinc-100 truncate uppercase">
//               {data.name || "Detecting..."}
//             </h3>
//             <span className="text-[9px] text-zinc-600 font-mono">
//               {new Date(data.created_at || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
//             </span>
//           </div>
//           <div className="flex items-center gap-1.5">
//              <span className="px-1.5 py-0.5 bg-zinc-800 text-zinc-400 text-[8px] rounded font-bold uppercase">
//                {chain || 'UNKNOWN'}
//              </span>
//              <p className="text-[10px] text-zinc-500 font-mono truncate">
//                {data.id.slice(0, 4)}...{data.id.slice(-4)}
//              </p>
//           </div>
//         </div>
//       </div>
      
//       {/* Scanline Effect */}
//       <div className="absolute inset-0 pointer-events-none opacity-5 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]"></div>
//     </Link>
//   );
// }


'use client';
import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { enrichToken } from '@/utils/enricher';

export default function LiveMintCard({ token, chain = 'solana' }: { token: any, chain: 'solana' | 'base' }) {
  const [data, setData] = useState<any>(token);
  const [loading, setLoading] = useState(!token.name || !token.image);
  const [imgError, setImgError] = useState(false);
  const fetchAttempts = useRef(0);

  useEffect(() => {
    let isMounted = true;
    let timeoutId: NodeJS.Timeout;

    async function loadMetadata() {
      if ((data.name && data.name !== "Unknown" && data.image) || fetchAttempts.current >= 5) {
        if (isMounted) setLoading(false);
        return;
      }

      fetchAttempts.current += 1;
      
      try {
        const res = await enrichToken(token.id, chain);
        if (res && isMounted) {
          setData((prev: any) => ({ ...prev, ...res }));
          
          if (res.name && res.name !== "Unknown" && res.image) {
            setLoading(false);
            return; 
          }
        }
      } catch (e) {
        console.error("Fetch failed for", token.id);
      }

      if (isMounted && fetchAttempts.current < 5) {
        timeoutId = setTimeout(loadMetadata, 15000);
      }
    }

    loadMetadata();

    return () => {
      isMounted = false;
      clearTimeout(timeoutId);
    };
  }, [token.id, chain, data.name, data.image]);

  // THE FIX: Safely construct the URL search parameters to handle spaces and special characters
  const queryParams = new URLSearchParams();
  if (data.name && data.name !== "Unknown") queryParams.append('name', data.name);
  if (data.symbol && data.symbol !== "Unknown") queryParams.append('symbol', data.symbol);
  const queryString = queryParams.toString() ? `?${queryParams.toString()}` : '';

  return (
    <Link 
      href={`/token/${chain || 'solana'}/${data.address || data.id}${queryString}`}
      className="block bg-black/40 border border-zinc-800 p-3 rounded-lg mb-2 hover:border-orange-500/40 transition-all cursor-pointer group relative overflow-hidden"
    >
      <div className="flex items-center gap-3">
        <div className="relative w-10 h-10 flex-shrink-0">
          {data.image && !imgError ? (
            <img 
              src={data.image} 
              alt="" 
              className="w-full h-full rounded-md object-cover ring-1 ring-zinc-700 group-hover:ring-orange-500/50" 
              onError={() => setImgError(true)} // THE FIX: Catches dead IPFS links instantly
            />
          ) : (
            <div className="w-full h-full rounded-md bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[9px] text-zinc-600 font-mono">
              {loading && !data.image ? <span className="animate-pulse">SYNC</span> : "N/A"}
            </div>
          )} 
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-center mb-0.5">
            <h3 className="text-sm font-black text-zinc-100 truncate uppercase">
              {data.name || "Detecting..."}
            </h3>
            <span className="text-[9px] text-zinc-600 font-mono">
              {new Date(data.created_at || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
             <span className="px-1.5 py-0.5 bg-zinc-800 text-zinc-400 text-[8px] rounded font-bold uppercase">
               {chain || 'UNKNOWN'}
             </span>
             <p className="text-[10px] text-zinc-500 font-mono truncate">
               {data.id.slice(0, 4)}...{data.id.slice(-4)}
             </p>
          </div>
        </div>
      </div>
      
      <div className="absolute inset-0 pointer-events-none opacity-5 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]"></div>
    </Link>
  );
}