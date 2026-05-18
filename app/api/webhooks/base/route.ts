import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
const WETH_BASE = "0x4200000000000000000000000000000000000006".toLowerCase();
const RPC_URL = process.env.NEXT_PUBLIC_ALCHEMY_BASE_RPC_URL!; 

const FACTORIES = [
  "0x33128a8fC170d0301d8475054488950ea759E0FC".toLowerCase(), // Uniswap V3
  "0x420DD381b31aEf6683db6B902084cB0FFeCE40dA".toLowerCase(), // Aerodrome
  "0x5e7BB104d84c7CB9B682AaC2F3d509f5F406809A".toLowerCase(), // Aerodrome Slipstream
  "0x3027b6867E14b4e339F2e6162269E9c72e90D394".toLowerCase(), // Alien Base
  "0x71524B4f97c5823E79347d7607bc3D39bc7a13ad".toLowerCase()  // SushiSwap
];

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (body.logs && body.logs.length > 0) {
      for (const log of body.logs) {
        if (FACTORIES.includes(log.address.toLowerCase())) {
          
          if (!log.topic1 || !log.topic2) continue;
          const t0 = "0x" + log.topic1.slice(-40).toLowerCase();
          const t1 = "0x" + log.topic2.slice(-40).toLowerCase();
          const targetCA = t0 === WETH_BASE ? t1 : t0;

          // 1. Fetch metadata via Alchemy RPC
          const [nameRes, symbolRes] = await Promise.all([
            fetch(RPC_URL, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "eth_call", params: [{ to: targetCA, data: "0x06fdde03" }, "latest"] })
            }).then(r => r.json()),
            fetch(RPC_URL, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ jsonrpc: "2.0", id: 2, method: "eth_call", params: [{ to: targetCA, data: "0x95d89b41" }, "latest"] })
            }).then(r => r.json())
          ]);

          const decode = (hex: string) => {
            if (!hex || hex === '0x' || hex.length < 130) return null;
            let str = '';
            for (let i = 130; i < hex.length; i += 2) {
              const charCode = parseInt(hex.substring(i, i + 2), 16);
              if (charCode === 0) break;
              if (charCode >= 32 && charCode <= 126) str += String.fromCharCode(charCode);
            }
            return str.trim();
          };

          const name = decode(nameRes?.result) || "New Token";
          const symbol = decode(symbolRes?.result) || "???";

          // 2. Save to Supabase (Full enrichment)
          const { error } = await supabase.from('base_mints').insert([{ 
            id: targetCA, 
            name: name, 
            symbol: symbol 
          }]);
          
          if (!error) console.log(`🔥 DB SUCCESS: ${name} (${symbol}) saved.`);
          break; 
        }
      }
    }
    return NextResponse.json({ status: 'success' });
  } catch (err) { 
    return NextResponse.json({ status: 'error' }, { status: 500 }); 
  }
}