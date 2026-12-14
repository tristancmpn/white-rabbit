(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const SAVE_KEY = "white-rabbit-save-v2";

  /* =====================================================================
     À PERSONNALISER
     La lettre : garde la première lettre de chaque ligne dans cet ordre
     (S U I S  L E  L A P I N  →  « SUIS LE LAPIN »).
     Remplace les passages entre [crochets] par vos vrais souvenirs.
     ===================================================================== */
  const LETTER = [
    "Si tu lis ces mots, c'est que ton anniversaire est enfin arrivé, et que j'ai réussi à garder un secret presque jusqu'au bout.",
    "Une année de plus pour toi, et pour moi une nouvelle excuse pour te dire à quel point je t'aime.",
    "Il y a tant de choses que j'aime chez toi ({{liste}}), et toutes celles que je découvre encore.",
    "Souvent, je pense à quand on vivra ensemble avec tous nos animaux, et je souris tout seul comme un idiot.",
    "Les jours avec toi ressemblent à un dessin animé : un peu fous, très doux, toujours un peu magiques.",
    "Et comme tu mérites un peu de magie, je t'ai préparé quelque chose.",
    "Le chemin ne sera pas tout à fait droit : il y aura des horloges, des secrets, et peut-être un chat.",
    "Aie confiance, prends ton temps, et regarde bien autour de toi.",
    "Pas besoin de te presser : quelqu'un, ici, est déjà assez en retard pour deux.",
    "Il a de grandes oreilles, un gilet, et il connaît le chemin.",
    "N'aie pas peur de le suivre : au bout, c'est moi qui t'attends."
  ];
  const SIGNATURE = "Je t'aime. <span>♡</span>";
  // La liste qui s'ouvre quand on touche le lien dans la lettre.
  const LOVE_LIST = [
    "Ta façon de lever les yeux au ciel quand je te fais un compliment.",
    "Ton rire quand on dit un truc débile.",
    "Tes caresses dans mes cheveux avant de dormir.",
    "Quand on critique les gens ensemble.",
    "Quand tu me dis que tu m'aimes.",
    "Quand tu es toute contente et excitée en me voyant.",
    "Quand tu m'envoies plein de TikToks alors qu'on est censés dormir.",
    "Tes messages le matin.",
    "Ta façon de me motiver.",
    "Quand tu me fais des bisous partout.",
    "Les petits cadeaux que tu me fais tout le temps.",
    "Quand tu portes mes habits.",
    "Ton écriture.",
    "Quand tu me lis des histoires.",
    "Quand on fait « ewwww ».",
    "Que tu ne me critiques pas quand j'agis comme un enfant (même si, au fond, un peu).",
    "Ta façon de me comprendre.",
    "Ta tête de canaillon.",
    "Que tu adores le canaillon train.",
    "Quand on gossip.",
    "Quand tu me prépares le petit-déj ou le goûter.",
    "Que tu aimes les animaux.",
    "Quand tu tapes des pieds ou que tu sautilles parce que tu es contente.",
    "Ta tête au réveil, avec tes cheveux en pétard.",
    "Te faire rire.",
    "Quand tu cours pour venir vers moi.",
    "(Parfois) quand tu t'endors au milieu d'une conversation.",
    "Quand tu fais semblant de ne pas dormir.",
    "Quand on parle de caca.",
    "Quand je conduis et que tu me réponds ce qui me fait plaisir, alors que tu n'as aucune idée de la réponse.",
    "Les phrases que nous seuls comprenons.",
    "Ta petite danse quand tu manges alors que tu avais faim.",
    "Quand tu dis « ishk ».",
    "Quand tu dis « gnocchis » ou « Narbonne ».",
    "Ta tête énervée quand je te donne un surnom que tu n'aimes pas."
  ];
  const LOVE_MORE = "Et bien d'autres encore…";

  const TICKETS = [
    { id: "SH", cls: "ticket-sh", kicker: "DESTINATION 01", park: "Shanghai", sub: "Disneyland", local: "上海迪士尼乐园",
      line: "Une journée magique, toi et moi.", serial: "WR-0001-SH" },
    { id: "HK", cls: "ticket-hk", kicker: "DESTINATION 02", park: "Hong Kong", sub: "Disneyland", local: "香港迪士尼樂園",
      line: "Une autre journée, rien qu'à nous.", serial: "WR-0002-HK" }
  ];
  const HOLDER = "LETICIA & MOI";
  /* ===================================================================== */

  const ICONS = {
    lens: '<svg viewBox="0 0 20 20"><circle cx="8" cy="8" r="5.5"/><path d="M12 12l5 5"/></svg>',
    key: '<svg viewBox="0 0 20 20"><circle cx="6" cy="10" r="3.5"/><path d="M9.5 10H18M15 10v3M17.5 10v2"/></svg>',
    journal: '<svg viewBox="0 0 20 20"><rect x="4" y="3" width="12" height="14" rx="1"/><path d="M7 3v14"/></svg>',
    sugar: '<svg viewBox="0 0 20 20"><path d="M4 8l6-3 6 3v6l-6 3-6-3zM4 8l6 3 6-3M10 11v6"/></svg>',
    cards: '<svg viewBox="0 0 20 20"><rect x="3" y="6" width="11" height="8" rx="1"/><path d="M6 4h11v8"/></svg>'
  };
  const ITEMS = {
    lens: { name: "Lentille", desc: "Une petite lentille de verre. Idéale pour lire ce qui est minuscule." },
    key: { name: "Clé ancienne", desc: "Une clé en laiton, encore tiède du mécanisme de l'horloge." },
    journal: { name: "Journal n°3", desc: "Un carnet relié de cuir. Sur la couverture : une main… à six doigts." },
    sugar: { name: "Sucre", desc: "Un morceau de sucre emballé dans un papier. Il est écrit : « Pour le dormeur »." }
  };
  const GUESTS = {
    lapin: { name: "Lapin", clue: "« Toujours en retard : je prendrai la place qui reste. »" },
    chat: { name: "Chat", clue: "« Je m'assois où je veux… sauf à côté du cheval. Il ne parle que de lui. »" },
    loir: { name: "Loir", clue: "« Je ne quitte jamais ma théière. Jamais. »" },
    cheval: { name: "Cheval", clue: "« Je veux la place la plus proche de la télé. Pour revoir mes épisodes. Pas parce que je suis triste. »" }
  };
  const SEAT_SOLUTION = ["chat", "loir", "lapin", "cheval"];

  /* ---------- Symboles du journal (inventés, dessinés en SVG) ---------- */
  const GLYPHS = {
    A: "M3 15h14L10 4zM10 11v.1", D: "M4 4h12v12M4 4v12h6", E: "M3 6q7-6 14 0M3 14q7 6 14 0M10 6v8",
    R: "M4 4a6 6 0 0 0 12 0M10 10v7M6 17h8", I: "M4 4l12 12M16 4L4 16", L: "M5 3v14h10M11 8h4",
    T: "M10 3a7 7 0 1 0 .1 0M10 7v6", N: "M3 10h14M10 3l5 7-5 7-5-7z", G: "M4 16V4h12M8 8h8v8",
    S: "M4 4h12L4 16h12", O: "M4 10a6 6 0 1 0 12 0a6 6 0 1 0-12 0M10 10v.1", M: "M4 6q6 8 12 0M4 14q6 8 12 0"
  };
  const MESSAGE = ["DERRIERE", "LE", "TRIANGLE"];
  const CODE_LETTERS = [...new Set(MESSAGE.join(""))];
  const glyph = (l, s = 22) => `<svg class="glyph" viewBox="0 0 20 20" width="${s}" height="${s}"><path d="${GLYPHS[l]}"/></svg>`;
  const glyphWord = (w, showLetters) => `<span class="gword">${[...w].map(l => `<span class="gcell">${glyph(l)}${showLetters ? `<b>${l}</b>` : ""}</span>`).join("")}</span>`;

  /* ---------- État + sauvegarde ---------- */
  const fresh = () => ({ screen: "start", scene: 0, inv: [], sel: null, f: {}, seen: {}, cards: [], map: {}, seats: [null, null, null, null], hint: { stage: "", n: 0 } });
  let S = fresh();
  const save = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) {} };
  const load = () => { try { const s = JSON.parse(localStorage.getItem(SAVE_KEY)); return s && s.screen ? s : null; } catch (e) { return null; } };

  /* ---------- Son ---------- */
  let sound = true, actx = null;
  function tone(freq = 520, dur = .09, type = "sine", vol = .04, delay = 0) {
    if (!sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === "suspended") actx.resume();
      const t = actx.currentTime + delay, o = actx.createOscillator(), g = actx.createGain();
      o.type = type; o.frequency.value = freq; o.connect(g); g.connect(actx.destination);
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0008, t + dur);
      o.start(t); o.stop(t + dur + .02);
    } catch (e) {}
  }
  const chime = () => [660, 830, 990, 1320].forEach((f, i) => tone(f, .35, "sine", .035, i * .09));
  const nope = () => { tone(220, .12, "triangle", .04); tone(180, .16, "triangle", .04, .1); };
  const tick = () => tone(1400, .03, "square", .015);

  /* ---------- Utilitaires UI ---------- */
  const screens = ["startScreen", "letterScreen", "playScreen", "finalScreen"];
  function showScreen(id) { screens.forEach(s => $(s).classList.toggle("hidden", s !== id)); window.scrollTo(0, 0); }

  function modal(title, content, actions = [], eyebrow = "À OBSERVER") {
    $("dialogTitle").textContent = title; $("dialogContent").innerHTML = content; $("dialogEyebrow").textContent = eyebrow;
    const box = $("dialogActions"); box.innerHTML = "";
    if (!actions.length) actions = [{ label: "Revenir", primary: true }];
    actions.forEach(a => {
      const b = document.createElement("button"); b.textContent = a.label; if (a.primary) b.className = "primary-action";
      b.onclick = () => { if (!a.keep) closeModal(); if (a.run) a.run(); };
      box.appendChild(b);
    });
    $("modalBackdrop").classList.remove("hidden");
  }
  function closeModal() { $("modalBackdrop").classList.add("hidden"); }
  function toast(text) {
    const t = $("toast"); t.textContent = text; t.classList.remove("hidden");
    clearTimeout(toast.tm); toast.tm = setTimeout(() => t.classList.add("hidden"), 2600);
  }
  function addItem(id) { if (!S.inv.includes(id)) S.inv.push(id); tone(680, .1); tone(900, .12, "sine", .03, .08); toast("+ " + ITEMS[id].name); }
  function removeItem(id) { S.inv = S.inv.filter(i => i !== id); if (S.sel === id) S.sel = null; }
  function addCard(id) { if (!S.cards.includes(id)) { S.cards.push(id); toast(`+ Carton « ${GUESTS[id].name} » (${S.cards.length}/4)`); tone(760, .1); } }

  function renderInventory() {
    let html = S.inv.map(id => `<button class="inventory-item ${S.sel === id ? "selected" : ""}" data-item="${id}"><span class="ico">${ICONS[id]}</span>${ITEMS[id].name}</button>`).join("");
    if (S.cards.length) html += `<button class="inventory-item" data-cards="1"><span class="ico">${ICONS.cards}</span>Cartons ${S.cards.length}/4</button>`;
    $("inventory").innerHTML = html || '<p class="empty-inventory">Tes poches sont encore vides.</p>';
    const n = S.inv.length + (S.cards.length ? 1 : 0);
    $("inventoryCount").textContent = n + " objet" + (n > 1 ? "s" : "");
    $("inventory").querySelectorAll("[data-item]").forEach(b => b.onclick = () => {
      const id = b.dataset.item; S.sel = S.sel === id ? null : id; tone(500, .05); refresh();
    });
    const c = $("inventory").querySelector("[data-cards]"); if (c) c.onclick = showCards;
    $("holding").classList.toggle("hidden", !S.sel);
    if (S.sel) $("holdingText").innerHTML = `En main : <b>${ITEMS[S.sel].name}</b>. Touche un élément du décor.`;
  }
  function showCards() {
    modal("Les cartons de place", S.cards.map(id => `<div class="place-card"><b>${GUESTS[id].name}</b><span>${GUESTS[id].clue}</span></div>`).join(""), [], "INVITÉS");
  }

  /* =====================================================================
     DÉCORS (SVG 400×300, trait « dessiné à la main »)
     ===================================================================== */
  const INK = 'stroke="#5b5346" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"';

  function clockFace(cx, cy, r, h, m, numerals = true) {
    const ha = (h % 12) * 30 + m * .5, ma = m * 6;
    let ticks = "";
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; ticks += `<path d="M${cx + Math.sin(a) * r * .86} ${cy - Math.cos(a) * r * .86}L${cx + Math.sin(a) * r * .96} ${cy - Math.cos(a) * r * .96}" stroke="#6d604c" stroke-width="${i % 3 ? 1 : 2}"/>`; }
    const fs = r * .2;
    const nums = numerals ? `<g font-family="IM Fell English,serif" font-size="${fs}" fill="#6d604c" text-anchor="middle">
      <text x="${cx}" y="${cy - r * .58}">XII</text><text x="${cx + r * .64}" y="${cy + fs * .35}">III</text>
      <text x="${cx}" y="${cy + r * .74}">VI</text><text x="${cx - r * .64}" y="${cy + fs * .35}">IX</text></g>` : "";
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#f1e8d4" stroke="#5b5346" stroke-width="1.6"/>${ticks}${nums}
      <path d="M${cx} ${cy}V${cy - r * .48}" stroke="#3f3a32" stroke-width="${Math.max(2.5, r * .08)}" stroke-linecap="round" transform="rotate(${ha} ${cx} ${cy})" class="hand-h"/>
      <path d="M${cx} ${cy}V${cy - r * .74}" stroke="#3f3a32" stroke-width="${Math.max(1.6, r * .045)}" stroke-linecap="round" transform="rotate(${ma} ${cx} ${cy})" class="hand-m"/>
      <circle cx="${cx}" cy="${cy}" r="${Math.max(2.5, r * .06)}" fill="#3f3a32"/>`;
  }
  const wallStripes = (h, color, gap = 22) => { let s = ""; for (let x = 10; x < 400; x += gap) s += `<path d="M${x} 0V${h}" stroke="${color}" stroke-width="1.2"/>`; return s; };

  function art0() {
    const f = S.f, h = f.clockSolved ? 6 : 8, m = f.clockSolved ? 0 : 20;
    const armoire = f.armoireOpen ? `
      <rect x="324" y="102" width="58" height="152" fill="#3f3529" ${INK}/>
      <path d="M324 160h58" stroke="#6b5a45" stroke-width="3"/>
      <rect x="300" y="104" width="22" height="150" fill="#8a7458" ${INK}/><rect x="384" y="104" width="14" height="150" fill="#8a7458" ${INK}/>
      ${f.journalTaken ? "" : `<rect x="334" y="140" width="28" height="18" fill="#7a3f3c" ${INK}/><path d="M340 144h16" stroke="#d4b98a"/>
      <path d="M366 150l6-3 6 3v6l-6 3-6-3z" fill="#fbf8f0" ${INK} stroke-width="1.4"/>`}`
      : `<path d="M353 104v148" ${INK}/><rect x="326" y="112" width="20" height="60" fill="none" ${INK} stroke-width="1.4"/><rect x="360" y="112" width="20" height="60" fill="none" ${INK} stroke-width="1.4"/>
      <rect x="326" y="184" width="20" height="60" fill="none" ${INK} stroke-width="1.4"/><rect x="360" y="184" width="20" height="60" fill="none" ${INK} stroke-width="1.4"/>
      <path d="M358 176a2.6 2.6 0 1 1 .1 0l1 6h-2.2z" fill="#3b342b"/>`;
    return `
      <rect width="400" height="300" fill="#d8cfbd"/>
      <g opacity=".5">${wallStripes(200, "#c3b8a3")}</g>
      <rect y="198" width="400" height="8" fill="#8d7d64"/>
      <rect y="205" width="400" height="95" fill="#a39479" ${INK}/>
      <path d="M0 228h400M0 254h400M0 282h400M60 205v23M180 228v26M300 205v23M110 254v28M260 254v28M340 282v18" stroke="#8a7c63" stroke-width="1.5"/>
      <ellipse cx="200" cy="268" rx="118" ry="22" fill="#d9bdb8" ${INK} stroke-width="1.6"/>
      <ellipse cx="200" cy="268" rx="100" ry="15" fill="none" stroke="#c99f9f" stroke-width="1.2" stroke-dasharray="4 4"/>
      <!-- fenêtre -->
      <rect x="22" y="32" width="86" height="124" fill="#7d6e58" ${INK}/>
      <rect x="30" y="40" width="70" height="108" fill="#e3e5da" ${INK} stroke-width="1.6"/>
      <path d="M30 120q18-12 35 0t35 0V148H30z" fill="#d0d5c8"/>
      <path d="M48 148v-26l-7 8m7-3l7-9M82 148v-20l-6 6m6-2l5-6" stroke="#a7ab9b" stroke-width="1.6" fill="none"/>
      <circle cx="84" cy="58" r="9" fill="#f6f0df"/>
      <path d="M65 40v108M30 94h70" stroke="#7d6e58" stroke-width="3.5"/>
      <rect x="16" y="154" width="98" height="8" fill="#8d7d64" ${INK} stroke-width="1.6"/>
      <path d="M14 26q12 62 3 134h15q-9-72 4-134z" fill="#e7c9c6" ${INK} stroke-width="1.6"/>
      <!-- horloge -->
      <rect x="186" y="120" width="28" height="66" rx="5" fill="#8a7458" ${INK}/>
      <g class="${f.clockSolved ? "pendulum swing" : "pendulum"}"><path d="M200 124v40" stroke="#c9b07a" stroke-width="2"/><circle cx="200" cy="168" r="7" fill="#d9c08c" ${INK} stroke-width="1.4"/></g>
      <circle cx="200" cy="80" r="49" fill="#8a7458" ${INK}/>
      ${clockFace(200, 80, 40, h, m)}
      <!-- tableau -->
      <path d="M300 34l-12-12h24z" fill="none" stroke="#5b5346" stroke-width="1.2"/>
      <rect x="268" y="34" width="64" height="84" fill="#8f7a5c" ${INK}/>
      <rect x="276" y="42" width="48" height="68" fill="#e2d6bd" ${INK} stroke-width="1.4"/>
      <use href="#rabbit" x="282" y="48" width="36" height="58"/>
      <!-- table -->
      <rect x="150" y="174" width="8" height="22" fill="#f3ecd9" ${INK} stroke-width="1.4"/>
      <path d="M154 174q-5-7 0-12q5 5 0 12z" fill="#f0c87a" stroke="#c99a4a" stroke-width="1"/>
      <path d="M226 194l24-5 3 6-24 5z" fill="#f3ecd9" ${INK} stroke-width="1.3"/>
      <rect x="128" y="196" width="144" height="12" rx="3" fill="#8a7458" ${INK}/>
      <rect x="136" y="208" width="128" height="18" fill="#7a654b" ${INK}/>
      <rect x="180" y="211" width="40" height="12" fill="${f.lens ? "#4f4031" : "#8a7458"}" ${INK} stroke-width="1.4"/>
      <circle cx="200" cy="217" r="2" fill="#d4b98a"/>
      <path d="M142 226v40M258 226v40" stroke="#5b5346" stroke-width="6" stroke-linecap="round"/>
      <!-- armoire -->
      <rect x="312" y="90" width="82" height="12" fill="#8a7458" ${INK}/>
      <rect x="318" y="100" width="70" height="158" rx="2" fill="#7a654b" ${INK}/>
      ${armoire}
      <path d="M324 258v8M382 258v8" stroke="#5b5346" stroke-width="5" stroke-linecap="round"/>
      <!-- chat endormi -->
      <g transform="translate(328 66)">
        <path d="M44 20q10 2 8-10" fill="none" stroke="#5b5346" stroke-width="5" stroke-linecap="round"/>
        <path d="M44 20q10 2 8-10" fill="none" stroke="#d5cdbd" stroke-width="2.6" stroke-linecap="round"/>
        <ellipse cx="28" cy="17" rx="22" ry="10" fill="#d5cdbd" ${INK} stroke-width="1.8"/>
        <path d="M2 10l2-9 6 5M14 6l4-7 3 8" fill="#d5cdbd" ${INK} stroke-width="1.6"/>
        <circle cx="11" cy="14" r="9" fill="#d5cdbd" ${INK} stroke-width="1.8"/>
        <path d="M6 13q2 2 4 0M13 13q2 2 4 0" fill="none" stroke="#5b5346" stroke-width="1.2"/>
        <path d="M11 17v.5" stroke="#c58d91" stroke-width="2"/>
        <text x="-6" y="-2" font-size="8" fill="#8a7c63" font-family="IM Fell English,serif" class="zzz">z</text>
      </g>`;
  }

  function art1() {
    const f = S.f;
    const tri = f.triangleMoved
      ? `<path d="M200 30L250 116H150Z" fill="#2f281f" ${INK}/>
         <g transform="rotate(24 142 120)"><path d="M200 22L258 120H142Z" fill="#8a7458" ${INK}/><path d="M200 38L246 114H154Z" fill="#e9dba7" ${INK} stroke-width="1.4"/>
         <path d="M182 92q18-16 36 0q-18 16-36 0z" fill="#fbf8f0" ${INK} stroke-width="1.4"/><circle cx="200" cy="92" r="5.5" fill="#4b473f"/></g>`
      : `<path d="M200 22L258 120H142Z" fill="#8a7458" ${INK}/><path d="M200 38L246 114H154Z" fill="#e9dba7" ${INK} stroke-width="1.4"/>
         <path d="M182 92q18-16 36 0q-18 16-36 0z" fill="#fbf8f0" ${INK} stroke-width="1.4"/><circle cx="200" cy="92" r="5.5" fill="#4b473f" class="eye"/>
         <path d="M190 120l10 6 10-6v12l-10-6-10 6z" fill="#5b5346"/>`;
    return `
      <rect width="400" height="300" fill="#c8c4ae"/>
      <g opacity=".45">${wallStripes(150, "#b3ae96", 34)}</g>
      <rect y="148" width="400" height="58" fill="#a89a7e" ${INK}/>
      <path d="M40 148v58M120 148v58M200 148v58M280 148v58M360 148v58" stroke="#8f8268" stroke-width="1.5"/>
      <rect y="205" width="400" height="95" fill="#8c7e66" ${INK}/>
      <path d="M0 232h400M0 262h400M90 205v27M230 232v30M330 205v27" stroke="#7b6e58" stroke-width="1.5"/>
      <!-- étagère -->
      <rect x="20" y="60" width="124" height="8" fill="#7a654b" ${INK}/>
      <rect x="28" y="26" width="12" height="34" fill="#8e6f5e" ${INK} stroke-width="1.4"/>
      <rect x="42" y="32" width="10" height="28" fill="#8a917e" ${INK} stroke-width="1.4"/>
      <rect x="54" y="22" width="16" height="38" fill="#b7a17b" ${INK} stroke-width="1.6"/>
      <g transform="translate(55 26) scale(.36)" stroke="#5b5346" stroke-width="3" fill="none"><path d="${GLYPHS.A}"/><path transform="translate(0 20)" d="${GLYPHS.T}"/><path transform="translate(0 40)" d="${GLYPHS.L}"/><path transform="translate(0 60)" d="${GLYPHS.A}"/></g>
      <rect x="72" y="30" width="11" height="30" fill="#817f91" ${INK} stroke-width="1.4"/>
      <path d="M86 60l14-30 8 4-14 30z" fill="#a77d68" ${INK} stroke-width="1.4"/>
      <rect x="20" y="110" width="124" height="8" fill="#7a654b" ${INK}/>
      <path d="M32 110v-22q0-6 8-6h8q8 0 8 6v22z" fill="#d6dccf" ${INK} stroke-width="1.4" opacity=".9"/>
      <circle cx="44" cy="98" r="6" fill="#fbf8f0" ${INK} stroke-width="1.2"/><circle cx="45" cy="98" r="2.4" fill="#6c8a8a"/>
      <path d="M96 110l12-26 12 26z" fill="#a8484a" ${INK} stroke-width="1.4"/>
      <circle cx="108" cy="84" r="2.5" fill="#fbf8f0"/>
      <!-- triangle -->
      ${tri}
      <!-- liège -->
      <rect x="282" y="40" width="100" height="76" fill="#c9a777" ${INK}/>
      <rect x="290" y="48" width="34" height="24" fill="#f3ecd9" ${INK} stroke-width="1.2" transform="rotate(-4 307 60)"/>
      <g transform="translate(292 52) scale(.32)" stroke="#5b5346" stroke-width="3" fill="none">${["G", "N", "O", "M", "E"].map((l, i) => `<path transform="translate(${i * 20} 0)" d="${GLYPHS[l]}"/>`).join("")}</g>
      <path d="M293 66h26M293 70h18" stroke="#b5aa94" stroke-width="1.2"/>
      <rect x="332" y="50" width="24" height="28" fill="#e8e3d2" ${INK} stroke-width="1.2" transform="rotate(5 344 64)"/>
      <path d="M340 70q4-12 8 0" fill="#9aa08a"/><text x="344" y="62" font-size="9" text-anchor="middle" fill="#5b5346" font-family="IM Fell English,serif">?</text>
      <rect x="300" y="82" width="28" height="24" fill="#f3ecd9" ${INK} stroke-width="1.2" transform="rotate(3 314 94)"/>
      <path d="M346 90q14-4 22 10" fill="none" stroke="#5b5346" stroke-width="1.4"/>
      <path d="M307 52L344 54L314 86L362 96" fill="none" stroke="#b5484a" stroke-width="1.2"/>
      <circle cx="307" cy="52" r="2" fill="#b5484a"/><circle cx="344" cy="54" r="2" fill="#b5484a"/><circle cx="314" cy="86" r="2" fill="#b5484a"/><circle cx="362" cy="96" r="2" fill="#b5484a"/>
      <!-- bureau + journal -->
      <path d="M112 196q-2-22 14-26l6 10" fill="none" ${INK}/><path d="M118 170l-8-10h24z" fill="#9a9883" ${INK} stroke-width="1.4"/>
      <rect x="96" y="196" width="208" height="12" fill="#7a654b" ${INK}/>
      <path d="M106 208v54M294 208v54" stroke="#5b5346" stroke-width="6" stroke-linecap="round"/>
      <g transform="rotate(-6 200 186)">
        <rect x="170" y="174" width="60" height="24" rx="2" fill="#7a3f3c" ${INK}/>
        <path d="M176 174v24" stroke="#5e302d" stroke-width="2"/>
        <path d="M196 192v-8m3 8v-10m3 10v-11m3 11v-10m3 10v-8m3 8v-6m-15 8q6 4 15 0" fill="none" stroke="#d4b98a" stroke-width="1.2"/>
        <text x="220" y="190" font-size="9" fill="#d4b98a" font-family="IM Fell English,serif">3</text>
      </g>
      <rect x="250" y="186" width="18" height="10" fill="#f3ecd9" ${INK} stroke-width="1.2"/>
      <!-- cochon -->
      <g transform="translate(300 222)">
        <ellipse cx="28" cy="20" rx="26" ry="17" fill="#e6c3bd" ${INK}/>
        <path d="M8 34v8M20 36v8M36 36v8M48 34v8" stroke="#5b5346" stroke-width="4" stroke-linecap="round"/>
        <circle cx="12" cy="12" r="13" fill="#e6c3bd" ${INK}/>
        <path d="M2 2l2-8 7 5M16 -1l6-6 2 9" fill="#e0b2ab" ${INK} stroke-width="1.6"/>
        <ellipse cx="6" cy="16" rx="6" ry="4.5" fill="#d9a59d" ${INK} stroke-width="1.4"/>
        <path d="M4 16v.1M8 16v.1" stroke="#5b5346" stroke-width="2"/>
        <circle cx="8" cy="8" r="1.6" fill="#4b473f"/><circle cx="17" cy="8" r="1.6" fill="#4b473f"/>
        <path d="M54 16q8-4 4 4q-4 4 2 6" fill="none" ${INK} stroke-width="1.6"/>
        <rect x="16" y="22" width="9" height="7" fill="#f3ecd9" ${INK} stroke-width="1"/>
      </g>`;
  }

  function guestArt(id, cx) {
    if (id === "lapin") return `<use href="#rabbit" x="${cx - 16}" y="112" width="32" height="48"/>`;
    if (id === "chat") return `<g transform="translate(${cx} 140)"><path d="M-14 -10l2-12 8 6h8l8-6 2 12" fill="#b9a8c2" ${INK} stroke-width="1.6"/><circle r="15" fill="#b9a8c2" ${INK} stroke-width="1.6"/><path d="M-7 -2q2-3 4 0M3 -2q2-3 4 0" fill="none" stroke="#3f3a32" stroke-width="1.4"/><path d="M-9 5q9 8 18 0" fill="#fbf8f0" stroke="#3f3a32" stroke-width="1.3"/></g>`;
    if (id === "loir") return `<g transform="translate(${cx} 146)"><circle cx="-8" cy="-12" r="5" fill="#b59a7c" ${INK} stroke-width="1.4"/><circle cx="8" cy="-12" r="5" fill="#b59a7c" ${INK} stroke-width="1.4"/><ellipse rx="13" ry="11" fill="#c9b08f" ${INK} stroke-width="1.6"/><path d="M-6 -2q2 2 4 0M2 -2q2 2 4 0" fill="none" stroke="#3f3a32" stroke-width="1.2"/><path d="M0 3v.1" stroke="#3f3a32" stroke-width="2"/></g>`;
    return `<g transform="translate(${cx} 138)"><path d="M-4 -24l-2-8 6 5M6 -24l4-8 1 9" fill="#8e7a68" ${INK} stroke-width="1.4"/><path d="M-10 -20q10-8 18 0l6 26q-2 10-14 10q-12 0-14-10z" fill="#8e7a68" ${INK} stroke-width="1.6"/><path d="M-6 -6h8M4 -6h8" stroke="#2f2b25" stroke-width="4" stroke-linecap="round"/><path d="M-12 14h26v10h-26z" fill="#3f3a32"/></g>`;
  }

  function art2() {
    const f = S.f, seats = [72, 137, 202, 267];
    const guests = f.seated ? SEAT_SOLUTION.map((g, i) => guestArt(g, seats[i])).join("") : "";
    const chairs = seats.map(x => `<rect x="${x - 18}" y="116" width="36" height="48" rx="12" fill="#9a8670" ${INK}/><path d="M${x} 128q-6-6-6 0q0 5 6 9q6-4 6-9q0-6-6 0z" fill="#e7c9c6"/>`).join("");
    const cups = seats.map(x => `<path d="M${x - 8} 158h14q0 10-7 10t-7-10zM${x + 6} 160q5 0 3 4" fill="#fbf8f0" ${INK} stroke-width="1.3"/>`).join("");
    const loir = f.loirAwake ? "" : `<circle cx="131" cy="134" r="4" fill="#b59a7c" ${INK} stroke-width="1.2"/><circle cx="141" cy="134" r="4" fill="#b59a7c" ${INK} stroke-width="1.2"/><text x="152" y="124" font-size="9" fill="#8a7c63" font-family="IM Fell English,serif" class="zzz">z z</text>`;
    return `
      <rect width="400" height="300" fill="#e8ddcb"/>
      <g opacity=".55">${wallStripes(205, "#ecd2cf", 26)}</g>
      <rect y="200" width="400" height="8" fill="#a8977c"/>
      <rect y="207" width="400" height="93" fill="#b4a58e" ${INK}/>
      <path d="M0 236h400M0 268h400M70 207v29M210 236v32M330 207v29" stroke="#9f907a" stroke-width="1.5"/>
      <!-- fenêtre -->
      <rect x="20" y="28" width="62" height="84" rx="31" fill="#8a7458" ${INK}/>
      <rect x="27" y="35" width="48" height="72" rx="24" fill="#dfe5da" ${INK} stroke-width="1.4"/>
      <path d="M51 35v72M27 72h48" stroke="#8a7458" stroke-width="3"/>
      <!-- pendule -->
      <circle cx="120" cy="42" r="21" fill="#8a7458" ${INK}/>${clockFace(120, 42, 16, 6, 0, false)}
      <!-- tableau du chat -->
      <rect x="170" y="24" width="72" height="52" fill="#8f7a5c" ${INK}/>
      <rect x="177" y="31" width="58" height="38" fill="#d9d2de" ${INK} stroke-width="1.3"/>
      <path d="M190 52q16 14 32 0q-16 6-32 0z" fill="#fbf8f0" ${INK} stroke-width="1.3"/>
      <path d="M194 54v3M199 56v3M204 57v3M209 57v3M214 56v3M219 54v3" stroke="#5b5346" stroke-width=".9"/>
      <g class="${f.chatCard ? "" : "cat-eyes"}"><ellipse cx="197" cy="42" rx="4" ry="5" fill="#e6d68e" ${INK} stroke-width="1"/><ellipse cx="215" cy="42" rx="4" ry="5" fill="#e6d68e" ${INK} stroke-width="1"/><path d="M197 39v6M215 39v6" stroke="#3f3a32" stroke-width="1.4"/></g>
      <!-- télé -->
      <rect x="318" y="150" width="68" height="58" fill="#7a654b" ${INK}/><path d="M324 208v8M380 208v8" stroke="#5b5346" stroke-width="4"/>
      <path d="M342 100l-10-16M362 100l12-18" stroke="#5b5346" stroke-width="1.6"/>
      <rect x="320" y="100" width="64" height="50" rx="8" fill="#8a7458" ${INK}/>
      <rect x="327" y="107" width="42" height="36" rx="6" fill="#c9cfc1" ${INK} stroke-width="1.3" class="tv-screen"/>
      <path d="M340 140q0-14 6-20l-2-6 5 4q8 0 10 8l-5 2q-2 6 2 12z" fill="#7c6a5a"/>
      <path d="M346 126h7" stroke="#2f2b25" stroke-width="2.4"/>
      <circle cx="376" cy="114" r="2.4" fill="#d4b98a"/><circle cx="376" cy="124" r="2.4" fill="#d4b98a"/>
      <rect x="330" y="238" width="34" height="10" fill="#3f3a32" ${INK} stroke-width="1.2"/><rect x="336" y="240" width="20" height="5" fill="#f3ecd9"/>
      <!-- table -->
      ${chairs}${guests}
      <path d="M36 160h268l6 40q-140 10-280 0z" fill="#f3ecd9" ${INK}/>
      <path d="M30 200q10 8 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0" fill="none" stroke="#c58d91" stroke-width="1.4"/>
      <path d="M60 204v50M280 204v50" stroke="#5b5346" stroke-width="6" stroke-linecap="round"/>
      ${cups}
      ${f.lapinCard ? "" : `<rect x="214" y="170" width="20" height="12" fill="#fbf8f0" ${INK} stroke-width="1.2" transform="rotate(-8 224 176)"/>`}
      <!-- théière -->
      ${loir}
      <path d="M118 158q-6-20 18-22q24 2 18 22z" fill="#e7c9c6" ${INK}/>
      <path d="M154 146q10-2 12-12" fill="none" ${INK} stroke-width="3"/>
      <path d="M118 146q-8 2-6 8" fill="none" ${INK} stroke-width="2"/>
      <path d="M128 136q8-6 16 0" fill="#d9b0ad" ${INK} stroke-width="1.6"/>`;
  }

  /* ---------- Définition des scènes ---------- */
  const SCENES = [
    { title: "La pièce de l'horloger", chapter: "CHAPITRE I · LE TEMPS SUSPENDU", subtitle: "Le temps semble s'être arrêté ici.", caption: "Quelque part, un tic-tac hésite.", art: art0,
      spots: [["window", 14, 24, 100, 140, "La fenêtre"], ["clock", 150, 28, 100, 160, "L'horloge"], ["portrait", 262, 20, 76, 102, "Le tableau"],
        ["table", 124, 166, 152, 64, "La table"], ["armoire", 300, 100, 98, 162, "L'armoire"], ["cat", 320, 54, 66, 36, "Le chat"]] },
    { title: "Le bureau des mystères", chapter: "CHAPITRE II · LE JOURNAL", subtitle: "Certaines choses ne sont pas ce qu'elles semblent être.", caption: "Quelqu'un a beaucoup enquêté, ici.", art: art1,
      spots: [["shelf", 16, 18, 132, 104, "L'étagère"], ["triangle", 140, 18, 120, 116, "Le tableau triangulaire"], ["board", 278, 36, 108, 84, "Le tableau de liège"],
        ["journal", 150, 162, 104, 44, "Le journal"], ["pig", 290, 208, 76, 62, "Le cochon en peluche"]] },
    { title: "Le goûter étrange", chapter: "CHAPITRE III · L'HEURE DU THÉ", subtitle: "Ici, il est toujours six heures.", caption: "Une table dressée pour des invités en retard.", art: art2,
      spots: [["clock", 96, 18, 48, 48, "La pendule"], ["painting", 164, 18, 84, 64, "Le tableau au sourire"], ["tv", 314, 78, 76, 176, "La télévision"],
        ["teapot", 108, 118, 62, 44, "La théière"], ["table", 30, 162, 280, 44, "La table"]] }
  ];

  /* ---------- Étapes, objectifs, indices ---------- */
  function stage() {
    const f = S.f;
    if (S.scene === 0) {
      if (!f.lens) return "lens";
      if (!f.sawTime && !f.clockSolved) return "portrait";
      if (!f.clockSolved) return "clock";
      if (!f.armoireOpen) return "key";
      return "go";
    }
    if (S.scene === 1) return f.decoded ? "triangle" : "decode";
    if (S.cards.filter(c => c !== "loir").length < 3) return "cards";
    if (!f.loirAwake) return "loir";
    return "seat";
  }
  const OBJECTIVES = {
    lens: "Trouve ce qui retient le temps prisonnier.", portrait: "Trouve ce qui retient le temps prisonnier.",
    clock: "Remets l'horloge à la bonne heure.", key: "Une clé… mais pour quelle serrure ?", go: "Suis le lapin.",
    decode: "Déchiffre le journal codé.", triangle: "Trouve ce que le message désigne.",
    cards: "Réunis les cartons de place des invités.", loir: "Réveille l'invité qui dort.", seat: "Installe chaque invité à sa place."
  };
  const HINTS = {
    lens: ["Une pièce d'horloger cache souvent de petits outils…", "La table a un tiroir.", "Touche la table, puis ouvre le tiroir : il contient une lentille."],
    portrait: ["Ta lentille sert à voir ce qui est minuscule.", "Le portrait du lapin montre une montre bien trop petite pour être lue.", "Touche la lentille dans l'inventaire, puis touche le tableau."],
    clock: ["La montre du lapin indique l'heure à laquelle l'horloge doit repartir.", "C'est l'heure du thé : six heures pile.", "Touche l'horloge et règle-la sur 6 h 00 : petite aiguille sur VI, grande aiguille sur XII."],
    key: ["Une clé, une serrure… il n'y en a qu'une dans la pièce.", "L'armoire est fermée à clé.", "Touche la clé dans l'inventaire, puis touche l'armoire."],
    go: ["Le lapin s'est enfui par l'armoire.", "Regarde dans l'armoire.", "Touche l'armoire, prends ce qu'il y a dedans et suis le lapin."],
    decode: ["Le journal est écrit en symboles. La pièce contient des traductions.", "Trois sources : le coin déchiré du journal, un livre de l'étagère, une coupure sur le tableau de liège.", "D, E, R (journal) · A, T, L (le livre ATLAS) · G, N (l'article GNOME). La dernière lettre se devine : DERR?ERE LE TR?ANGLE → c'est un I."],
    triangle: ["Le message t'indique où regarder.", "« Derrière le triangle »… il y en a un au mur.", "Touche le tableau triangulaire."],
    cards: ["Chaque invité a laissé un carton de place quelque part.", "Regarde la télévision, le tableau au sourire et la table.", "Touche la télé, le tableau du chat et la table : chacun donne un carton."],
    loir: ["Quelqu'un ronfle dans la théière.", "Les loirs adorent le sucre. Tu en as ramassé un dans la première pièce.", "Touche le sucre dans l'inventaire, puis touche la théière."],
    seat: ["Chaque carton impose une contrainte. Commence par les plus strictes.", "La télé est à droite : le cheval prend la place 4. Le loir reste avec sa théière : place 2. Le chat refuse d'être à côté du cheval.", "Chat 1 · Loir 2 · Lapin 3 · Cheval 4."]
  };

  /* ---------- Rendu de la scène ---------- */
  function renderScene() {
    const d = SCENES[S.scene];
    $("sceneTitle").textContent = d.title; $("chapterLabel").textContent = d.chapter;
    $("sceneSubtitle").textContent = d.subtitle; $("sceneCaption").textContent = d.caption;
    const spots = d.spots.map(([id, x, y, w, h, label]) => {
      const unseen = !S.seen[S.scene + id];
      return `<g class="hs" data-hs="${id}" role="button" tabindex="0" aria-label="${label}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>
        ${unseen ? `<g transform="translate(${x + w - 8} ${y + 8})"><path class="spark" d="M0-5.5L1.4-1.4 5.5 0 1.4 1.4 0 5.5-1.4 1.4-5.5 0-1.4-1.4Z"/></g>` : ""}</g>`;
    }).join("");
    $("sceneArt").innerHTML = `<svg class="scene-svg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet"><g filter="url(#wobble)">${d.art()}</g><g class="hits">${spots}</g></svg>`;
    const st = stage();
    $("objectiveText").textContent = OBJECTIVES[st];
    if (S.hint.stage !== st) { S.hint = { stage: st, n: 0 }; }
    $("hintText").textContent = S.hint.n ? `Indice ${S.hint.n}/3 : ${HINTS[st][S.hint.n - 1]}` : "Le lapin n'a pas l'air d'aimer attendre.";
    $("hintButton").innerHTML = S.hint.n >= 3 ? "Plus d'indice pour cette étape" : "Demander un indice <span>↗</span>";
    $("hintButton").disabled = S.hint.n >= 3;
  }
  function refresh() { if (S.screen === "play") renderScene(); renderInventory(); save(); }

  $("sceneArt").addEventListener("click", e => { const g = e.target.closest(".hs"); if (g) interact(g.dataset.hs); });
  $("sceneArt").addEventListener("keydown", e => { if (e.key === "Enter") { const g = e.target.closest(".hs"); if (g) interact(g.dataset.hs); } });

  function cameo({ x, y, w, run = "right", stay = 1500, speech }) {
    const el = document.createElement("div");
    el.className = "cameo" + (x > 55 ? " speech-left" : ""); el.style.cssText = `left:${x}%;top:${y}%;width:${w}%`;
    el.innerHTML = (speech ? `<div class="speech small">${speech}</div>` : "") + '<svg viewBox="0 0 180 260"><use href="#rabbit"/></svg>';
    $("sceneFrame").appendChild(el);
    tone(1200, .05, "sine", .03); tone(1500, .05, "sine", .03, .08);
    setTimeout(() => el.classList.add("run-" + run), stay);
    setTimeout(() => el.remove(), stay + 1100);
  }

  /* =====================================================================
     INTERACTIONS
     ===================================================================== */
  function interact(id) {
    S.seen[S.scene + id] = true;
    tone(440, .05);
    if (S.sel) { useItem(S.sel, id); refresh(); return; }
    [examine0, examine1, examine2][S.scene](id);
    refresh();
  }

  function useItem(item, target) {
    const k = S.scene + ":" + item + ":" + target;
    const uses = {
      "0:lens:portrait": () => { S.sel = null; S.f.sawTime = true; watchZoom(); },
      "0:lens:clock": () => modal("À travers la lentille", "Le cadran est parfaitement net… mais ce n'est pas lui qui cache un secret."),
      "0:lens:cat": () => modal("Le chat, en très grand", "Ses moustaches sont impeccables. Il ronfle légèrement. Aucun indice, mais beaucoup de mignonnerie."),
      "0:key:armoire": () => {
        removeItem("key"); S.f.armoireOpen = true; chime();
        modal("Clic.", "La clé tourne. La porte de l'armoire s'ouvre en grinçant. Il y a quelque chose à l'intérieur…", [{ label: "Regarder", primary: true, run: () => examine0("armoire") }]);
      },
      "2:sugar:teapot": () => {
        removeItem("sugar"); S.f.loirAwake = true; addCard("loir"); chime();
        modal("« Hein ? Du sucre ? »", "Un petit loir sort la tête de la théière, grignote le sucre, bâille… et te tend son carton de place avant de se rendormir à moitié.<div class=\"place-card\"><b>Loir</b><span>" + GUESTS.loir.clue + "</span></div>", [], "UN INVITÉ SE RÉVEILLE");
      },
      "2:sugar:table": () => modal("Pas ici", "Personne à table n'a l'air d'avoir besoin de sucre. Quelqu'un d'autre, peut-être ?")
    };
    if (uses[k]) { uses[k](); return; }
    nope();
    modal("Rien ne se passe", `Utiliser « ${ITEMS[item].name} » ici ne donne rien. Essaie ailleurs.`, [{ label: "D'accord", primary: true }, { label: "Ranger l'objet", run: () => { S.sel = null; refresh(); } }], "INVENTAIRE");
  }

  /* ---------- Scène 1 ---------- */
  function examine0(id) {
    const f = S.f;
    if (id === "window") modal("La fenêtre", "Dehors, la brume recouvre le jardin. Une silhouette blanche file entre les arbres… en consultant sa montre.");
    else if (id === "cat") {
      tone(180, .25, "sawtooth", .012); tone(170, .25, "sawtooth", .012, .28);
      modal("Le chat", f.catPet ? "Il ronronne. Ce n'est pas un indice, c'est juste un chat. (Mais il est très mignon.)" : "Un chat gris roulé en boule dort sur l'armoire. Il ouvre un œil, juge ta présence acceptable, et se rendort.", [{ label: "Le caresser", primary: true, run: () => { f.catPet = true; toast("Prrrrr…"); tone(150, .4, "sawtooth", .01); save(); } }, { label: "Le laisser dormir" }]);
    }
    else if (id === "portrait") {
      if (f.sawTime) return watchZoom();
      modal("Le portrait", "Un lapin blanc en gilet pose fièrement avec sa montre à gousset. Elle est peinte si petite qu'on ne peut pas lire l'heure à l'œil nu.<br><br>Sous le cadre, gravé : <em>« Il n'est jamais à l'heure. Sauf pour une seule chose. »</em>");
    }
    else if (id === "table") {
      if (!f.lens) modal("La table", "Une bougie, et un billet griffonné : <em>« Le temps s'est arrêté quand il est parti. Il ne repartira qu'à son heure préférée. »</em><br><br>Le petit tiroir est entrouvert.", [{ label: "Ouvrir le tiroir", primary: true, run: () => { f.lens = true; addItem("lens"); refresh(); modal("Dans le tiroir", "Une petite lentille de verre, gravée d'un minuscule lapin.", [{ label: "La garder", primary: true }], "OBJET TROUVÉ"); } }, { label: "Plus tard" }]);
      else modal("La table", "<em>« Le temps s'est arrêté quand il est parti. Il ne repartira qu'à son heure préférée. »</em><br><br>Le tiroir est vide maintenant.");
    }
    else if (id === "clock") {
      if (f.clockSolved) modal("L'horloge", "Tic, tac. Le pendule oscille à nouveau. Six heures : l'heure du thé.");
      else clockPuzzle();
    }
    else if (id === "armoire") {
      if (!f.armoireOpen) {
        if (S.inv.includes("key")) modal("L'armoire", "Une serrure en laiton. Ta clé ancienne semble avoir exactement la bonne taille.<br><br><small>Touche la clé dans ton inventaire, puis l'armoire.</small>", [{ label: "Prendre la clé en main", primary: true, run: () => { S.sel = "key"; refresh(); } }]);
        else modal("L'armoire", "Fermée à clé. Le bois sent la cannelle et le vieux papier. Derrière, on croirait entendre… un tic-tac pressé ?");
      } else if (!f.journalTaken) {
        modal("Dans l'armoire", "Sur l'étagère : un carnet relié de cuir et un morceau de sucre emballé dans du papier.<br><br>Le fond de l'armoire n'est pas un fond. C'est une porte.", [{ label: "Tout prendre", primary: true, run: () => {
          f.journalTaken = true; addItem("journal"); addItem("sugar"); refresh();
          cameo({ x: 79, y: 40, w: 12, run: "right", stay: 1300, speech: "En retard !" });
          setTimeout(() => modal("Le lapin !", "Il vient de surgir du fond de l'armoire, de regarder sa montre… et de s'y engouffrer à nouveau.", [{ label: "Suivre le lapin", primary: true, run: () => goScene(1) }], "IL S'ENFUIT"), 2300);
        } }]);
      } else modal("L'armoire", "Le fond de l'armoire s'ouvre sur un couloir sombre. On entend un tic-tac s'éloigner.", [{ label: "Suivre le lapin", primary: true, run: () => goScene(1) }, { label: "Rester encore un peu" }]);
    }
  }

  function watchZoom() {
    chime();
    modal("La montre du lapin", `<div class="zoom-lens"><svg viewBox="0 0 160 160"><circle cx="80" cy="80" r="74" fill="#e7d8b8" stroke="#a88f5f" stroke-width="6"/>${clockFace(80, 80, 60, 6, 0)}</svg></div>
      À travers la lentille, la minuscule montre devient lisible. Une inscription court autour du cadran : <em>« L'heure du thé, toujours. »</em>`, [{ label: "Je retiens", primary: true }], "À LA LOUPE");
  }

  function clockPuzzle() {
    let h = S.f.ch ?? 8, m = S.f.cm ?? 20;
    const draw = () => {
      $("puzClock").innerHTML = `<circle cx="90" cy="90" r="84" fill="#8a7458" stroke="#5b5346" stroke-width="3"/>${clockFace(90, 90, 72, h, m)}`;
      $("puzTime").textContent = `${String(h % 12 || 12)} h ${String(m).padStart(2, "0")}`;
      S.f.ch = h; S.f.cm = m;
    };
    modal("Le cadran", `<p>Les aiguilles sont bloquées. Une petite plaque : <em>« Je ne repartirai qu'à l'heure préférée de mon maître. »</em></p>
      <svg id="puzClock" class="puz-clock" viewBox="0 0 180 180"></svg><p class="puz-time" id="puzTime"></p>
      <div class="sequence-row"><button id="hBtn">Petite aiguille ↻</button><button id="mBtn">Grande aiguille ↻</button></div>`,
      [{ label: "C'est l'heure", primary: true, keep: true, run: () => {
        if (h % 12 === 6 && m === 0) {
          closeModal(); S.f.clockSolved = true; removeItem("lens"); addItem("key"); chime(); refresh();
          modal("Tic… tac…", "Le pendule se remet à osciller. Sous le cadran, un minuscule tiroir s'ouvre avec un déclic : il contient une clé ancienne.", [{ label: "Prendre la clé", primary: true }], "ÉNIGME RÉSOLUE");
        } else { nope(); $("puzClock").classList.remove("shake"); void $("puzClock").offsetWidth; $("puzClock").classList.add("shake"); $("puzTime").textContent = "Les aiguilles frémissent… mais rien ne se passe."; }
      } }, { label: "Fermer", run: save }], "ÉNIGME · L'HORLOGE");
    $("hBtn").onclick = () => { h = (h % 12) + 1; tick(); draw(); };
    $("mBtn").onclick = () => { m = (m + 5) % 60; tick(); draw(); };
    draw();
  }

  /* ---------- Scène 2 ---------- */
  function examine1(id) {
    const f = S.f;
    if (id === "shelf") modal("L'étagère", `Des livres sur les phénomènes inexpliqués, un bocal contenant un œil (en verre, on espère) et un petit bonnet rouge pointu.<br><br>Un vieil atlas attire ton attention : son titre est écrit en symboles sur la tranche… et en lettres normales sur la couverture.
      <div class="clue-box">${glyphWord("ATLAS", true)}</div>`, [], "UNE TRADUCTION");
    else if (id === "board") modal("Le tableau de liège", `Des photos floues, des coupures de journaux et de la ficelle rouge partout. Un gros titre est écrit en symboles ; quelqu'un a noté la traduction au crayon :
      <div class="clue-box">${glyphWord("GNOME", true)}</div><em>« Ils sont plus nombreux qu'on ne le croit. Ne jamais accepter leur invitation à danser. »</em>`, [], "UNE TRADUCTION");
    else if (id === "pig") modal("Le cochon en peluche", "Un cochon tout doux, avec un air profondément satisfait. Sur l'étiquette de son collier :<br><br><em>« Certains mots se devinent tout seuls, même quand il manque une lettre. »</em>", [{ label: "Le câliner", primary: true, run: () => { toast("Il sent la barbe à papa."); tone(300, .1, "triangle", .03); } }, { label: "Revenir" }]);
    else if (id === "triangle") {
      if (!f.decoded) { tone(330, .08, "square", .02); tone(392, .08, "square", .02, .1); tone(330, .2, "square", .02, .2); modal("Le tableau triangulaire", "Un triangle jaune avec un seul œil. Il te fixe. Tu as la désagréable impression qu'il sait quelque chose… et qu'il trouve ça très drôle."); }
      else if (!f.triangleMoved) {
        f.triangleMoved = true; chime(); refresh();
        cameo({ x: 46, y: 12, w: 9, run: "in", stay: 900 });
        setTimeout(() => modal("Derrière le triangle", "Le tableau pivote dans un grincement. Derrière : un passage étroit… et, tout au fond, deux grandes oreilles blanches qui disparaissent. Ça sent le thé.", [{ label: "Suivre le lapin", primary: true, run: () => goScene(2) }], "PASSAGE SECRET"), 1500);
      } else modal("Le passage", "Le passage derrière le triangle sent le thé et les biscuits.", [{ label: "Suivre le lapin", primary: true, run: () => goScene(2) }, { label: "Rester encore un peu" }]);
    }
    else if (id === "journal") journalPuzzle();
  }

  function journalPuzzle() {
    const solvedAll = () => CODE_LETTERS.every(l => (S.map[l] || "") === l);
    const renderMsg = () => MESSAGE.map(w => `<span class="gword">${[...w].map(l => `<span class="gcell">${glyph(l)}<b class="${S.map[l] ? "" : "empty"}">${S.map[l] || "·"}</b></span>`).join("")}</span>`).join("");
    if (S.f.decoded) return modal("Le journal n°3", `<div class="cipher-msg">${renderMsg()}</div><p>Le message est clair : <strong>DERRIÈRE LE TRIANGLE</strong>.</p>`, [], "DÉCHIFFRÉ");
    modal("Le journal n°3", `<p>Une main à six doigts sur la couverture. À l'intérieur, des pages de notes sur des créatures étranges… et une seule phrase codée, entourée trois fois :</p>
      <div class="cipher-msg" id="cipherMsg">${renderMsg()}</div>
      <p class="small-note">Un coin de grille, déchiré, est glissé entre les pages :</p>
      <div class="clue-box">${["D", "E", "R"].map(l => `<span class="gcell">${glyph(l)}<b>${l}</b></span>`).join("")}</div>
      <p class="small-note">Ta grille de déchiffrement (écris une lettre sous chaque symbole) :</p>
      <div class="cipher-grid">${CODE_LETTERS.map(l => `<label class="cipher-cell">${glyph(l, 26)}<input maxlength="1" data-l="${l}" value="${S.map[l] || ""}" autocomplete="off" autocapitalize="characters" spellcheck="false"></label>`).join("")}</div>
      <p class="sequence-output" id="cipherStatus"></p>`,
      [{ label: "Vérifier", primary: true, keep: true, run: check }, { label: "Fermer", run: save }], "ÉNIGME · DÉCRYPTAGE");
    const inputs = [...document.querySelectorAll(".cipher-cell input")];
    inputs.forEach((inp, i) => inp.addEventListener("input", () => {
      inp.value = inp.value.toUpperCase().replace(/[^A-Z]/g, "");
      S.map[inp.dataset.l] = inp.value; tick();
      $("cipherMsg").innerHTML = renderMsg();
      if (inp.value && inputs[i + 1] && !inputs[i + 1].value) inputs[i + 1].focus();
      if (solvedAll()) check();
    }));
    function check() {
      if (solvedAll()) {
        S.f.decoded = true; closeModal(); chime(); refresh();
        modal("Le code est percé !", `<div class="cipher-msg">${renderMsg()}</div><p>Les symboles semblent frémir sur la page : <strong>DERRIÈRE LE TRIANGLE</strong>.</p>`, [{ label: "Regarder autour de moi", primary: true }], "ÉNIGME RÉSOLUE");
      } else {
        const filled = CODE_LETTERS.filter(l => S.map[l]).length;
        const right = CODE_LETTERS.filter(l => S.map[l] === l).length;
        $("cipherStatus").textContent = filled < CODE_LETTERS.length ? `Il reste ${CODE_LETTERS.length - filled} symbole(s) à traduire.` : `${right}/${CODE_LETTERS.length} symboles sont justes. Relis bien le message.`;
        if (filled === CODE_LETTERS.length) nope();
      }
      save();
    }
  }

  /* ---------- Scène 3 ---------- */
  function examine2(id) {
    const f = S.f;
    if (id === "clock") modal("La pendule", "Elle indique six heures. Elle indique <em>toujours</em> six heures. Ici, il est éternellement l'heure du thé, ce qui explique la quantité de tasses sales.");
    else if (id === "painting") {
      if (!f.chatCard) {
        f.chatCard = true; addCard("chat"); tone(700, .3, "sine", .02); tone(520, .4, "sine", .02, .2);
        modal("Le tableau au sourire", "Un sourire flotte dans le cadre, tout seul. Puis, petit à petit, un chat apparaît autour et te regarde d'un air entendu.<br><br>Il laisse tomber un carton de place, et s'efface à nouveau, en commençant par la queue.<div class=\"place-card\"><b>Chat</b><span>" + GUESTS.chat.clue + "</span></div>", [], "UN INVITÉ");
      } else modal("Le tableau au sourire", "Il ne reste qu'un sourire. Il a l'air très content de lui.");
    }
    else if (id === "tv") {
      const first = !f.chevalCard;
      if (first) { f.chevalCard = true; addCard("cheval"); }
      [392, 440, 494, 440].forEach((fq, i) => tone(fq, .16, "triangle", .025, i * .16));
      modal("La télévision", `Une vieille télé diffuse le générique d'une sitcom des années 90 : <strong>« Horsin' Around »</strong>. Le héros, un cheval, fait des blagues à trois enfants. Les rires enregistrés sont très enthousiastes. Le cheval, lui, l'est beaucoup moins.<br><br>Au pied du meuble, une cassette VHS : <em>« L'intégrale. NE PAS parler de la saison 2. »</em>
        ${first ? `<br><br>Sur la télé, un carton de place, un peu froissé :<div class="place-card"><b>Cheval</b><span>${GUESTS.cheval.clue}</span></div>` : ""}`, [], first ? "UN INVITÉ" : "À OBSERVER");
    }
    else if (id === "teapot") {
      if (!f.loirAwake) modal("La théière", "Elle ronfle. Doucement, régulièrement. Deux petites oreilles rondes dépassent du couvercle.<br><br>Quelqu'un dort là-dedans, et n'a visiblement aucune intention de se réveiller… à moins d'une bonne raison.", S.inv.includes("sugar") ? [{ label: "Lui offrir le sucre", primary: true, run: () => { useItem("sugar", "teapot"); refresh(); } }, { label: "Le laisser dormir" }] : []);
      else modal("La théière", "Le loir y est retourné. Il dort, mais d'un sommeil satisfait.");
    }
    else if (id === "table") {
      if (!f.lapinCard) { f.lapinCard = true; addCard("lapin"); }
      if (f.seated) return modal("La table", "Tout le monde est à sa place. Le goûter peut commencer.");
      if (S.cards.length < 4) {
        modal("La table", `Quatre chaises, quatre tasses, une théière au centre-gauche et une télé tout au bout à droite.<br><br>${S.cards.includes("lapin") ? "Près des tasses traînait un carton :" : ""}<div class="place-card"><b>Lapin</b><span>${GUESTS.lapin.clue}</span></div>
          Il te manque encore des cartons d'invités (${S.cards.length}/4).`);
      } else seatPuzzle();
    }
  }

  function seatPuzzle() {
    const order = ["lapin", "chat", "loir", "cheval"];
    const draw = () => {
      $("seatRow").innerHTML = S.seats.map((g, i) => `<button class="seat ${g ? "filled" : ""}" data-i="${i}"><small>Place ${i + 1}${i === 1 ? " · théière" : ""}${i === 3 ? " · télé →" : ""}</small><b>${g ? GUESTS[g].name : "?"}</b></button>`).join("");
      $("seatRow").querySelectorAll(".seat").forEach(b => b.onclick = () => {
        const i = +b.dataset.i, cur = S.seats[i];
        let next = cur ? order.indexOf(cur) + 1 : 0;
        S.seats[i] = next >= order.length ? null : order[next];
        tick(); draw(); save();
      });
    };
    modal("Le plan de table", `<p>Touche une place pour changer d'invité.</p><div class="seat-row" id="seatRow"></div>
      <div class="seat-clues">${order.map(id => `<div class="place-card"><b>${GUESTS[id].name}</b><span>${GUESTS[id].clue}</span></div>`).join("")}</div>
      <p class="sequence-output" id="seatStatus"></p>`,
      [{ label: "Tout le monde à table !", primary: true, keep: true, run: () => {
        if (S.seats.join() === SEAT_SOLUTION.join()) {
          closeModal(); S.f.seated = true; chime(); refresh();
          setTimeout(() => [523, 659, 784, 1046, 1318].forEach((fq, i) => tone(fq, .5, "sine", .025, i * .12)), 400);
          cameo({ x: 44, y: 30, w: 12, run: "in", stay: 2600, speech: "Pile à l'heure !" });
          setTimeout(() => modal("Le goûter peut commencer", "Les tasses tintent toutes seules. Le lapin blanc arrive enfin (en retard, évidemment), s'incline devant toi, et dépose une enveloppe crème sur la table.<br><br>Puis il regarde sa montre, sourit… et disparaît pour de bon.", [{ label: "Prendre l'enveloppe", primary: true, run: goFinal }], "ÉNIGME RÉSOLUE"), 3400);
        } else {
          nope();
          $("seatStatus").textContent = "Quelqu'un fait la tête… relis les cartons.";
        }
      } }, { label: "Fermer" }], "ÉNIGME · L'HEURE DU THÉ");
    draw();
  }

  /* =====================================================================
     NAVIGATION
     ===================================================================== */
  function goScene(n) {
    S.scene = n; S.sel = null; S.screen = "play"; showScreen("playScreen"); refresh();
    $("sceneFrame").animate([{ opacity: 0, transform: "scale(.98)" }, { opacity: 1, transform: "none" }], { duration: 700, easing: "ease-out" });
    if (n === 0 && !S.f.intro0) { S.f.intro0 = true; setTimeout(() => cameo({ x: 9, y: 16, w: 11, run: "left", stay: 1600, speech: "Vite, vite !" }), 700); }
    if (n === 1 && !S.f.intro1) { S.f.intro1 = true; setTimeout(() => cameo({ x: 46, y: 14, w: 9, run: "in", stay: 1300 }), 700); }
    if (n === 2 && !S.f.intro2) { S.f.intro2 = true; setTimeout(() => cameo({ x: 6, y: 40, w: 11, run: "left", stay: 1300, speech: "Le thé !" }), 700); }
    save();
  }

  function goFinal() {
    S.screen = "final"; save();
    showScreen("finalScreen");
    $("ticketsReveal").classList.add("hidden"); $("envelopeStage").classList.remove("hidden");
    $("envelopeButton").classList.toggle("open", false);
    $("envelopeInstruction").textContent = "Pour toi.";
    if (S.f.envelopeOpen) openEnvelope(true);
  }

  function openEnvelope(instant) {
    S.f.envelopeOpen = true; save();
    $("envelopeButton").classList.add("open"); $("envelopeInstruction").textContent = "";
    if (!instant) { tone(520, .2); [784, 988, 1175, 1568].forEach((f, i) => tone(f, .7, "sine", .03, .5 + i * .15)); }
    setTimeout(() => {
      $("envelopeStage").classList.add("hidden");
      $("ticketsReveal").classList.remove("hidden");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, instant ? 0 : 1700);
  }

  /* ---------- Billets ---------- */
  function fakeQR(seed) {
    let x = seed, rnd = () => (x = (x * 9301 + 49297) % 233280) / 233280;
    const n = 21; let r = "";
    const finder = (cx, cy) => `<rect x="${cx}" y="${cy}" width="7" height="7" fill="#26241f"/><rect x="${cx + 1}" y="${cy + 1}" width="5" height="5" fill="#fffdf7"/><rect x="${cx + 2}" y="${cy + 2}" width="3" height="3" fill="#26241f"/>`;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const inF = (i < 8 && j < 8) || (i < 8 && j > n - 9) || (i > n - 9 && j < 8);
      if (!inF && rnd() > .52) r += `<rect x="${j}" y="${i}" width="1" height="1"/>`;
    }
    return `<svg class="qr" viewBox="-1 -1 23 23" shape-rendering="crispEdges"><rect x="-1" y="-1" width="23" height="23" fill="#fffdf7"/><g fill="#26241f">${r}</g>${finder(0, 0)}${finder(n - 7, 0)}${finder(0, n - 7)}</svg>`;
  }
  const barcode = seed => { let x = seed, s = "", pos = 0; while (pos < 120) { x = (x * 7919 + 13) % 997; const w = 1 + x % 3; if (x % 2) s += `<rect x="${pos}" width="${w}" height="22"/>`; pos += w + 1; } return `<svg class="barcode" viewBox="0 0 120 22" preserveAspectRatio="none"><g fill="#26241f">${s}</g></svg>`; };
  const castle = '<svg class="castle" viewBox="0 0 120 80"><path d="M10 80V46h8v-8l4-6 4 6v8h10V30l6-12 6 12v16h6V20l8-18 8 18v26h6V30l6-12 6 12v16h10v-8l4-6 4 6v8h8v34z"/></svg>';

  function renderTickets() {
    $("ticketStack").innerHTML = TICKETS.map((t, i) => `
      <article class="ticket ${t.cls}" style="animation-delay:${.25 + i * .45}s">
        <div class="ticket-main">
          ${castle}
          <div class="ticket-top"><span>${t.kicker}</span><span class="ticket-badge">INVITATION · BILLET À RÉSERVER</span></div>
          <h3>${t.park}<em>${t.sub}</em></h3>
          <p class="ticket-local">${t.local}</p>
          <p class="ticket-line">${t.line}</p>
          <div class="ticket-fields">
            <div><small>TITULAIRES</small><b>${HOLDER}</b></div>
            <div><small>VALIDITÉ</small><b>1 JOUR · 2 PERS.</b></div>
            <div><small>DATE</small><b>À CHOISIR ENSEMBLE</b></div>
          </div>
          ${barcode(i * 31 + 7)}
        </div>
        <div class="ticket-stub">
          <small>ADMIT TWO</small>
          ${fakeQR(i * 977 + 13)}
          <b>${t.serial}</b>
          <small class="stub-note">QR décoratif</small>
        </div>
      </article>`).join("");
  }

  /* =====================================================================
     DÉMARRAGE
     ===================================================================== */
  function renderLetter() {
    $("letterLines").innerHTML = LETTER.map(l => `<p class="letter-line">${l.replace("({{liste}})", '<span class="nw">(<button class="love-link" id="loveLink">en voici quelques-unes</button>)</span>').replace(/\[(.+?)\]/g, '<mark class="todo">[$1]</mark>')}</p>`).join("");
    $("loveLink").onclick = () => modal("Ce que j'aime chez toi", `<ul class="love-list">${LOVE_LIST.map(x => `<li>${x.replace(/\[(.+?)\]/g, '<mark class="todo">[$1]</mark>')}</li>`).join("")}</ul><p class="love-more">${LOVE_MORE}</p>`, [{ label: "Revenir à la lettre", primary: true }], "UNE PETITE LISTE");
    $("letterSignature").innerHTML = SIGNATURE;
    $("letterContinue").classList.remove("hidden"); $("letterRabbit").classList.add("hidden");
    $("letterRabbit").classList.remove("run");
  }

  $("beginButton").onclick = () => {
    S = fresh(); S.screen = "letter"; save(); renderLetter(); showScreen("letterScreen"); tone(550, .1);
  };
  $("resumeButton").onclick = () => {
    const s = load(); if (!s) return; S = s;
    if (S.screen === "final") goFinal();
    else if (S.screen === "play") goScene(S.scene);
    else { renderLetter(); showScreen("letterScreen"); }
    renderInventory();
  };
  $("letterContinue").onclick = () => {
    $("letterContinue").classList.add("hidden");
    const r = $("letterRabbit"); r.classList.remove("hidden", "run");
    tone(1200, .05); tone(1500, .05, "sine", .04, .08);
    $("letterSpeech").textContent = "Oh là là ! Je vais être en retard !";
    clearTimeout(r.tm); r.tm = setTimeout(() => { $("letterSpeech").textContent = "Tu viens, oui ou non ?"; }, 6000);
  };
  // Le lapin n'emmène que celle qui connaît le mot de passe caché dans la lettre (SUIS LE LAPIN).
  let pwTries = 0;
  const normPw = v => v.normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase().replace(/[^A-Z]/g, "");
  $("letterRabbit").onclick = () => {
    if ($("letterRabbit").classList.contains("run")) return;
    tone(1200, .05);
    modal("Le lapin s'arrête", `Il tapote sa montre, l'air pressé :<br><em>« Je n'emmène que ceux qui connaissent le mot de passe. Il était sous tes yeux depuis le début. »</em>
      <input class="puzzle-input" id="pwInput" maxlength="30" placeholder="LE MOT DE PASSE" autocomplete="off" autocapitalize="characters" spellcheck="false">
      <p class="sequence-output" id="pwStatus"></p>`,
      [{ label: "Répondre", primary: true, keep: true, run: checkPw }, { label: "Relire la lettre" }], "LE LAPIN BLANC");
    const inp = $("pwInput");
    inp.addEventListener("keydown", e => { if (e.key === "Enter") checkPw(); });
    setTimeout(() => inp.focus(), 50);
  };
  function checkPw() {
    const inp = $("pwInput"); if (!inp) return;
    if (normPw(inp.value) === "SUISLELAPIN") {
      closeModal(); chime();
      clearTimeout($("letterRabbit").tm);
      $("letterSpeech").textContent = "Enfin ! Suis-moi !";
      setTimeout(() => { $("letterRabbit").classList.add("run"); tone(900, .08, "sine", .03); }, 700);
      setTimeout(() => goScene(0), 1800);
      return;
    }
    pwTries++; nope(); inp.value = "";
    $("pwStatus").textContent = pwTries >= 5 ? "« Regarde la première lettre de chaque ligne… »"
      : pwTries >= 3 ? "« Ma lettre cache un message. Relis-la autrement. »"
      : "« Non, non, non ! Ce n'est pas ça. »";
  }
  $("hintButton").onclick = () => {
    const st = stage(); if (S.hint.stage !== st) S.hint = { stage: st, n: 0 };
    S.hint.n = Math.min(S.hint.n + 1, 3); tone(360, .08); refresh();
    $("hintText").animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400 });
  };
  $("holdingCancel").onclick = () => { S.sel = null; refresh(); };
  $("dialogClose").onclick = () => { closeModal(); save(); };
  $("modalBackdrop").onclick = e => { if (e.target === $("modalBackdrop")) { closeModal(); save(); } };
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
  $("envelopeButton").onclick = () => { if (!S.f.envelopeOpen) openEnvelope(false); };
  $("printButton").onclick = () => window.print();
  $("soundToggle").onclick = () => { sound = !sound; $("soundToggle").innerHTML = sound ? "♫ <span>Son</span>" : "♪ <span>Muet</span>"; };
  $("restartButton").onclick = () => {
    if (confirm("Recommencer l'aventure depuis le début ?")) { try { localStorage.removeItem(SAVE_KEY); } catch (e) {} location.reload(); }
  };

  renderTickets(); renderInventory();
  const saved = load();
  if (saved && saved.screen !== "start") $("resumeButton").classList.remove("hidden");

  // Accès direct pour tester : ajouter #test-scene-1, #test-scene-2, #test-scene-3 ou #test-final à l'adresse.
  const m = location.hash.match(/^#test-(scene-(\d)|final)$/);
  if (m) {
    S = fresh();
    if (m[1] === "final") goFinal();
    else {
      const n = +m[2] - 1;
      Object.assign(S.f, { intro0: true, intro1: n > 0, intro2: n > 1, lens: n > 0, sawTime: n > 0, clockSolved: n > 0, armoireOpen: n > 0, journalTaken: n > 0 });
      if (n > 0) S.inv = ["journal", "sugar"];
      goScene(n);
    }
  }
})();
