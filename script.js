document.addEventListener('DOMContentLoaded', () => {
  renderTreemapCards();
  renderChipsChart();
  initScratchTickets();
  initCoinsTicket();
  renderRouletteChart();
  initSlotMachine();
});

/* ==========================================================================
   1. SECTION 01 : TREEMAP CARTES À JOUER (SVG NATIF)
   ========================================================================== */
function renderTreemapCards() {
  const svg = document.getElementById('treemap-svg');
  if (!svg) return;

  const sectors = [
    {
      id: 'loterie',
      title: 'LOTERIE',
      amount: '4,40 Md€',
      rank: '9',
      suit: '♦',
      color: '#d93829',
      x: 4, y: 4, w: 205, h: 332,
      fontSize: 22,
      desc: "C'est le premier segment du marché. Elle regroupe les tirages (comme l'Euromillions) et les tickets à gratter, vendus en points de vente et en ligne."
    },
    {
      id: 'casino',
      title: 'CASINO TERRESTRE',
      amount: '2,82 Md€',
      rank: 'R',
      suit: '♠',
      color: '#1e1e1e',
      x: 217, y: 4, w: 319, h: 146,
      fontSize: 16,
      desc: "Deuxième pilier du secteur en France avec plus de 200 établissements physiques : machines à sous, roulette, blackjack et jeux de table."
    },
    {
      id: 'paris-sportifs',
      title: 'PARIS SPORTIFS EN LIGNE',
      amount: '1,96 Md€',
      rank: '8',
      suit: '♥',
      color: '#d93829',
      x: 217, y: 158, w: 154, h: 178,
      fontSize: 13,
      desc: "Un segment en forte croissance porté par les grandes compétitions internationales (football, tennis, basket) et les applications mobiles."
    },
    {
      id: 'paris-hippiques',
      title: 'PARIS HIPPIQUES',
      amount: '1,69 Md€',
      rank: '7',
      suit: '♣',
      color: '#1e1e1e',
      x: 379, y: 158, w: 157, h: 86,
      fontSize: 11,
      desc: "Historiquement portés par le PMU en points de vente physiques et en ligne sur les courses de trot et de galop."
    },
    {
      id: 'poker',
      title: 'POKER EN LIGNE',
      amount: '0,52 Md€',
      rank: '5',
      suit: '♠',
      color: '#1e1e1e',
      x: 379, y: 252, w: 76, h: 84,
      fontSize: 9,
      desc: "Tournois multi-tables, cash game et formats rapides expresso sur les plateformes agréées par l'ANJ."
    },
    {
      id: 'clubs',
      title: 'CLUBS DE JEUX',
      amount: '0,12 Md€',
      rank: '2',
      suit: '♦',
      color: '#d93829',
      x: 461, y: 252, w: 75, h: 84,
      fontSize: 9,
      desc: "Établissements parisiens spécialisés dans les jeux de cercle (poker, punto banco, blackjack) sans machines à sous."
    }
  ];

  const ns = 'http://www.w3.org/2000/svg';

  sectors.forEach((s, index) => {
    const g = document.createElementNS(ns, 'g');
    g.setAttribute('class', 'treemap-card');
    g.setAttribute('tabindex', '0');

    // Fond de carte
    const rect = document.createElementNS(ns, 'rect');
    rect.setAttribute('x', s.x);
    rect.setAttribute('y', s.y);
    rect.setAttribute('width', s.w);
    rect.setAttribute('height', s.h);
    rect.setAttribute('rx', '10');
    rect.setAttribute('fill', '#ffffff');
    rect.setAttribute('stroke', index === 0 ? '#f7c325' : '#1e1e1e');
    rect.setAttribute('stroke-width', index === 0 ? '3.5' : '2');
    g.appendChild(rect);

    // Liseré rouge intérieur
    const inner = document.createElementNS(ns, 'rect');
    inner.setAttribute('x', s.x + 5);
    inner.setAttribute('y', s.y + 5);
    inner.setAttribute('width', s.w - 10);
    inner.setAttribute('height', s.h - 10);
    inner.setAttribute('rx', '6');
    inner.setAttribute('fill', 'none');
    inner.setAttribute('stroke', '#d93829');
    inner.setAttribute('stroke-width', '1');
    g.appendChild(inner);

    // Valeur coin haut gauche
    const topRank = document.createElementNS(ns, 'text');
    topRank.setAttribute('x', s.x + 12);
    topRank.setAttribute('y', s.y + 24);
    topRank.setAttribute('font-family', 'Montserrat, sans-serif');
    topRank.setAttribute('font-weight', '800');
    topRank.setAttribute('font-size', s.w < 100 ? '11' : '16');
    topRank.setAttribute('fill', s.color);
    topRank.textContent = `${s.rank} ${s.suit}`;
    g.appendChild(topRank);

    // Titre centré (découpé en lignes si nécessaire)
    const words = s.title.split(' ');
    const lines = words.length > 2
      ? [words.slice(0, 2).join(' '), words.slice(2).join(' ')]
      : [s.title];

    const centerX = s.x + s.w / 2;
    const centerY = s.y + s.h / 2 - (lines.length > 1 ? 8 : 2);

    lines.forEach((line, idx) => {
      const titleEl = document.createElementNS(ns, 'text');
      titleEl.setAttribute('x', centerX);
      titleEl.setAttribute('y', centerY + idx * (s.fontSize + 2));
      titleEl.setAttribute('text-anchor', 'middle');
      titleEl.setAttribute('font-family', 'Montserrat, sans-serif');
      titleEl.setAttribute('font-weight', '800');
      titleEl.setAttribute('font-size', s.fontSize);
      titleEl.setAttribute('fill', '#1e1e1e');
      titleEl.textContent = line;
      g.appendChild(titleEl);
    });

    // Montant
    const amountEl = document.createElementNS(ns, 'text');
    amountEl.setAttribute('x', centerX);
    amountEl.setAttribute('y', centerY + lines.length * (s.fontSize + 2) + 4);
    amountEl.setAttribute('text-anchor', 'middle');
    amountEl.setAttribute('font-family', 'Montserrat, sans-serif');
    amountEl.setAttribute('font-weight', '600');
    amountEl.setAttribute('font-size', Math.max(9, s.fontSize - 3));
    amountEl.setAttribute('fill', '#333333');
    amountEl.textContent = s.amount;
    g.appendChild(amountEl);

    // Interaction clic
    const selectCard = () => {
      document.querySelectorAll('#treemap-svg rect[stroke-width="3.5"]').forEach(el => {
        el.setAttribute('stroke', '#1e1e1e');
        el.setAttribute('stroke-width', '2');
      });
      rect.setAttribute('stroke', '#f7c325');
      rect.setAttribute('stroke-width', '3.5');

      document.getElementById('sector-title').textContent = s.title;
      document.getElementById('sector-amount').textContent = s.amount;
      document.getElementById('sector-desc').textContent = s.desc;
    };

    g.addEventListener('click', selectCard);
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectCard();
      }
    });

    svg.appendChild(g);
  });
}

