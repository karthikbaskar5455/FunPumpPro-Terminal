import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { address } = await req.json();
    const apiKey = process.env.NEXT_PUBLIC_HELIUS_API_KEY!;
    const webhookId = process.env.HELIUS_TRADE_WEBHOOK_ID!;

    if (!webhookId) throw new Error("Missing Webhook ID");

    // 1. Fetch current webhook settings
    const getRes = await fetch(`https://api.helius.xyz/v0/webhooks/${webhookId}?api-key=${apiKey}`);
    const webhook = await getRes.json();

    // 2. Update Helius if the address isn't already being tracked
    if (!webhook.accountAddresses.includes(address)) {
      const updatedAddresses = [...webhook.accountAddresses, address];
      
      // Safety net: Keep the array under Helius limits
      if (updatedAddresses.length > 50000) updatedAddresses.shift();

      await fetch(`https://api.helius.xyz/v0/webhooks/${webhookId}?api-key=${apiKey}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          webhookURL: webhook.webhookURL,
          transactionTypes: webhook.transactionTypes,
          accountAddresses: updatedAddresses,
          webhookType: webhook.webhookType,
          txnStatus: "success"
        })
      });
      console.log(`[STREAM API] Appended ${address} to Helius Webhook`);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[STREAM API ERROR]", error);
    return NextResponse.json({ error: "Failed to update stream" }, { status: 500 });
  }
}