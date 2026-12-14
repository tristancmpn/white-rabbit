(() => {
  const $ = id => document.getElementById(id);
  const screens = ["startScreen","letterScreen","playScreen","finalScreen"];
  const state = { scene: 0, inventory: [], selected: null, hints: [0,0,0], solved: [false,false,false], sound: true, letterSeen:false, envelopeOpen:false, cupOrder:[], keyUsed:false };
  const items = {
    key:{name:"Petite clé",icon:"🗝",description:"Une clé ancienne, un peu froide."},
    lens:{name:"Lentille",icon:"◉",description:"Une petite lentille de verre gravée d'un croissant."},
    journal:{name:"Journal codé",icon:"📓",description:"Un carnet qui semble avoir appartenu à un enquêteur."}
  };
  const sceneData = [
    {title:"La pièce de l'horloger",chapter:"CHAPITRE I · LE TEMPS SUSPENDU",subtitle:"Le temps semble s'être arrêté ici.",objective:"Trouve ce qui retient le temps prisonnier.",caption:"Une pièce silencieuse. Quelque part, un tic-tac hésite.",art:"clock-room"},
    {title:"Le journal mystérieux",chapter:"CHAPITRE II · LES NOTES DU LAPIN",subtitle:"Certains secrets se lisent à l'envers.",objective:"Déchiffre le mot caché dans le journal.",caption:"Les murs sont couverts de notes et de théories étranges.",art:"journal-room"},
    {title:"Le goûter étrange",chapter:"CHAPITRE III · L'HEURE DU THÉ",subtitle:"Ici, même les tasses ont leurs habitudes.",objective:"Replace les invités dans le bon ordre.",caption:"Une table dressée pour des invités qui ne viennent jamais à l'heure.",art:"tea-room"}
  ];
  const letter = [
    "Si je pouvais t'offrir une chose, ce serait de voir le monde avec tes yeux.",
    "Une aventure toute simple, juste pour te rappeler combien tu comptes.",
    "Il y a tant de petits instants que j'ai envie de partager avec toi.",
    "Surtout ceux où l'on rit pour rien, et ceux dont on se souvient longtemps.",
    "Le quotidien est plus doux quand tu en fais partie.",
    "Et si cette journée pouvait devenir le début d'un joli souvenir ?",
    "Laisse-toi guider, même si le chemin paraît un peu étrange.",
    "À chaque détour, il y aura peut-être un petit morceau de magie.",
    "Prends ton temps, regarde autour de toi, amuse-toi.",
    "Il paraît qu'un certain lapin a quelque chose à te montrer.",
    "N'oublie jamais que ma plus belle destination, c'est toi."
  ];
  function showScreen(id){ screens.forEach(s=>$(s).classList.toggle("hidden",s!==id)); }
  function beep(freq=520,duration=.08){ if(!state.sound)return; try{const c=new (window.AudioContext||window.webkitAudioContext)();const o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=freq;g.gain.value=.035;o.start();g.gain.exponentialRampToValueAtTime(.001,c.currentTime+duration);o.stop(c.currentTime+duration);}catch(e){} }
  function modal(title,content,actions=[],eyebrow="À OBSERVER"){
    $("dialogTitle").textContent=title;$("dialogContent").innerHTML=content;$("dialogEyebrow").textContent=eyebrow;
    const box=$("dialogActions");box.innerHTML="";
    actions.forEach(a=>{const b=document.createElement("button");b.textContent=a.label;b.className=a.primary?"primary-action":"";b.onclick=()=>{if(a.run)a.run();};box.appendChild(b);});
    $("modalBackdrop").classList.remove("hidden");
  }
  function closeModal(){$("modalBackdrop").classList.add("hidden");}
  function addItem(id){if(state.inventory.includes(id))return;state.inventory.push(id);renderInventory();beep(680);}
  function renderInventory(){
    const html=state.inventory.length?state.inventory.map(id=>`<button class="inventory-item ${state.selected===id?"selected":""}" data-item="${id}"><span>${items[id].icon}</span>${items[id].name}</button>`).join(""):'<p class="empty-inventory">Tes poches sont encore vides.</p>';
    $("inventory").innerHTML=html;$("inventoryCount").textContent=state.inventory.length+" objet"+(state.inventory.length>1?"s":"");
    $("inventory").querySelectorAll("[data-item]").forEach(b=>b.onclick=()=>{state.selected=state.selected===b.dataset.item?null:b.dataset.item;renderInventory();});
  }
  function useItem(id){state.selected=id;renderInventory();modal(items[id].name,items[id].description+"<br><br>Sélectionne maintenant un élément du décor sur lequel l'utiliser.",[{label:"Compris",primary:true,run:closeModal}],"INVENTAIRE");}
  function renderScene(){
    const d=sceneData[state.scene];$("sceneTitle").textContent=d.title;$("chapterLabel").textContent=d.chapter;$("sceneSubtitle").textContent=d.subtitle;$("objectiveText").textContent=d.objective;$("sceneCaption").textContent=d.caption;
    $("sceneArt").className="scene-art "+d.art;
    $("sceneArt").innerHTML=state.scene===0?`<div class="wallpaper"></div><div class="window-shape"></div><div class="clock-face"><div class="clock-hand"></div></div><div class="portrait"></div><div class="desk"></div><div class="cabinet"><i class="cabinet-knob"></i></div><div class="floorboards"></div>`:state.scene===1?`<div class="journal-wall"></div><div class="shelf"><i class="book"></i><i class="book"></i><i class="book"></i><i class="book"></i></div><div class="horse-poster">♞</div><div class="journal"></div><div class="desk2"></div>`:`<div class="tea-wall"></div><div class="tea-window"></div><div class="cat-silhouette">♧</div><div class="tea-table"></div><div class="teacup cup-one"></div><div class="teacup cup-two"></div><div class="teacup cup-three"></div><div class="teapot">♨</div>`;
    $("rabbitVisitor").classList.toggle("hidden",state.scene!==0 || !state.letterSeen);
    const spots=state.scene===0?[
      ["clock",40,7,23,33,"L'horloge"],["desk",29,65,41,20,"La table"],["cabinet",75,35,20,55,"L'armoire"],["portrait",60,10,14,24,"Le tableau"],["window",6,8,22,44,"La fenêtre"]
    ]:state.scene===1?[
      ["journal",31,57,38,34,"Le journal"],["horse",76,7,17,40,"Le portrait"],["shelf",7,17,86,20,"L'étagère"],["desk",10,70,80,17,"Le bureau"]
    ]:[
      ["cups",20,53,60,30,"Les trois tasses"],["teapot",42,39,20,25,"La théière"],["cat",80,7,15,34,"Le chat de porcelaine"],["table",8,70,84,25,"La table"]
    ];
    $("hotspots").innerHTML=spots.map(s=>`<button class="hotspot" data-target="${s[0]}" data-label="${s[5]}" style="left:${s[1]}%;top:${s[2]}%;width:${s[3]}%;height:${s[4]}%" aria-label="${s[5]}"></button>`).join("");
    $("hotspots").querySelectorAll("button").forEach(b=>b.onclick=()=>interact(b.dataset.target));
    $("hintText").textContent=state.hints[state.scene]===0?"Le lapin n'a pas l'air d'aimer attendre.":hintText(state.scene,state.hints[state.scene]);
  }
  function hintText(scene,n){
    const h=[
      ["Observe les aiguilles et cherche un indice sur la table.","La note parle d'une heure précise : 08 h 20.","Entre 0820 sur l'horloge. La clé est dans l'armoire."],
      ["Le journal utilise un alphabet inversé.","Le portrait du cheval évoque une lecture miroir : A devient Z, B devient Y…","Avec le code miroir, GZHHV devient TASSE."],
      ["Les invités ont chacun une place, et les indices donnent un ordre.","Le chat passe avant le lapin ; le lapin passe avant l'horloger.","L'ordre est CHAT, LAPIN, HORLOGE."]
    ];return h[scene][Math.max(0,Math.min(n-1,2))];
  }
  function interact(target){
    beep(440);
    if(state.selected){
      const chosen=state.selected;
      if(state.scene===0 && target==="cabinet" && chosen==="key"){
        state.selected=null;state.keyUsed=true;renderInventory();
      } else if(state.scene===0 && target==="clock" && chosen==="lens"){
        modal("La lentille révèle un détail", "En regardant le cadran à travers la lentille, tu distingues une minuscule gravure : <strong>08:20</strong>. La note sur la table confirme l'heure.", [{label:"Continuer",primary:true,run:closeModal}]);
        return;
      } else {
        modal("Pas tout à fait", "Cet objet ne semble pas avoir d'utilité ici. Essaie de l'associer à un autre élément du décor.", [{label:"D'accord",primary:true,run:closeModal}]);
        return;
      }
    }
    if(state.scene===0){
      if(target==="clock"){
        if(state.solved[0])return modal("L'horloge s'est remise en marche","Ses aiguilles avancent doucement. Le mécanisme est libéré.",[{label:"Continuer",primary:true,run:closeModal}]);
        modal("Une heure impossible","L'horloge est arrêtée. Une petite plaque indique : « Le temps a oublié son rendez-vous. Quelle heure attend-il ? »<br><br>Une note sur la table pourrait t'aider.",[{label:"Régler l'horloge",primary:true,run:()=>clockPuzzle()},{label:"Plus tard",run:closeModal}]);
      }else if(target==="desk"){
        modal("Sur la table","Un papier jauni est coincé sous un vieux presse-papier :<br><br><em>« Le rendez-vous était fixé à huit heures vingt. Depuis, plus rien ne bouge. »</em><br><br>Un éclat de verre est posé près du papier.",[{label:"Ramasser la lentille",primary:true,run:()=>{addItem("lens");closeModal();}}]);
      }else if(target==="cabinet"){
        if(state.solved[0] && !state.keyUsed){
          modal("La serrure attend sa clé", "Sélectionne la petite clé dans ton inventaire, puis touche à nouveau l'armoire.", [{label:"Compris",primary:true,run:closeModal}]);
        }else if(state.solved[0]){modal("L'armoire","La serrure est maintenant ouverte. Le lapin a laissé un carnet à l'intérieur.",[{label:"Prendre le journal",primary:true,run:()=>{addItem("journal");closeModal();transition(1);}}]);}
        else if(state.inventory.includes("key")){modal("L'armoire","La clé tourne dans la serrure. Un petit déclic résonne.",[{label:"Ouvrir",primary:true,run:()=>{state.solved[0]=true;addItem("journal");closeModal();modal("Un carnet poussiéreux","Tu as trouvé un journal relié de cuir. Une page semble contenir un message codé.",[{label:"Le prendre",primary:true,run:()=>{closeModal();transition(1);}}]);}}]);}
        else modal("L'armoire verrouillée","Une serrure ancienne bloque les portes. Il te faudra trouver une clé.",[{label:"D'accord",primary:true,run:closeModal}]);
      }else if(target==="portrait")modal("Le portrait","Un horloger sévère te fixe depuis son cadre. Au dos, une inscription : « Même les heures ont besoin d'un peu de lumière. »",[{label:"Revenir",primary:true,run:closeModal}]);
      else modal("La fenêtre","Dehors, la brume recouvre le jardin. Une silhouette blanche semble avoir disparu derrière les arbres.",[{label:"Revenir",primary:true,run:closeModal}]);
    } else if(state.scene===1){
      if(target==="journal"){
        modal("Le journal des mystères",`Sur la page, cinq lettres apparaissent : <strong style="font:22px 'DM Mono';letter-spacing:.2em">GZHHV</strong>.<br><br>Une note précise : « Pour trouver le vrai mot, regarde chaque lettre dans le miroir de l'alphabet. »<div class="symbol-key"><span>A ↔ Z</span><span>B ↔ Y</span><span>C ↔ X</span><span>D ↔ W</span><span>E ↔ V</span></div><p>Quel mot se cache derrière le code ?</p><input class="puzzle-input" id="cipherInput" maxlength="12" placeholder="ÉCRIS LE MOT" autocomplete="off">`,[{label:"Vérifier",primary:true,run:checkCipher},{label:"Fermer",run:closeModal}],"ÉNIGME · DÉCRYPTAGE");
      }else if(target==="horse"){
        modal("Une ancienne affiche",`Un cheval acteur, l'air épuisé, pose devant un décor de série policière. Sous le portrait, une phrase griffonnée :<br><br><em>« Dans mon meilleur rôle, tout était à l'envers. A répond à Z. Et franchement, ça ne m'a pas rendu plus heureux. »</em><br><br>Une drôle de façon de donner un indice…`,[{label:"Je retiens",primary:true,run:closeModal}],"UN CLIN D'ŒIL À UN CHEVAL CÉLÈBRE");
      }else if(target==="shelf")modal("L'étagère","Des livres de cryptographie, de botanique et de phénomènes inexpliqués. Sur la tranche d'un ouvrage : « Les apparences sont parfois inversées. »",[{label:"Revenir",primary:true,run:closeModal}]);
      else modal("Le bureau","Des notes, des dessins de triangles et une tasse de café froid. L'auteur de ce journal aimait visiblement les mystères.",[{label:"Revenir",primary:true,run:closeModal}]);
    }else{
      if(target==="cups"){
        modal("Le thé du Chapelier",`Trois tasses attendent leurs invités : le Chat, le Lapin et l'Horloger. Une comptine est écrite sur la nappe :<br><br><em>« Le chat arrive avant le lapin. Le lapin n'est jamais premier, mais il précède toujours l'horloger. »</em><br><br>Choisis les invités dans l'ordre, du premier au dernier.<div class="sequence-row" id="cupChoices"><button data-cup="CHAT">🐈 Chat</button><button data-cup="LAPIN">🐇 Lapin</button><button data-cup="HORLOGE">◷ Horloger</button></div><div class="sequence-output" id="sequenceOutput">ORDRE : —</div>`,[{label:"Effacer",run:()=>{state.cupOrder=[];updateCupOrder();}},{label:"Valider l'ordre",primary:true,run:checkCups},{label:"Fermer",run:closeModal}],"ÉNIGME · L'HEURE DU THÉ");
        $("cupChoices").querySelectorAll("button").forEach(b=>b.onclick=()=>{if(state.cupOrder.length<3){state.cupOrder.push(b.dataset.cup);updateCupOrder();}});
      }else if(target==="teapot")modal("La théière","La théière murmure : « Trois invités, trois places. Le bon ordre ouvre le passage. »",[{label:"Compris",primary:true,run:closeModal}]);
      else if(target==="cat")modal("Le chat de porcelaine","Il porte un petit sourire énigmatique. Sous sa patte, tu distingues un mot : « PREMIER ». Le chat aime arriver avant tout le monde.",[{label:"Revenir",primary:true,run:closeModal}]);
      else modal("La table","Une nappe brodée de petites montres. Les aiguilles pointent toutes vers l'heure du goûter.",[{label:"Revenir",primary:true,run:closeModal}]);
    }
  }
  function clockPuzzle(){
    modal("Le cadran",`Les aiguilles sont figées. La note parlait d'un rendez-vous à huit heures vingt.<br><br>Entre l'heure sous la forme de quatre chiffres.<input class="puzzle-input" id="clockInput" maxlength="4" inputmode="numeric" placeholder="HHMM">`, [], "ÉNIGME · HORLOGE");
    const input=document.getElementById("clockInput");
    if(input){const btn=document.createElement("button");btn.className="primary-action";btn.textContent="Régler";btn.onclick=checkClock;$("dialogActions").appendChild(btn);const cancel=document.createElement("button");cancel.textContent="Fermer";cancel.onclick=closeModal;$("dialogActions").appendChild(cancel);}
  }
  function checkClock(){
    const v=(document.getElementById("clockInput")?.value||"").replace(/\s/g,"");
    if(v==="0820"){closeModal();state.solved[0]=true;addItem("key");modal("Tic… tac…","Les aiguilles repartent. Un petit compartiment s'ouvre et révèle une clé ancienne.",[{label:"Prendre la clé",primary:true,run:()=>{closeModal();renderScene();}}],"ÉNIGME RÉSOLUE");}
    else{const el=document.getElementById("clockInput");if(el){el.value="";el.placeholder="Essaie encore";}}
  }
  function checkCipher(){
    const v=(document.getElementById("cipherInput")?.value||"").trim().toUpperCase();
    if(v==="TASSE"){closeModal();state.solved[1]=true;modal("Le code est percé !","Les lettres se réarrangent : GZHHV devient TASSE. Une page se détache du journal et laisse apparaître un dessin de trois tasses.",[{label:"Suivre le lapin",primary:true,run:()=>{closeModal();transition(2);}}],"ÉNIGME RÉSOLUE");}
    else{const el=document.getElementById("cipherInput");if(el){el.value="";el.placeholder="Ce n'est pas encore ça…";}}
  }
  function updateCupOrder(){const out=document.getElementById("sequenceOutput");if(out)out.textContent="ORDRE : "+(state.cupOrder.length?state.cupOrder.join(" → "):"—");}
  function checkCups(){
    if(state.cupOrder.join(",")==="CHAT,LAPIN,HORLOGE"){closeModal();state.solved[2]=true;modal("Le goûter peut commencer","Les tasses tintent toutes seules. Le lapin apparaît une dernière fois, s'incline et dépose une enveloppe crème sur la table.",[{label:"Découvrir la suite",primary:true,run:()=>{closeModal();transition(3);}}],"ÉNIGME RÉSOLUE");}
    else{state.cupOrder=[];updateCupOrder();const out=document.getElementById("sequenceOutput");if(out)out.textContent="Pas tout à fait… relis la comptine.";}
  }
  function transition(scene){
    state.scene=scene;
    if(scene===3){showScreen("finalScreen");$("ticketsReveal").classList.add("hidden");$("envelopeStage").classList.remove("hidden");$("envelopeButton").classList.remove("open");$("envelopeInstruction").textContent="Une enveloppe. Rien d'autre. Elle est pour toi.";return;}
    renderScene();showScreen("playScreen");$("sceneFrame").animate([{opacity:.3,transform:"translateY(5px)"},{opacity:1,transform:"none"}],{duration:500});
  }
  $("hintButton").onclick=()=>{const n=Math.min(state.hints[state.scene]+1,3);state.hints[state.scene]=n;$("hintText").textContent=hintText(state.scene,n);beep(360);};
  $("beginButton").onclick=()=>{showScreen("letterScreen");$("letterLines").innerHTML=letter.map(line=>`<div class="letter-line"><span class="initial">${line[0]}</span><span>${line.slice(1)}</span></div>`).join("");beep(550);};
  $("letterContinue").onclick=()=>{state.letterSeen=true;$("rabbitHint").classList.remove("hidden");setTimeout(()=>transition(0),1000);};
  $("dialogClose").onclick=closeModal;$("modalBackdrop").onclick=e=>{if(e.target===$("modalBackdrop"))closeModal();};
  $("envelopeButton").onclick=()=>{if(state.envelopeOpen)return;state.envelopeOpen=true;$("envelopeButton").classList.add("open");$("envelopeInstruction").textContent="";beep(620,.16);setTimeout(()=>{$("ticketsReveal").classList.remove("hidden");$("envelopeStage").classList.add("hidden");},1100);};
  $("printButton").onclick=()=>window.print();
  $("soundToggle").onclick=()=>{state.sound=!state.sound;$("soundToggle").innerHTML=state.sound?"♫ <span>Son</span>":"♪ <span>Muet</span>";};
  $("restartButton").onclick=()=>{if(confirm("Recommencer l'aventure depuis le début ?")){state.scene=0;state.inventory=[];state.selected=null;state.hints=[0,0,0];state.solved=[false,false,false];state.letterSeen=false;state.envelopeOpen=false;state.cupOrder=[];state.keyUsed=false;renderInventory();showScreen("startScreen");}};
  renderInventory();
})();