/* ==========================================================================
   2. SECTION 02 : GRAPHIQUE EN PILES DE JETONS (SVG NATIF)
   ========================================================================== */
function renderChipsChart() {
  const svg = document.getElementById('chips-chart-svg');
  if (!svg) return;
  const ns = 'http://www.w3.org/2000/svg';

  // Titre du graphique
  const title1 = document.createElementNS(ns, 'text');
  title1.setAttribute('x', '230');
  title1.setAttribute('y', '24');
  title1.setAttribute('text-anchor', 'middle');
  title1.setAttribute('font-family', 'Montserrat, sans-serif');
  title1.setAttribute('font-weight', '700');
  title1.setAttribute('font-size', '11');
  title1.setAttribute('fill', '#1e1e1e');
  title1.textContent = 'Part des adultes de 18 à 75 ans selon leur';
  svg.appendChild(title1);

  const title2 = document.createElementNS(ns, 'text');
  title2.setAttribute('x', '230');
  title2.setAttribute('y', '39');
  title2.setAttribute('text-anchor', 'middle');
  title2.setAttribute('font-family', 'Montserrat, sans-serif');
  title2.setAttribute('font-weight', '700');
  title2.setAttribute('font-size', '11');
  title2.setAttribute('fill', '#1e1e1e');
  title2.textContent = 'fréquence de jeu au cours des 12 derniers mois';
  svg.appendChild(title2);

  // Axes
  const yAxis = document.createElementNS(ns, 'line');
  yAxis.setAttribute('x1', '54');
  yAxis.setAttribute('y1', '60');
  yAxis.setAttribute('x2', '54');
  yAxis.setAttribute('y2', '285');
  yAxis.setAttribute('stroke', '#1e1e1e');
  yAxis.setAttribute('stroke-width', '1.5');
  svg.appendChild(yAxis);

  const xAxis = document.createElementNS(ns, 'line');
  xAxis.setAttribute('x1', '54');
  xAxis.setAttribute('y1', '285');
  xAxis.setAttribute('x2', '435');
  xAxis.setAttribute('y2', '285');
  xAxis.setAttribute('stroke', '#1e1e1e');
  xAxis.setAttribute('stroke-width', '1.5');
  svg.appendChild(xAxis);

  // Graduations Y (0% à 100%)
  for (let p = 0; p <= 100; p += 10) {
    const y = 285 - (p * 2.1);
    const label = document.createElementNS(ns, 'text');
    label.setAttribute('x', '46');
    label.setAttribute('y', y + 3);
    label.setAttribute('text-anchor', 'end');
    label.setAttribute('font-family', 'Montserrat, sans-serif');
    label.setAttribute('font-size', '8');
    label.setAttribute('fill', '#4b5563');
    label.textContent = `${p}%`;
    svg.appendChild(label);

    const tick = document.createElementNS(ns, 'line');
    tick.setAttribute('x1', '51');
    tick.setAttribute('y1', y);
    tick.setAttribute('x2', '57');
    tick.setAttribute('y2', y);
    tick.setAttribute('stroke', '#1e1e1e');
    svg.appendChild(tick);
  }

  // Données des piles de jetons
  const stacks = [
    { label: ['Non - joueurs'], pct: 48.4, display: '48,4 %', x: 118, chips: 15, accent: '#d93829' },
    { label: ['Joueurs', 'occasionnels'], pct: 46.7, display: '46,7 %', x: 245, chips: 14, accent: '#f7c325' },
    { label: ['Joueurs', 'réguliers'], pct: 4.9, display: '4,9 %', x: 372, chips: 2, accent: '#439666' }
  ];

  stacks.forEach((st) => {
    const chipHeight = 7;
    for (let i = 0; i < st.chips; i++) {
      const offsetX = (i % 3 === 0 ? -2 : i % 2 === 0 ? 2 : 0);
      const yPos = 285 - (i + 1) * chipHeight;
      const isAccent = (i % 3 === 0) || st.chips <= 2;

      const chip = document.createElementNS(ns, 'rect');
      chip.setAttribute('x', st.x - 32 + offsetX);
      chip.setAttribute('y', yPos);
      chip.setAttribute('width', '64');
      chip.setAttribute('height', chipHeight - 1);
      chip.setAttribute('rx', '3');
      chip.setAttribute('fill', isAccent ? st.accent : '#333333');
      svg.appendChild(chip);
    }

    // Valeur en % au-dessus de la pile
    const topY = 285 - st.chips * chipHeight - 8;
    const valText = document.createElementNS(ns, 'text');
    valText.setAttribute('x', st.x);
    valText.setAttribute('y', topY);
    valText.setAttribute('text-anchor', 'middle');
    valText.setAttribute('font-family', 'Montserrat, sans-serif');
    valText.setAttribute('font-weight', '800');
    valText.setAttribute('font-size', '11');
    valText.setAttribute('fill', st.accent === '#f7c325' ? '#d49b00' : st.accent);
    valText.textContent = st.display;
    svg.appendChild(valText);

    // Légende axe X
    st.label.forEach((line, idx) => {
      const lbl = document.createElementNS(ns, 'text');
      lbl.setAttribute('x', st.x);
      lbl.setAttribute('y', 302 + idx * 12);
      lbl.setAttribute('text-anchor', 'middle');
      lbl.setAttribute('font-family', 'Montserrat, sans-serif');
      lbl.setAttribute('font-weight', '600');
      lbl.setAttribute('font-size', '9.5');
      lbl.setAttribute('fill', '#1e1e1e');
      lbl.textContent = line;
      svg.appendChild(lbl);
    });
  });
}

