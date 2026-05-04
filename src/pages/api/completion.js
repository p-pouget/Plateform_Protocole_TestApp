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

export const PATCH = async ({ request }) => {
  try {
    const { id, user, actionTitre, newData } = await request.json();

    const { data: protocole, error: fetchError } = await supabase
      .from('protocoles')
      .select('content')
      .eq('id', id)
      .single();

    if (fetchError || !protocole) {
      return new Response(JSON.stringify({ error: "Protocole introuvable" }), { status: 404 });
    }

    let content = protocole.content;
    
    const resultIndex = content.results.findIndex(
      (r) => r.user === user && r.actionTitre === actionTitre
    );

    if (resultIndex === -1) {
      return new Response(JSON.stringify({ error: "Ligne non trouvée" }), { status: 404 });
    }

    const currentResult = content.results[resultIndex];

    if (currentResult.dateResult !== "" || currentResult.otherComment !== "" || currentResult.commentResult !== "" ) {
      return new Response(JSON.stringify({ 
        error: "LIgne déjà renseigné. Modification impossible." 
        
      }), { status: 403 });
      
    }

    if (Object.values(newData).includes("")) {
      return new Response(JSON.stringify({ error: "Erreur : Veuillez compléterS tous les champs." }), { status: 400 });
    }

    content.results[resultIndex] = {
      ...currentResult,
      result: newData.result,
      commentResult: newData.commentResult,
      otherComment: newData.otherComment,
      dateResult: newData.dateResult
    };

    const { error: updateError } = await supabase
      .from('protocoles')
      .update({ content: content })
      .eq('id', id);

    if (updateError) throw updateError;

    return new Response(JSON.stringify({ message: "Succès" }), { status: 200 });

  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
};

