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


export const DELETE = async ({ request }) => {
  try {
    const body = await request.json();
    const { id } = body;

    if (!id) throw new Error("ID du protocole manquant");

    const { error } = await supabase
      .from('protocoles')
      .delete()
      .eq('id', id);

    if (error) throw error;

    return new Response(JSON.stringify({ message: "Protocole supprimé avec succès" }), {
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