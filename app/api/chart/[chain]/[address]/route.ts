import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function GET(
  req: Request,
  context: { params: Promise<{ chain: string; address: string }> }
) {
  try {
    const { chain, address } = await context.params;

    // 1. Check Supabase for cached chart data
    const { data: cachedData } = await supabase
      .from('chart_cache')
      .select('chart_data, updated_at')
      .eq('token_address', address)
      .single();

    // 2. If data exists and is less than 60 seconds old, SERVE CACHE (0 API Cost)
    if (cachedData) {
      const ageInSeconds = (Date.now() - new Date(cachedData.updated_at).getTime()) / 1000;
      if (ageInSeconds < 60) {
        console.log(`🟢 [CACHE HIT] Served chart for ${address}`);
        return NextResponse.json(cachedData.chart_data);
      }
    }

    // 3. CACHE MISS or EXPIRED: Fetch fresh data from Birdeye
    console.log(`🟡 [CACHE MISS] Fetching fresh chart for ${address} from Birdeye`);
    
    // Calculate timestamps for the last 24 hours (1-minute intervals)
    const timeTo = Math.floor(Date.now() / 1000);
    const timeFrom = timeTo - (24 * 60 * 60);

    const birdeyeRes = await fetch(
      `https://public-api.birdeye.so/defi/history_price?address=${address}&address_type=token&type=1m&time_from=${timeFrom}&time_to=${timeTo}`, 
      {
        headers: { 
          'X-API-KEY': process.env.NEXT_PUBLIC_BIRDEYE_API_KEY!, 
          'x-chain': chain.toLowerCase() 
        }
      }
    );

    // 4. Rate Limit Fallback: If Birdeye blocks us, serve the stale cache anyway so the UI doesn't break
    // 4. Rate Limit Fallback: If Birdeye blocks us, serve the stale cache anyway so the UI doesn't break
    if (!birdeyeRes.ok) {
       if (cachedData) {
           console.warn(`🔴 [BIRDEYE LIMIT] Serving stale cache fallback for ${address}`);
           return NextResponse.json(cachedData.chart_data);
       }
       // THE FIX: Fail gracefully. Return an empty chart payload instead of a fatal 500 error.
       console.warn(`🔴 [BIRDEYE LIMIT] No cache available for ${address}. Serving empty skeleton.`);
       return NextResponse.json({ success: false, data: { items: [] }, message: "RATE_LIMITED" });
    }
    const freshData = await birdeyeRes.json();

    // 5. Save the fresh data to Supabase silently in the background
    if (freshData.success) {
      await supabase.from('chart_cache').upsert({
        token_address: address,
        chain: chain,
        chart_data: freshData,
        updated_at: new Date().toISOString()
      }, { onConflict: 'token_address' });
    }

    return NextResponse.json(freshData);

  } catch (error) {
    console.error("[CHART CACHE ERROR]", error);
    return NextResponse.json({ error: "Failed to fetch chart data" }, { status: 500 });
  }
}