import { supabase } from '../../lib/supabase';


export const GET = async () => {
  try {
    const { data, error } = await supabase
      .from('protocoles')
      .select('*')
      .order('created_at', { ascending: false }); 

    if (error) throw error;

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
};

