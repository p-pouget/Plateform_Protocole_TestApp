document.addEventListener("DOMContentLoaded", async () => { 
    
   
    const params = new URLSearchParams(window.location.search);
    const testId = params.get("id");
    console.log("ID recherché :", testId);

    const container = document.getElementById('protocole-tableau');

   const attachModifEvents = () => {
        const saveButtons = document.querySelectorAll('.btn-save-row');

        saveButtons.forEach(btn => {
            btn.addEventListener('click', async (e) => {
                const row = e.target.closest('.row-protocole');
                
                const user = row.querySelector('strong').textContent.trim();
                const actionTitre = row.querySelector('em').textContent.trim();

                const payload = {
                    id: testId,
                    user: user,
                    actionTitre: actionTitre,
                    newData: {
                        result: row.querySelector('.input-result-check').checked ? "success" : "fail",
                        commentResult: row.querySelector('.input-description').value ,
                        otherComment: row.querySelector('.input-bug').value ,
                        dateResult: row.querySelector('.input-date').value
                    }
                };

                try {
                    const response = await fetch('/api/completion', {
                        method: 'PATCH',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });

                    const result = await response.json();

                    if (response.ok) {
                        alert("Validé avec succès !");
                        location.reload(); 
                    } else {
                        alert("Erreur : " + result.error);
                        location.reload();
                    }
                } catch (err) {
                    console.error(err);
                }
            });
        });
    };

    const affichageTableau = async () => {
        try {
            const response = await fetch('/api/completion');
            if (!response.ok) throw new Error('Erreur API');
            
            const allProtocoles = await response.json();
            const theProtocole = allProtocoles.filter(p => p.id == testId);

            container.innerHTML = ''; 

            if (theProtocole === 0) {
                container.innerHTML = '<p>Aucun protocole correspondant à cet ID.</p>';
                return;
            }

            theProtocole.forEach(protocole => {
                const section = document.createElement('section');
                section.className = 'space-y-6 mb-12';
                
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

  <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
    <div class="border border-black/10 bg-white/50 p-6 rounded-lg h-full">
      <div class="flex items-center gap-4 mb-4">
        <h3 class="text-xl font-black uppercase tracking-tight">Users</h3>
      </div>
      <div class="w-full bg-transparent border-b text-black/70 border-black/20 py-2">
        ${(protocole.content?.config?.users || []).map(user => `<span class="inline-block bg-black text-white text-xs px-2 py-1 rounded mr-2 mb-2 font-bold">${user}</span>`).join('') || 'Aucun utilisateur'}
      </div>
    </div>

    <div class="border border-black/10 bg-white/50 p-6 rounded-lg h-full">
      <div class="flex items-center gap-4 mb-6">
        <h3 class="text-xl font-black uppercase tracking-tight">Actions</h3>
      </div>
      <div class="w-full bg-transparent text-black/70 border-b border-black/20 py-2 max-h-48 overflow-y-auto">
        <ul class="space-y-3">
          ${(protocole.content?.config?.actions || []).map(act => `
            <li class="flex items-start justify-between border-b border-black/10 pb-2 last:border-0 last:pb-0">
              <div>
                <span class="font-bold block">${act.titre}</span>
                <span class="text-xs italic text-black/60 block">${act.action}</span>
              </div>
              <span class="text-[10px] font-bold bg-black/5 px-2 py-1 rounded uppercase tracking-wider">Iter: ${act.iter}</span>
            </li>
          `).join('') || '<li>Aucune action</li>'}
        </ul>
      </div>
    </div>
  </div>

  <div class="border border-black/10 bg-white/50 p-6 rounded-lg overflow-x-auto mt-6">
    <h3 class="text-xl font-black uppercase tracking-tight mb-6">Tableau de Protocole</h3>
    <table class="w-full text-left border-collapse min-w-max">
      <thead>
        <tr class="border-b-2 border-black">
          <th class="py-2 px-4 font-black uppercase text-xs text-black/70">Test à effectuer</th>
          <th class="py-2 px-4 font-black uppercase text-xs text-black/70">Résultat attendu</th>
          <th class="py-2 px-4 font-black uppercase text-xs text-black/70 text-center">Résulat obtenu</th>
          <th class="py-2 px-4 font-black uppercase text-xs text-black/70">Description</th>
          <th class="py-2 px-4 font-black uppercase text-xs text-black/70">Commentaire / Autre bug non lié</th>
          <th class="py-2 px-4 font-black uppercase text-xs text-black/70">Date</th>
          <th class="py-2 px-4 font-black uppercase text-xs text-black/70 text-right">Validation</th>
        </tr>
      </thead>
      <tbody>
        ${(protocole.content?.results || []).map(res => `
          <tr class="row-protocole border-b border-black/10 hover:bg-black/5 transition-colors">
            <td class="py-3 px-4 text-sm">
              <strong>${res.user}</strong> tente <em class="italic text-black/70">${res.actionTitre}</em>
            </td>
            <td class="py-3 px-4 text-sm">
              ${res.expected === 'success' ? '<span class="text-green-600 font-bold">Réussite</span>' : res.expected === 'fail' ? '<span class="text-red-600 font-bold">Échec</span>' : res.expected === 'custom' ? '<span class="text-blue-600 font-bold">Custom</span>' : '<span class="text-gray-400 font-bold italic">N/C</span>'}
              ${res.expected === 'custom' ? `<span class="block text-[10px] text-black/50 leading-tight mt-1">${res.customDetail}</span>` : ''}
            </td>
            <td class="py-3 px-4 text-sm text-center">
              <input type="checkbox" class="input-result-check w-4 h-4 cursor-pointer accent-black" ${res.result === 'success' ? 'checked' : ''} />
            </td>
            <td class="py-3 px-4 text-sm">
              <input type="text" placeholder="${res.commentResult || ''}" class="input-description w-full bg-transparent border-b border-black/20 focus:border-black outline-none text-sm px-1 py-1 placeholder:italic" />
            </td>
            <td class="py-3 px-4 text-sm">
              <input type="text" placeholder="${res.otherComment || ''}" class="input-bug w-full bg-transparent border-b border-black/20 focus:border-black outline-none text-sm px-1 py-1 placeholder:italic" />
            </td>
            <td class="py-3 px-4 text-sm">
              <input type="text" placeholder="${res.dateResult || ''}" class="input-date w-full bg-transparent border-b border-black/20 focus:border-black outline-none text-sm px-1 py-1 placeholder:italic" />
            </td>
            <td class="py-3 px-4 text-sm text-right">
              <button type="button" class="btn-save-row px-3 py-1 border-2 border-black bg-white text-black text-[10px] font-black uppercase hover:bg-black hover:text-white transition-all cursor-pointer">
                Save
              </button>
            </td>
          </tr>
        `).join('') || '<tr><td colspan="6" class="py-4 text-center text-sm italic text-black/50">Aucun résultat trouvé</td></tr>'}
      </tbody>
    </table>
  </div>
`;
                container.appendChild(section);
            });
                  // Attache les événements de modification = Oui
      attachModifEvents();

        } catch (error) {
            console.error(error);
            container.innerHTML = `<p class="text-red-500">Erreur : ${error.message}</p>`;
        }
    };

    // Lancement
    affichageTableau();
});

