import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
export const getCampaign = createServerFn({ method: 'GET' }).handler(async () => {
 const key = process.env['SUPABASE_PUBLISHABLE_KEY']!;
 const client = createClient<Database>(process.env['SUPABASE_URL']!, key, { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: (input, init) => { const headers = new Headers(init?.headers); if(key.startsWith('sb_') && headers.get('Authorization') === `Bearer ${key}`) headers.delete('Authorization'); headers.set('apikey', key); return fetch(input, {...init, headers}); } } });
 const {data,error} = await client.from('campaign_stats').select('target_amount,minimum_amount,deadline,contributors,amount_raised,updated_at').eq('id',1).single();
 if(error) throw new Error('Campaign progress could not load. Please try again.');
 return data;
});
