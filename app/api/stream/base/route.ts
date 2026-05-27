import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { address } = await req.json();
    
    // We will add this ID to your .env.local in Step 3
    const streamId = process.env.MORALIS_TRADE_STREAM_ID; 
    const apiKey = process.env.MORALIS_API_KEY;

    if (!streamId || !apiKey) {
      return NextResponse.json({ error: 'Missing Moralis config' });
    }

    // Ping Moralis to add this token to your active stream
    const res = await fetch(`https://api.moralis-streams.com/streams/evm/${streamId}/address`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey
      },
      body: JSON.stringify({ address })
    });

    if (!res.ok) {
      console.error("[MORALIS STREAM] Failed to add address");
    } else {
      console.log(`[STREAM API] Appended ${address} to Moralis Base Webhook`);
    }

    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ error: 'Server Error' }, { status: 500 });
  }
}