/* ==========================================================================
   3. SECTION 03 : TICKETS À GRATTER & JETONS INTERACTIFS
   ========================================================================== */
function initScratchTickets() {
  const zones = document.querySelectorAll('.scratch-zone');
  zones.forEach((zone) => {
    zone.addEventListener('click', () => {
      zone.classList.add('revealed');
    });
  });
}

function initCoinsTicket() {
  const grid = document.getElementById('coins-grid');
  const result = document.getElementById('coins-result');
  if (!grid) return;

  const symbols = [
    { icon: '♣', color: '#1e1e1e' },
    { icon: '♠', color: '#1e1e1e' },
    { icon: '♥', color: '#d93829' },
    { icon: '♠', color: '#1e1e1e' },
    { icon: '♣', color: '#1e1e1e' },
    { icon: '♥', color: '#d93829' },
    { icon: '♦', color: '#d93829' },
    { icon: '♠', color: '#1e1e1e' }
  ];

  let scratchedCount = 0;

  symbols.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'coin-btn';
    btn.setAttribute('aria-label', 'Gratter ce jeton');

    btn.innerHTML = `
      <svg viewBox="0 0 44 44" width="44" height="44">
        <circle cx="22" cy="22" r="20" fill="#f7c325" stroke="#d99b00" stroke-width="2"/>
        <circle cx="22" cy="22" r="15" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="3 2"/>
        <text x="22" y="28" text-anchor="middle" font-size="18" font-weight="800" fill="${item.color}">${item.icon}</text>
      </svg>
    `;

    btn.addEventListener('click', () => {
      if (btn.dataset.done) return;
      btn.dataset.done = 'true';
      scratchedCount++;
      btn.querySelector('circle').setAttribute('fill', '#f4f1e6');

      if (scratchedCount === symbols.length) {
        result.innerHTML = '<strong style="color:#d93829;">Symbole commun : ♠ Pique !</strong> En moyenne, un joueur perd environ 30 à 35 % de sa mise totale sur le long terme.';
      } else {
        result.textContent = `${scratchedCount}/${symbols.length} jetons grattés... Continuez pour révéler la statistique !`;
      }
    });

    grid.appendChild(btn);
  });
}

