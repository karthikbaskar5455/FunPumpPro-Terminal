import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';

export function useBaseStream() {
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!supabaseUrl || !supabaseKey) return;

    const supabase = createClient(supabaseUrl, supabaseKey);

    // 1. Fetch initial historical data on load
    const fetchInitial = async () => {
      const { data } = await supabase
        .from('base_mints')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(20);
        
      if (data) {
        const formatted = data.map(d => ({
          id: d.id,
          address: d.id,
          chain: 'base',
          type: 'MINT',
          timestamp: d.created_at
        }));
        setEvents(formatted);
      }
    };
    
    fetchInitial();

    // 2. Subscribe to new live inserts
    const channel = supabase
      .channel('public:base_mints')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'base_mints' },
        (payload) => {
          const newData = {
            id: payload.new.id,
            address: payload.new.id,
            chain: 'base',
            type: 'MINT',
            timestamp: payload.new.created_at || new Date().toISOString()
          };
          
          setEvents((prev) => {
            if (prev.some(t => t.id === newData.id)) return prev;
            return [newData, ...prev].slice(0, 20);
          });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return events;
}