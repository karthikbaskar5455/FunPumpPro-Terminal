// import { useEffect, useState } from 'react';

// const PUMP_FUN_PROGRAM = "6EF8rrecthR5Dkzon8Nwu78hRvfCKubJ14M5uBEwF6P";

// export function useOmnichainStream(chain: string = 'solana') {
//   const [events, setEvents] = useState<any[]>([]);
//   const heliusKey = process.env.NEXT_PUBLIC_HELIUS_API_KEY;

//   useEffect(() => {
//     if (chain !== 'solana' || !heliusKey) return;

//     const ws = new WebSocket(`wss://mainnet.helius-rpc.com/?api-key=${heliusKey}`);

//     ws.onopen = () => {
//       ws.send(JSON.stringify({
//         jsonrpc: "2.0",
//         id: 1,
//         method: "logsSubscribe",
//         params: [
//           { mentions: [PUMP_FUN_PROGRAM] },
//           { commitment: "processed" }
//         ]
//       }));
//     };

//     ws.onmessage = (event) => {

//       try{
//         const data = JSON.parse(event.data);
//         if (data.params?.result?.value?.logs) {
//           const logs = data.params.result.value.logs as string[];
//           const isMint = logs.some(log => log.includes("Program log: Instruction: Create"));
          
//           if (isMint) {
//             const newSignature = data.params.result.value.signature;
            
//             setEvents((prev) => {
//               // RATIONAL FIX: Check if we already have this signature to prevent React duplicate key errors
//               if (prev.some(t => t.id === newSignature)) return prev;

//               return [
//                 {
//                   id: newSignature,
//                   address: newSignature, 
//                   chain: 'solana',
//                   type: 'MINT',
//                   timestamp: new Date().toISOString(),
//                 },
//                 ...prev
//               ].slice(0, 20);
//             });
//           }
//         }
//       }
//       catch( error ){
//         // THE FIX: Catch non-JSON text errors (like "usage cap exceeded") without crashing React
//         console.warn("[SOLANA WS] Received non-JSON payload from RPC:", event.data);
//       }



//     };

//     return () => ws.close();
//   }, [chain, heliusKey]);

//   return events;
// }
import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export function useOmnichainStream(chain: string = 'solana') {
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    if (chain !== 'solana') return;
    let isMounted = true;

    const fetchInitial = async () => {
      const { data } = await supabase
        .from('solana_mints')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(20);

      if (data && isMounted) {
        setEvents(data.map(d => ({
          id: d.id,
          address: d.id,
          chain: 'solana',
          type: 'MINT',
          timestamp: d.created_at,
          name: d.name,
          symbol: d.symbol,
          image: d.image // FETCH IMAGE FROM DB
        })));
      }
    };
    fetchInitial();

    const channel = supabase
      .channel('live_solana_mints')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'solana_mints' },
        (payload) => {
          if (!isMounted) return;
          const newMint = {
            id: payload.new.id,
            address: payload.new.id,
            chain: 'solana',
            type: 'MINT',
            timestamp: payload.new.created_at,
            name: payload.new.name,
            symbol: payload.new.symbol,
            image: payload.new.image // STREAM IMAGE LIVE
          };
          setEvents(prev => [newMint, ...prev].slice(0, 20));
        }
      )
      .subscribe();

    return () => {
      isMounted = false;
      supabase.removeChannel(channel);
    };
  }, [chain]);

  return events;
}