/* ==========================================================================
   4. SECTION LE SAVIEZ-VOUS : ROUE DE ROULETTE / CAMEMBERT (SVG NATIF)
   ========================================================================== */
function renderRouletteChart() {
  const svg = document.getElementById('roulette-svg');
  if (!svg) return;
  const ns = 'http://www.w3.org/2000/svg';

  const cx = 170;
  const cy = 170;
  const outerR = 148;
  const innerR = 112;

  // 1. Couronne extérieure alternée noir & crème (36 cases type roulette)
  const cases = 36;
  for (let i = 0; i < cases; i++) {
    const a1 = (i * 360 / cases - 90) * Math.PI / 180;
    const a2 = ((i + 1) * 360 / cases - 90) * Math.PI / 180;

    const x1Out = cx + outerR * Math.cos(a1);
    const y1Out = cy + outerR * Math.sin(a1);
    const x2Out = cx + outerR * Math.cos(a2);
    const y2Out = cy + outerR * Math.sin(a2);

    const x1In = cx + innerR * Math.cos(a1);
    const y1In = cy + innerR * Math.sin(a1);
    const x2In = cx + innerR * Math.cos(a2);
    const y2In = cy + innerR * Math.sin(a2);

    const d = `M ${x1In} ${y1In} L ${x1Out} ${y1Out} A ${outerR} ${outerR} 0 0 1 ${x2Out} ${y2Out} L ${x2In} ${y2In} A ${innerR} ${innerR} 0 0 0 ${x1In} ${y1In} Z`;

    const seg = document.createElementNS(ns, 'path');
    seg.setAttribute('d', d);
    seg.setAttribute('fill', i % 2 === 0 ? '#1e1e1e' : '#f4f1e6');
    svg.appendChild(seg);
  }

  // 2. Camembert central : 8% (État), 6% (Opérateur), 1% (Marketing), 85% (Gains joueurs)
  const slices = [
    { pct: 8, color: '#439666', label: '8 %', labelColor: '#ffffff' },
    { pct: 6, color: '#7bc043', label: '6 %', labelColor: '#ffffff' },
    { pct: 1, color: '#f7c325', label: '1 %', labelColor: '#1e1e1e' },
    { pct: 85, color: '#439666', label: '85 %', labelColor: '#ffffff' }
  ];

  let currentAngle = -90;
  const pieR = 104;

  slices.forEach((sl) => {
    const angleSpan = (sl.pct / 100) * 360;
    const startRad = (currentAngle * Math.PI) / 180;
    const endRad = ((currentAngle + angleSpan) * Math.PI) / 180;

    const x1 = cx + pieR * Math.cos(startRad);
    const y1 = cy + pieR * Math.sin(startRad);
    const x2 = cx + pieR * Math.cos(endRad);
    const y2 = cy + pieR * Math.sin(endRad);
    const largeArc = angleSpan > 180 ? 1 : 0;

    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', `M ${cx} ${cy} L ${x1} ${y1} A ${pieR} ${pieR} 0 ${largeArc} 1 ${x2} ${y2} Z`);
    path.setAttribute('fill', sl.color);
    path.setAttribute('stroke', '#d93829');
    path.setAttribute('stroke-width', '2');
    svg.appendChild(path);

    // Texte pourcentage
    const midAngle = ((currentAngle + angleSpan / 2) * Math.PI) / 180;
    const textR = sl.pct > 50 ? 45 : 76;
    const tx = cx + textR * Math.cos(midAngle);
    const ty = cy + textR * Math.sin(midAngle);

    const text = document.createElementNS(ns, 'text');
    text.setAttribute('x', tx);
    text.setAttribute('y', ty + 4);
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('font-family', 'Montserrat, sans-serif');
    text.setAttribute('font-weight', '800');
    text.setAttribute('font-size', sl.pct === 1 ? '9' : '12');
    text.setAttribute('fill', sl.labelColor);
    text.textContent = sl.label;
    svg.appendChild(text);

    currentAngle += angleSpan;
  });
}

