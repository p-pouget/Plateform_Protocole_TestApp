document.addEventListener('DOMContentLoaded', async () => {
  const container = document.getElementById('protocoles-container');

 
  const affichageProtocoles = async () => {
    try {
      const response = await fetch('/api/gestion');
      if (!response.ok) throw new Error('Erreur lors de la récupération des données');
      
      const protocoles = await response.json();
      container.innerHTML = ''; 

      if (protocoles.length === 0) {
        container.innerHTML = '<p class="text-sm text-black/50 italic">Aucun protocole trouvé.</p>';
        return;
      }

      protocoles.forEach(protocole => {
        
        const users = protocole.content?.config?.users || [];
        const actions = protocole.content?.config?.actions || [];

        
        const usersHtml = users.join(', ');
        const actionsHtml = actions.map(act => `<li>- ${act.titre}</li>`).join('');

        
        const section = document.createElement('section');
        section.className = 'space-y-6 mb-12';
        section.dataset.id = protocole.id; // STOCKAGE ID pour la suppression , qui sera attaché à  la fin , à  la fonction crée pour.

        section.innerHTML = `
        <div class="flex items-center justify-between">
    <h2 class="text-2xl font-black uppercase tracking-tighter">
      ${protocole.nom_projet} <br /><span class="text-xs font-bold text-black/50"> ${protocole.created_at}</span>
    </h2>
    <button
      type="button"
      class="btn-delete h-8 px-4 flex items-center justify-center border-2 border-black font-black text-xs uppercase hover:bg-black hover:text-white transition-all cursor-pointer"
    >
      Delete
    </button>
  </div>

  <div class="border border-black/10 bg-white/50 p-6 rounded-lg">
    <div class="flex items-center gap-4 mb-4">
      <h3 class="text-xl font-black uppercase tracking-tight">
        Users
      </h3>
    </div>
    <div class="w-full bg-transparent border-b text-black/70 border-black/20 py-2">
      ${usersHtml || 'Aucun utilisateur'}
    </div>
  </div>

  <div class="border border-black/10 bg-white/50 p-6 rounded-lg">
    <div class="flex items-center gap-4 mb-6">
      <h3 class="text-xl font-black uppercase tracking-tight">
        Actions
      </h3>
    </div>
    <div class="w-full bg-transparent text-black/70 border-b border-black/20 py-2">
      <ul class="space-y-1">
        ${actionsHtml || '<li>Aucune action</li>'}
      </ul>
    </div>
  </div>
        `;

        container.appendChild(section);
      });

      // Attache les événements de suppression aux nouveaux boutons
      attachDeleteEvents();

    } catch (error) {
      console.error(error);
      container.innerHTML = `<p class="text-sm text-red-500">Erreur : ${error.message}</p>`;
    }
  };

  
  const attachDeleteEvents = () => {
    const deleteButtons = document.querySelectorAll('.btn-delete');
    
    deleteButtons.forEach(button => {
      button.addEventListener('click', async (e) => {
        if (!confirm('Es-tu sûr de vouloir supprimer ce protocole ?')) return;

        const section = e.target.closest('section');
        const id = section.dataset.id;
        console.log(id) // GOOD
        
        
        e.target.textContent = '...';

        try {
          const response = await fetch('/api/gestion', {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: id })
          });

          if (!response.ok) throw new Error('Erreur lors de la suppression');

          
          section.remove();

        } catch (error) {
          console.error(error);
          alert('Impossible de supprimer le protocole.');
          e.target.textContent = 'Delete'; 
        }
      });
    });
  };


   affichageProtocoles();
 
});

