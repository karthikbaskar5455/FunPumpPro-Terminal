import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);
const heliusKey = process.env.NEXT_PUBLIC_HELIUS_API_KEY!;

const IGNORED_MINTS = [
  "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v", // USDC
  "Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB", // USDT
  "So11111111111111111111111111111111111111112",  // WSOL
  "mSoLzYCxHdYgdzU16g5QSh3i5K3z3KZK7ytfqcJm7So",  // mSOL
  "J1toso1uCk3RLmjorhTtrVwY9HJ7X8V9yYac6Y7kGCPn", // Jito SOL
  "J1AE56VmY4b5MWwsMM4PZbBz1sCBYubQT6BAQtcn2BVr"  // Jito LST
];

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!body || !Array.isArray(body)) return NextResponse.json({ status: 'ignored' });

    const mintsToInsert = [];

    for (const tx of body) {
      if (tx.type === 'TOKEN_MINT' && tx.tokenTransfers && tx.tokenTransfers.length > 0) {
        const mintAddress = tx.tokenTransfers[0].mint;
        
        if (IGNORED_MINTS.includes(mintAddress)) continue;

        let name = "Unknown";
        let symbol = "???";
        let image = ""; // THE FIX: Initialize image variable

        try {
          const rpcRes = await fetch(`https://mainnet.helius-rpc.com/?api-key=${heliusKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              jsonrpc: '2.0',
              id: 'metadata-fetch',
              method: 'getAsset',
              params: { id: mintAddress }
            }),
          });
          const rpcData = await rpcRes.json();
          
          if (rpcData?.result?.content?.metadata) {
            name = rpcData.result.content.metadata.name || name;
            symbol = rpcData.result.content.metadata.symbol || symbol;
          }
          // THE FIX: Extract the image URL directly from the contract metadata
          if (rpcData?.result?.content?.links?.image) {
            image = rpcData.result.content.links.image;
          }
        } catch (e) {
          console.warn("RPC Metadata fetch failed for:", mintAddress);
        }

        mintsToInsert.push({
          id: mintAddress,
          name: name,
          symbol: symbol,
          image: image // Pass it to Supabase
        });
      }
    }

    if (mintsToInsert.length > 0) {
      const { error } = await supabase.from('solana_mints').upsert(mintsToInsert, { onConflict: 'id' });
      if (error) throw error;
      
      const m = mintsToInsert[0];
      console.log(`🚀 [SOLANA] New Coin Detected: ${m.name} (${m.symbol})`);
    }

    return NextResponse.json({ status: 'success' });
  } catch (error) {
    console.error("Solana Mint Webhook Error:", error);
    return NextResponse.json({ status: 'error' }, { status: 500 });
  }
}