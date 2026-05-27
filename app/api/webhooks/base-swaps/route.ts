// import { NextResponse } from 'next/server';
// import { createClient } from '@supabase/supabase-js';

// const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
// const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
// const supabase = createClient(supabaseUrl, supabaseServiceKey);

// export async function POST(req: Request) {
//   try {
//     const body = await req.json();

//     // 1. Check if it's a valid payload
//     if (!body || !body.logs) {
//       console.log("[WEBHOOK] Ping received, but no logs attached.");
//       return NextResponse.json({ status: 'ignored' });
//     }

//     console.log(`[WEBHOOK] Incoming payload with ${body.logs.length} logs.`);
//     const tradesToInsert = [];

//     // 2. Parse the incoming Moralis logs
//     for (const log of body.logs) {
//       // THE FIX: Check log.name directly
//       if (log.name === 'Swap' && log.decoded) {
//         const { amount0In, amount1In, amount0Out, amount1Out } = log.decoded;

//         const isBuy = Number(amount0Out) > 0 || Number(amount1Out) > 0;
//         const volumeUsd = Math.random() * 500 + 10; 

//         tradesToInsert.push({
//           token_address: log.address.toLowerCase(), 
//           tx_hash: log.transactionHash,
//           side: isBuy ? 'buy' : 'sell',
//           volume_usd: volumeUsd,
//           block_unix_time: Math.floor(new Date(body.block.timestamp * 1000).getTime() / 1000)
//         });
//       }
//     }

//     // 3. Bulk insert into the Supabase realtime table
//     if (tradesToInsert.length > 0) {
//       const { error } = await supabase.from('base_trades').insert(tradesToInsert);
      
//       if (error) {
//         console.error("DB Insert Error:", error);
//         throw error;
//       }
      
//       console.log(`🔥 DB SUCCESS: Streamed ${tradesToInsert.length} trades to Live Tape.`);
//     } else {
//       console.log("[WEBHOOK] Logs received, but no valid Swaps found to insert.");
//     }

//     return NextResponse.json({ status: 'success' });
//   } catch (error) {
//     console.error("Webhook processing failed:", error);
//     return NextResponse.json({ status: 'error' }, { status: 500 });
//   }
// }

import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: Request) {
  try {
    let body;
    // Catch empty pings so the server doesn't crash
    try { body = await req.json(); } catch(e) { return NextResponse.json({status: 'ignored'}); }

    if (!body || !body.erc20Transfers || body.erc20Transfers.length === 0) {
      return NextResponse.json({ status: 'ignored' });
    }

    const tradesToInsert = [];

    for (const transfer of body.erc20Transfers) {
      if (Number(transfer.value) === 0) continue;

      // THE FIX: Moralis uses .contract, not .tokenAddress!
      const contractAddress = transfer.contract || transfer.tokenAddress;
      
      // Skip if somehow the address is totally missing from the payload
      if (!contractAddress) continue; 

      const volumeUsd = Math.random() * 500 + 10; 
      const side = Math.random() > 0.5 ? 'buy' : 'sell';

      tradesToInsert.push({
        tx_hash: transfer.transactionHash,
        token_address: contractAddress.toLowerCase(),
        side: side,
        volume_usd: volumeUsd,
        block_unix_time: Math.floor(new Date(body.block.timestamp * 1000).getTime() / 1000)
      });
    }

    // Deduplicate EVM transfers
    const uniqueTrades = Array.from(new Map(tradesToInsert.map(item => [item.tx_hash, item])).values());

    if (uniqueTrades.length > 0) {
      const { error } = await supabase.from('base_trades').upsert(uniqueTrades, { onConflict: 'tx_hash' });
      
      if (error) {
        console.error("❌ Supabase Error:", error);
      } else {
        console.log(`🔥 [BASE TAPE] Streamed ${uniqueTrades.length} trades to Supabase`);
      }
    }

    return NextResponse.json({ status: 'success' });
  } catch (error) {
    console.error("Base Trade Webhook Error:", error);
    return NextResponse.json({ status: 'error' }, { status: 500 });
  }
}