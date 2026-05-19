// 'use client';
// import { useEffect, useRef, useState } from 'react';
// import { createChart, ColorType, CandlestickSeries, Time } from 'lightweight-charts';

// export default function NativeChart({ address, chain }: { address: string, chain: string }) {
//   const chartContainerRef = useRef<HTMLDivElement>(null);
//   const [loading, setLoading] = useState(true);
//   const hasFetched = useRef(false);

//   useEffect(() => {
//     if (!chartContainerRef.current || hasFetched.current) return;
//     hasFetched.current = true; 

//     const apiKey = process.env.NEXT_PUBLIC_BIRDEYE_API_KEY;

//     const chart = createChart(chartContainerRef.current, {
//       autoSize: true, 
//       layout: { background: { type: ColorType.Solid, color: 'transparent' }, textColor: '#71717a' },
//       grid: { vertLines: { color: '#27272a', style: 1 }, horzLines: { color: '#27272a', style: 1 } },
//       timeScale: { timeVisible: true, secondsVisible: false, borderColor: '#27272a' },
//       rightPriceScale: { borderColor: '#27272a' },
//       crosshair: { mode: 1, vertLine: { color: '#f97316', labelBackgroundColor: '#f97316' }, horzLine: { color: '#f97316', labelBackgroundColor: '#f97316' } }
//     });

//     const candlestickSeries = chart.addSeries(CandlestickSeries, {
//       upColor: '#22c55e', downColor: '#ef4444', borderVisible: false, wickUpColor: '#22c55e', wickDownColor: '#ef4444'
//     });

//     const fetchChartData = async () => {
//       if (!apiKey) {
//         console.error("Missing Birdeye API Key");
//         setLoading(false);
//         return;
//       }

//       try {
//         const timeTo = Math.floor(Date.now() / 1000);
//         const timeFrom = timeTo - 90000; 

//         const res = await fetch(`https://public-api.birdeye.so/defi/ohlcv?address=${address}&type=15m&time_from=${timeFrom}&time_to=${timeTo}`, {
//           headers: { 'X-API-KEY': apiKey, 'x-chain': chain.toLowerCase() }
//         });

//         if (!res.ok) {
//           console.error(`Chart API Error: ${res.status}`);
//           setLoading(false);
//           return;
//         }

//         const json = await res.json();
//         if (json.success && json.data?.items && json.data.items.length > 0) {
//           const formattedData = json.data.items.map((item: any) => ({
//             time: item.unixTime as Time, open: item.o, high: item.h, low: item.l, close: item.c
//           }));
//           candlestickSeries.setData(formattedData);
//           chart.timeScale().fitContent();
//         }
//         setLoading(false);
//       } catch (err) {
//         console.error("Failed to fetch chart data", err);
//         setLoading(false);
//       }
//     };

//     fetchChartData();

//     return () => {
//       chart.remove();
//     };
//   }, [address, chain]);

//   return (
//     <div className="w-full h-full relative">
//       {loading && (
//         <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#050505]">
//           <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin mb-4"></div>
//           <p className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase animate-pulse">Syncing Market Data...</p>
//         </div>
//       )}
//       <div ref={chartContainerRef} className="w-full h-full absolute inset-0" />
//     </div>
//   );
// }
'use client';
import { useEffect, useRef, useState } from 'react';
import { createChart, ColorType, CandlestickSeries, Time } from 'lightweight-charts';

export default function NativeChart({ address, chain }: { address: string, chain: string }) {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const hasFetched = useRef(false);

  useEffect(() => {
    if (!chartContainerRef.current || hasFetched.current) return;
    hasFetched.current = true; 

    const apiKey = process.env.NEXT_PUBLIC_BIRDEYE_API_KEY;

    const chart = createChart(chartContainerRef.current, {
      autoSize: true, 
      layout: { background: { type: ColorType.Solid, color: 'transparent' }, textColor: '#71717a' },
      grid: { vertLines: { color: '#27272a', style: 1 }, horzLines: { color: '#27272a', style: 1 } },
      timeScale: { timeVisible: true, secondsVisible: false, borderColor: '#27272a' },
      rightPriceScale: { borderColor: '#27272a' },
      crosshair: { mode: 1, vertLine: { color: '#f97316', labelBackgroundColor: '#f97316' }, horzLine: { color: '#f97316', labelBackgroundColor: '#f97316' } }
    });

    const candlestickSeries = chart.addSeries(CandlestickSeries, {
      upColor: '#22c55e', downColor: '#ef4444', borderVisible: false, wickUpColor: '#22c55e', wickDownColor: '#ef4444'
    });

    const fetchChartData = async () => {
      if (!apiKey) {
        setError("Missing API Key");
        setLoading(false);
        return;
      }

      try {
        const timeTo = Math.floor(Date.now() / 1000);
        const timeFrom = timeTo - 90000; 

        // Hit our local Next.js proxy instead of Birdeye
        const res = await fetch(`/api/chart/${chain}/${address}`);

        if (res.status === 429) {
          setError("RATE LIMITED");
          setLoading(false);
          return;
        }

        if (!res.ok) {
          setError("API ERROR");
          setLoading(false);
          return;
        }

        const json = await res.json();
        if (json.success && json.data?.items && json.data.items.length > 0) {
          const formattedData = json.data.items.map((item: any) => ({
            time: item.unixTime as Time, open: item.o, high: item.h, low: item.l, close: item.c
          }));
          candlestickSeries.setData(formattedData);
          chart.timeScale().fitContent();
        } else {
          setError("NO DATA FOR TOKEN");
        }
        setLoading(false);
      } catch (err) {
        setError("FETCH FAILED");
        setLoading(false);
      }
    };

    fetchChartData();

    return () => {
      chart.remove();
    };
  }, [address, chain]);

  return (
    <div className="w-full h-full relative">
      {loading && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#050505]">
          <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase animate-pulse">Syncing Market Data...</p>
        </div>
      )}
      {error && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#050505]">
          <p className="text-xs text-red-500 font-mono font-black tracking-widest uppercase">{error}</p>
        </div>
      )}
      <div ref={chartContainerRef} className="w-full h-full absolute inset-0" />
    </div>
  );
}