/* ==========================================================================
   5. SECTION 04 : MACHINE À SOUS CHRONOLOGIQUE INTERACTIVE
   ========================================================================== */
function initSlotMachine() {
  const machine = document.getElementById('slot-machine-svg');
  const lever = document.getElementById('slot-lever');
  const counter = document.getElementById('slot-counter');
  if (!machine || !lever) return;

  const events = [
    {
      date: '1988,',
      col2: ['les machines', 'à sous'],
      col3: ['sont de', 'retour en', 'France.']
    },
    {
      date: '1933,',
      col2: ['création de la', 'Loterie'],
      col3: ['Nationale', 'pour aider les', 'invalides.']
    },
    {
      date: '2010,',
      col2: ['ouverture à la', 'concurrence'],
      col3: ['des jeux', 'd\'argent en', 'ligne (ARJEL).']
    },
    {
      date: '2020,',
      col2: ['création de', 'l\'ANJ'],
      col3: ['pour réguler et', 'prévenir', 'l\'addiction.']
    },
    {
      date: '39 74 74',
      col2: ['Joueurs Info', 'Service'],
      col3: ['écoute et aide', '7j/7 de 8h', 'à 2h.']
    }
  ];

  let index = 0;

  const spin = () => {
    lever.classList.add('pulled');
    setTimeout(() => lever.classList.remove('pulled'), 320);

    index = (index + 1) % events.length;
    const item = events[index];

    document.querySelector('#reel-1 text').textContent = item.date;

    const r2 = document.getElementById('reel-2');
    r2.innerHTML = item.col2.map((line, i) =>
      `<text x="320" y="${135 + i * 25}" text-anchor="middle" font-family="Montserrat, sans-serif" font-weight="700" font-size="18" fill="#1e1e1e">${line}</text>`
    ).join('');

    const r3 = document.getElementById('reel-3');
    r3.innerHTML = item.col3.map((line, i) =>
      `<text x="476" y="${128 + i * 23}" text-anchor="middle" font-family="Montserrat, sans-serif" font-weight="700" font-size="18" fill="#1e1e1e">${line}</text>`
    ).join('');

    if (counter) {
      counter.textContent = `${index + 1}/${events.length}`;
    }
  };

  machine.addEventListener('click', spin);
  machine.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      spin();
    }
  });
}
