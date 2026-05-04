let users = [];
    let actions = [];

    const matrixSection = document.getElementById('matrix-section');
    const matrixContainer = document.getElementById('matrix-container');

    
    document.getElementById('addUserBtn').onclick = () => {
      const input = document.getElementById('user_name');
      if (input.value.trim()) {
        users.push(input.value.trim());
        input.value = "";
        render();
      }
    };

    
    document.getElementById('addActionBtn').onclick = () => {
      const titre = document.getElementById('titre');
      const act = document.getElementById('action_desc');
      const desc = document.getElementById('description');
      const iter = document.getElementById('iteration');

      if (titre.value.trim()) {
    
    for (let i = 0; i < iter.value; i++) {
      actions.push({
        titre: `${titre.value.trim()} ${i + 1}`, 
        action: act.value.trim(),
        desc: desc.value.trim(),
        iter: iter.value 
      });
    }
    
    [titre, act, desc].forEach(el => el.value = "");
    render();
  }
    };

    
    function render() {
      if (users.length > 0 && actions.length > 0) {
        matrixSection.classList.remove('hidden');

        const choiceName = `
                    <div class="border border-black/10 bg-white/50 p-6 rounded-lg">
            <div class="flex items-center gap-4 mb-4">
              <h3 class="text-xl font-black uppercase tracking-tight">
                Protocole Name
              </h3>
            </div>
            <input
              type="text"
              id="protocol_name"
              placeholder="Nom ou ID"
              class="w-full bg-transparent border-b border-black/20 py-2 focus:outline-none focus:border-black"
            />
          </div>
        `;
        
        const matrixHTML = users.map(user => `
          <div class="user-group">
            <h4 class="text-lg font-black uppercase mb-4 flex items-center gap-2">👤 ${user}</h4>
            <div class="space-y-6">
              ${actions.map((a, i) => `
                <div class="pl-4 border-l border-black/20">
                  <div class="text-[10px] font-bold uppercase text-black/60">${a.titre} <span class="normal-case font-normal italic">(${a.action} - x${a.iter})</span></div>
                  <div class="mt-2 flex flex-wrap gap-4 text-[11px] font-black uppercase">
                    <label class="flex items-center gap-1"><input type="radio" name="${user}-${i}" value="success" class="accent-black"> Réussite</label>
                    <label class="flex items-center gap-1"><input type="radio" name="${user}-${i}" value="fail" class="accent-black"> Echec</label>
                    <div class="flex items-center gap-2">
                      <label class="flex items-center gap-1">
                        <input type="radio" name="${user}-${i}" value="custom" class="accent-black radio-custom" 
                               onchange="document.getElementById('input-${user}-${i}').classList.remove('hidden'); document.getElementById('input-${user}-${i}').focus();"> 
                        Custom
                      </label>
                      <input type="text" id="input-${user}-${i}" placeholder="__________" class="hidden border-b border-black text-[10px] outline-none w-32 focus:border-black/50 bg-transparent">
                    </div>
                    <label class="flex items-center gap-1"><input type="radio" name="${user}-${i}" value="nc" class="accent-black"> N/C</label>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `).join('<hr class="border-black/5 my-8" />');


        const validateButtonHTML = `
          <div class="mt-12 pt-8 border-t-2 border-black">
            <button id="finalValidateBtn" class="bg-black text-white px-8 py-3 text-xs font-black uppercase tracking-widest hover:bg-black/80 transition-all">
              Valider et Générer le Protocole
            </button>
          </div>
        `;

        matrixContainer.innerHTML = choiceName + matrixHTML + validateButtonHTML;

        
        document.getElementById('finalValidateBtn').onclick = generateJSON;
      }
    }

// =====================================================

    
async function generateJSON() {
  const finalData = {
    config: { users, actions },
    results: []
  };

  users.forEach(user => {
    actions.forEach((a, i) => {
      const radios = document.getElementsByName(`${user}-${i}`);
      let selectedValue = "";
      radios.forEach(r => { if (r.checked) selectedValue = r.value; });

      let customText = "";
      if (selectedValue === "custom") {
        const inputEl = document.getElementById(`input-${user}-${i}`);
        customText = inputEl ? inputEl.value : "";
      }

      finalData.results.push({
        user: user,
        actionTitre: a.titre,
        expected: selectedValue,
        customDetail: customText,
        result: "",
        commentResult:"",
        otherComment : "",
        dateResult: ""
      });
    });
  });

  const protocolInput = document.getElementById('protocol_name');
  
  const protocolNameValue = (protocolInput && protocolInput.value.trim() !== "") 
    ? `${protocolInput.value.trim()} - ${new Date().toLocaleDateString()}`
    : `Protocole du ${new Date().toLocaleDateString()}`;

  
  try {
    const response = await fetch('/api/edition', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        nom_test: protocolNameValue,
        content: finalData 
      })
    });

    const result = await response.json();

    if (response.ok) {
      alert("✅ Protocole enregistré sur Supabase !");
      console.log("Réponse serveur :", result);
    } else {
      throw new Error(result.error || "Erreur lors de la sauvegarde");
    }
  } catch (error) {
    console.error("Erreur Fetch :", error);
    alert("❌ Erreur : " + error.message);
  }
}
