const sleep = (ms: number) => new Promise(res => setTimeout(res, ms));

export async function enrichToken(id: string, chain: string = 'solana', retryCount = 0): Promise<any> {
  const heliusKey = process.env.NEXT_PUBLIC_HELIUS_API_KEY;
  const rpcUrl = process.env.NEXT_PUBLIC_ALCHEMY_BASE_RPC_URL;

  try {
    if (chain === 'solana') {
      // Step 1: Signature -> Transaction (With internal retry)
      const txRes = await fetch(`https://mainnet.helius-rpc.com/?api-key=${heliusKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jsonrpc: '2.0', id: 'get-tx', method: 'getTransaction',
          params: [id, { commitment: "confirmed", maxSupportedTransactionVersion: 0 }],
        }),
      });
      const txData = await txRes.json();
      
      // If node hasn't seen the TX yet, retry up to 3 times
      if (!txData.result && retryCount < 3) {
        await sleep(1000);
        return enrichToken(id, chain, retryCount + 1);
      }

      const mint = txData.result?.transaction?.message?.accountKeys?.find((k: string) => k.endsWith('pump'));
      if (!mint) return null;

      // Step 2: Mint -> Metadata
      const metaRes = await fetch(`https://mainnet.helius-rpc.com/?api-key=${heliusKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jsonrpc: '2.0', id: 'get-asset', method: 'getAsset', params: { id: mint } }),
      });
      const { result } = await metaRes.json();
      
      return result ? {
        address: mint,
        name: result.content.metadata.name,
        symbol: result.content.metadata.symbol,
        image: result.content.links?.image || null
      } : null;
    }

    if (chain === 'base') {
      // 1. Fast RPC Data (Name/Symbol)
      const [nameRes, symbolRes] = await Promise.all([
        fetch(rpcUrl!, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "eth_call", params: [{ to: id, data: "0x06fdde03" }, "latest"] })
        }).then(r => r.json()),
        fetch(rpcUrl!, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ jsonrpc: "2.0", id: 2, method: "eth_call", params: [{ to: id, data: "0x95d89b41" }, "latest"] })
        }).then(r => r.json())
      ]);

      const decode = (hex: string) => {
        if (!hex || hex === '0x' || hex.length < 130) return null;
        let str = '';
        for (let i = 130; i < hex.length; i += 2) {
          const code = parseInt(hex.substring(i, i + 2), 16);
          if (code === 0) break;
          if (code >= 32 && code <= 126) str += String.fromCharCode(code);
        }
        return str.trim();
      };

      const name = decode(nameRes?.result) || "New Token";
      const symbol = decode(symbolRes?.result) || "???";

      // 2. Social Data (Image) - Try once, if it fails, card will poll later
      let image = null;
      const dxRes = await fetch(`https://api.dexscreener.com/latest/dex/tokens/${id}`);
      const dxData = await dxRes.json();
      image = dxData.pairs?.[0]?.info?.imageUrl || null;

      return { address: id, name, symbol, image };
    }
  } catch (e) {
    return null;
  }
}

// export async function enrichToken(id: string, chain: string = 'solana'): Promise<any> {
//   const heliusKey = process.env.NEXT_PUBLIC_HELIUS_API_KEY;
//   const rpcUrl = process.env.NEXT_PUBLIC_ALCHEMY_BASE_RPC_URL;

//   try {
//     if (chain === 'solana') {
//       const txRes = await fetch(`https://mainnet.helius-rpc.com/?api-key=${heliusKey}`, {
//         method: 'POST', headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           jsonrpc: '2.0', id: 'get-tx', method: 'getTransaction',
//           params: [id, { commitment: "confirmed", maxSupportedTransactionVersion: 0 }],
//         }),
//       });
//       const txData = await txRes.json();
//       const mint = txData.result?.transaction?.message?.accountKeys?.find((k: string) => k.endsWith('pump'));
      
//       if (!mint) return null; // Let the frontend loop try again later

//       const metaRes = await fetch(`https://mainnet.helius-rpc.com/?api-key=${heliusKey}`, {
//         method: 'POST', headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ jsonrpc: '2.0', id: 'get-asset', method: 'getAsset', params: { id: mint } }),
//       });
//       const { result } = await metaRes.json();
      
//       return result ? {
//         address: mint,
//         name: result.content.metadata.name,
//         symbol: result.content.metadata.symbol,
//         image: result.content.links?.image || null
//       } : null;
//     }

//     if (chain === 'base') {
//       if (!rpcUrl) return null;
//       const [nameRes, symbolRes] = await Promise.all([
//         fetch(rpcUrl, {
//           method: 'POST', headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "eth_call", params: [{ to: id, data: "0x06fdde03" }, "latest"] })
//         }).then(r => r.json()),
//         fetch(rpcUrl, {
//           method: 'POST', headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify({ jsonrpc: "2.0", id: 2, method: "eth_call", params: [{ to: id, data: "0x95d89b41" }, "latest"] })
//         }).then(r => r.json())
//       ]);

//       const decode = (hex: string) => {
//         if (!hex || hex === '0x' || hex.length < 130) return null;
//         let str = '';
//         for (let i = 130; i < hex.length; i += 2) {
//           const code = parseInt(hex.substring(i, i + 2), 16);
//           if (code === 0) break;
//           if (code >= 32 && code <= 126) str += String.fromCharCode(code);
//         }
//         return str.trim();
//       };

//       let image = null;
//       try {
//         const dxRes = await fetch(`https://api.dexscreener.com/latest/dex/tokens/${id}`);
//         const dxData = await dxRes.json();
//         image = dxData.pairs?.[0]?.info?.imageUrl || null;
//       } catch (e) {}

//       return { address: id, name: decode(nameRes?.result) || "New Token", symbol: decode(symbolRes?.result) || "???", image };
//     }
//   } catch (e) { return null; }
// }