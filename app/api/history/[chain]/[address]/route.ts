import { NextResponse } from 'next/server';

export async function GET(
  req: Request,
  context: { params: Promise<{ chain: string; address: string }> }
) {
  try {
    const { chain, address } = await context.params;
    
    // Grab the offset from the URL if the user is scrolling, otherwise default to 0
    const url = new URL(req.url);
    const offset = url.searchParams.get('offset') || '0';
    
    const apiKey = process.env.NEXT_PUBLIC_BIRDEYE_API_KEY;

    if (!apiKey) throw new Error("Missing API Key");

    const res = await fetch(`https://public-api.birdeye.so/defi/txs/token?address=${address}&limit=50&offset=${offset}`, {
      headers: { 'X-API-KEY': apiKey, 'x-chain': chain.toLowerCase() }
    });

    if (!res.ok) {
      return NextResponse.json({ success: false, data: { items: [] } });
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("[HISTORY PROXY ERROR]", error);
    return NextResponse.json({ success: false, data: { items: [] } });
  }
}