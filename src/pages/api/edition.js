import { supabase } from '../../lib/supabase';

export const POST = async ({ request }) => {
  try {
    const body = await request.json();
    
    // On insère dans la table Supabase
    const { data, error } = await supabase
      .from('protocoles') // vérifie que c'est le bon nom de table
      .insert([{ 
        nom_projet: body.nom_test, 
        content: body.content 
      }]);

    if (error) throw error;

    return new Response(JSON.stringify({ message: "Succès" }), {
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

