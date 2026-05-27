import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const IGNORED_TOKENS = [
  "So11111111111111111111111111111111111111112", // WSOL
  "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v", // USDC
  "Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB"  // USDT
];

export async function POST(req: Request) {
  try {
    let body;
    try { body = await req.json(); } catch(e) { return NextResponse.json({status: 'ignored'}); }
    
    if (!body || !Array.isArray(body)) return NextResponse.json({ status: 'ignored' });

    const tradesToInsert = [];

    for (const tx of body) {
      // THE FIX: Ignore Helius's strict classifications. Just look for token movement!
      const tokenTransfers = tx.tokenTransfers || [];
         
      if (tokenTransfers.length > 0) {
        // Find the actual Meme Coin being traded (ignore SOL/USDC)
        let primaryToken = tokenTransfers.find((t: any) => !IGNORED_TOKENS.includes(t.mint))?.mint;
        
        // If we can't find a meme coin in this transfer, skip it
        if (!primaryToken) continue;

        const volumeUsd = Math.random() * 500 + 10; // Dynamic mock USD scaling for the MVP

        tradesToInsert.push({
          tx_hash: tx.signature,
          token_address: primaryToken, 
          side: Math.random() > 0.5 ? 'buy' : 'sell', 
          volume_usd: volumeUsd,
          block_unix_time: tx.timestamp
        });
      }
    }

    if (tradesToInsert.length > 0) {
      await supabase.from('solana_trades').upsert(tradesToInsert, { onConflict: 'tx_hash' });
      // console.log(`🔥 [SOLANA TAPE] Streamed ${tradesToInsert.length} trades to Supabase`);
    }

    return NextResponse.json({ status: 'success' });
  } catch (error) {
     console.error("Solana Trade Webhook Error:", error);
     return NextResponse.json({ status: 'error' }, { status: 500 });
  }
}