document.addEventListener('DOMContentLoaded', async () => {
  const container = document.getElementById('protocoles-view');

  const affichageView = async () => {
    try {
      const response = await fetch('/api/view');
      if (!response.ok) throw new Error('Erreur lors de la récupération des données');
      
      const protocoles = await response.json();
      container.innerHTML = ''; 

      if (protocoles.length === 0) {
        container.innerHTML = '<p class="text-sm text-black/50 italic">Aucun protocole trouvé.</p>';
        return;
      }

      protocoles.forEach(protocole => {
        

        
        const section = document.createElement('section');
        section.className = 'space-y-6 mb-12';
        section.dataset.id = protocole.id; // STOCKAGE ID pour redirection page

        section.innerHTML = `
        <div class="flex items-center justify-between">
    <h2 class="text-2xl font-black uppercase tracking-tighter">
      ${protocole.nom_projet} <br /><span class="text-xs font-bold text-black/50"> ${protocole.created_at}</span>
    </h2>
    <button
      type="button"
      class="btn-acces h-8 px-4 flex items-center justify-center border-2 border-black font-black text-xs uppercase hover:bg-black hover:text-white transition-all cursor-pointer"
    >
      ACCES
    </button>
  </div>
        `;

        container.appendChild(section);
      });

      // Attache les événements de redirections aux nouveaux boutons
      attachRedirection();


    } catch (error) {
      console.error(error);
      container.innerHTML = `<p class="text-sm text-red-500">Erreur : ${error.message}</p>`;
    }
 

};

  //=====================

    const attachRedirection = () => {
    const AccesButtons = document.querySelectorAll('.btn-acces');
    
    AccesButtons.forEach(button => {
      button.addEventListener('click', async (e) => {

        const section = button.closest('section');
       const id = section.dataset.id;
       window.location.href = `/user/completion-test?id=${id}`;



      });
    });
  };


  //==================

   affichageView()

  })

