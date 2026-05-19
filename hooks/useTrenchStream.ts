import { useEffect, useState } from 'react';
import { createClient } from 'graphql-ws';

export function useTrenchStream() {
  const [newTokens, setNewTokens] = useState<any[]>([]);
  // Use the prefixed environment variable
  const apiKey = process.env.NEXT_PUBLIC_BITQUERY_API_KEY;

  useEffect(() => {
    if (!apiKey) {
      console.error("BITQUERY API KEY MISSING: Ensure it starts with NEXT_PUBLIC_ in .env.local");
      return;
    }

    // Bitquery requires the token in the URL for browser WebSockets
    const BITQUERY_URL = `wss://streaming.bitquery.io/graphql?token=${apiKey}`;

    const client = createClient({
      url: BITQUERY_URL,
      // Bitquery expects these specific protocols for the handshake
      connectionParams: () => ({
        headers: { "Sec-WebSocket-Protocol": "graphql-ws" }
      }),
    });

    const PUMP_FUN_QUERY = `
      subscription {
        Solana {
          Instructions(
            where: {
              Instruction: {
                Program: {
                  Address: {is: "6EF8rrecthR5Dkzon8Nwu78hRvfCKubJ14M5uBEwF6P"}
                  Method: {in: ["create", "create_v2"]}
                }
              }
              Transaction: {Result: {Success: true}}
            }
          ) {
            Instruction {
              Accounts { Address }
            }
            Transaction { Signature }
          }
        }
      }
    `;

    const unsubscribe = client.subscribe(
      { query: PUMP_FUN_QUERY },
      {
        next: (data: any) => {
          try {
            const instruction = data.data.Solana.Instructions[0];
            const mintAddress = instruction.Instruction.Accounts.find((a: any) => 
              a.Address.endsWith('pump')
            )?.Address;

            if (mintAddress) {
              setNewTokens((prev) => [
                {
                  address: mintAddress,
                  signature: instruction.Transaction.Signature,
                  timestamp: new Date().toISOString(),
                },
                ...prev
              ].slice(0, 20)); // Keep only the freshest 20
            }
          } catch (e) {
            console.warn("Malformed instruction received", e);
          }
        },
        error: (err) => console.error('Trench Stream Error:', err),
        complete: () => console.log('Stream terminated'),
      }
    );

    return () => {
      unsubscribe();
      client.terminate();
    };
  }, [apiKey]);

  return newTokens;
}