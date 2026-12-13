document.addEventListener('DOMContentLoaded', () => {
  renderTreemapCards();
  renderChipsChart();
  initScratchTickets();
  initCoinsTicket();
  renderRouletteChart();
  renderSlotMachine();
});

/* ==========================================================================
   1. SECTION 01 : TREEMAP CARTES À JOUER (SVG NATIF)
   ========================================================================== */
function renderTreemapCards() {
  const svg = document.getElementById('treemap-svg');
  if (!svg) return;
  svg.innerHTML = '';

  const sectors = [
    {
      id: 'loterie',
      title: 'LOTERIE / FDJU',
      amount: '6,95 Md€',
      rank: '9',
      suit: '♦',
      color: '#d93829',
      x: 4, y: 4, w: 205, h: 332,
      fontSize: 19,
      desc: "C'est le premier segment du marché. Elle regroupe les tirages (comme l'Euromillions) et les tickets à gratter, vendus en points de vente et en ligne (6 950 M€ sur l'activité sous droits exclusifs en 2025)."
    },
    {
      id: 'casino',
      title: 'CASINO TERRESTRE',
      amount: '2,82 Md€',
      rank: '7',
      suit: '♣',
      color: '#1e1e1e',
      x: 217, y: 4, w: 319, h: 146,
      fontSize: 16,
      desc: "Ce sont les établissements de jeu physiques, où l'on vient jouer sur des machines à sous ou à des tables, et qui accueillent des millions de visiteurs chaque année (2 816 M€ en 2025)."
    },
    {
      id: 'paris-sportifs',
      title: 'PARIS SPORTIF EN LIGNE',
      amount: '1,77 Md€',
      rank: '5',
      suit: '♥',
      color: '#d93829',
      x: 217, y: 158, w: 154, h: 178,
      fontSize: 12,
      desc: "Les joueurs parient sur des matchs et des compétitions depuis un site ou une application, et c'est le segment en ligne qui progresse le plus vite (1 766 M€ en 2025)."
    },
    {
      id: 'pmu',
      title: 'PMU',
      amount: '1,65 Md€',
      rank: '4',
      suit: '♣',
      color: '#1e1e1e',
      x: 379, y: 158, w: 157, h: 86,
      fontSize: 11,
      desc: "C'est le pari sur les courses de chevaux, joué surtout en point de vente, qui perd des joueurs d'année en année (1 651 M€ en 2025)."
    },
    {
      id: 'cercle',
      title: 'JEU DE CERCLE EN LIGNE',
      amount: '0,53 Md€',
      rank: '3',
      suit: '♦',
      color: '#d93829',
      x: 379, y: 252, w: 76, h: 84,
      fontSize: 7.5,
      desc: "Ce segment correspond surtout au poker, joué sur internet contre d'autres joueurs, avec des tournois et des parties d'argent (525 M€ en 2025)."
    },
    {
      id: 'clubs',
      title: 'CLUBS DE JEUX',
      amount: '0,10 Md€',
      rank: '2',
      suit: '♦',
      color: '#d93829',
      x: 461, y: 252, w: 75, h: 84,
      fontSize: 7.5,
      desc: "Ce sont les cercles de jeux parisiens, un tout petit segment réservé à des jeux de table (97 M€ pour les clubs de jeux en 2025)."
    }
  ];

  const ns = 'http://www.w3.org/2000/svg';

  function createCornerIndex(parent, x, y, rank, suit, color, isSmall, rotateDeg) {
    const gCorner = document.createElementNS(ns, 'g');
    gCorner.setAttribute('transform', `translate(${x}, ${y}) rotate(${rotateDeg})`);

    const rankFontSize = isSmall ? 9.5 : 15;
    const suitFontSize = isSmall ? 9.5 : 14;
    const gapY = isSmall ? 9.5 : 14;

    const rankEl = document.createElementNS(ns, 'text');
    rankEl.setAttribute('x', '0');
    rankEl.setAttribute('y', '0');
    rankEl.setAttribute('text-anchor', 'middle');
    rankEl.setAttribute('dominant-baseline', 'middle');
    rankEl.setAttribute('font-family', 'Poppins, sans-serif');
    rankEl.setAttribute('font-weight', '800');
    rankEl.setAttribute('font-size', rankFontSize);
    rankEl.setAttribute('fill', color);
    rankEl.textContent = rank;
    gCorner.appendChild(rankEl);

    const suitEl = document.createElementNS(ns, 'text');
    suitEl.setAttribute('x', '0');
    suitEl.setAttribute('y', gapY);
    suitEl.setAttribute('text-anchor', 'middle');
    suitEl.setAttribute('dominant-baseline', 'middle');
    suitEl.setAttribute('font-family', 'Poppins, sans-serif');
    suitEl.setAttribute('font-weight', '800');
    suitEl.setAttribute('font-size', suitFontSize);
    suitEl.setAttribute('fill', color);
    suitEl.textContent = suit;
    gCorner.appendChild(suitEl);

    parent.appendChild(gCorner);
  }

  sectors.forEach((s, index) => {
    const g = document.createElementNS(ns, 'g');
    g.setAttribute('class', 'treemap-card');
    g.setAttribute('tabindex', '0');
    g.setAttribute('role', 'button');
    g.setAttribute('aria-label', `${s.title} : ${s.amount}`);

    const rect = document.createElementNS(ns, 'rect');
    rect.setAttribute('x', s.x);
    rect.setAttribute('y', s.y);
    rect.setAttribute('width', s.w);
    rect.setAttribute('height', s.h);
    rect.setAttribute('rx', '10');
    rect.setAttribute('fill', '#ffffff');
    rect.setAttribute('stroke', index === 0 ? '#f7c325' : '#1e1e1e');
    rect.setAttribute('stroke-width', index === 0 ? '3.5' : '2');
    rect.setAttribute('data-card-bg', 'true');
    g.appendChild(rect);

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

    const isSmall = s.w < 160;
    const padX = isSmall ? 15 : 22;
    const padY = isSmall ? 18 : 26;

    createCornerIndex(g, s.x + padX, s.y + padY, s.rank, s.suit, s.color, isSmall, 0);
    createCornerIndex(g, s.x + s.w - padX, s.y + s.h - padY, s.rank, s.suit, s.color, isSmall, 180);

    let lines = [s.title];
    if (s.id === 'loterie') {
      lines = ['LOTERIE /', 'FDJU'];
    } else if (s.id === 'paris-sportifs') {
      lines = ['PARIS', 'SPORTIF EN', 'LIGNE'];
    } else if (s.id === 'cercle') {
      lines = ['JEU DE', 'CERCLE EN', 'LIGNE'];
    } else if (s.id === 'clubs') {
      lines = ['CLUBS DE', 'JEUX'];
    }

    const lineHeight = s.fontSize + 3;
    const totalHeight = lines.length * lineHeight;
    const centerX = s.x + s.w / 2;
    const startY = s.y + s.h / 2 - totalHeight / 2 + s.fontSize * 0.4;

    lines.forEach((line, idx) => {
      const titleEl = document.createElementNS(ns, 'text');
      titleEl.setAttribute('x', centerX);
      titleEl.setAttribute('y', startY + idx * lineHeight);
      titleEl.setAttribute('text-anchor', 'middle');
      titleEl.setAttribute('font-family', 'Poppins, sans-serif');
      titleEl.setAttribute('font-weight', '800');
      titleEl.setAttribute('font-size', s.fontSize);
      titleEl.setAttribute('fill', '#1e1e1e');
      titleEl.textContent = line;
      g.appendChild(titleEl);
    });

    const amountEl = document.createElementNS(ns, 'text');
    amountEl.setAttribute('x', centerX);
    amountEl.setAttribute('y', startY + lines.length * lineHeight + 2);
    amountEl.setAttribute('text-anchor', 'middle');
    amountEl.setAttribute('font-family', 'Poppins, sans-serif');
    amountEl.setAttribute('font-weight', '500');
    amountEl.setAttribute('font-size', Math.max(7, s.fontSize - 2));
    amountEl.setAttribute('fill', '#333333');
    amountEl.textContent = s.amount;
    g.appendChild(amountEl);

    const selectCard = () => {
      svg.querySelectorAll('rect[data-card-bg="true"]').forEach((el) => {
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
  svg.innerHTML = '';
  const ns = 'http://www.w3.org/2000/svg';

  const detailBox = document.getElementById('profil-detail-box');
  const badgeEl = document.getElementById('profil-badge');
  const titleEl = document.getElementById('profil-title');
  const descEl = document.getElementById('profil-desc');

  const title1 = document.createElementNS(ns, 'text');
  title1.setAttribute('x', '230');
  title1.setAttribute('y', '24');
  title1.setAttribute('text-anchor', 'middle');
  title1.setAttribute('font-family', 'Poppins, sans-serif');
  title1.setAttribute('font-weight', '700');
  title1.setAttribute('font-size', '11');
  title1.setAttribute('fill', '#1e1e1e');
  title1.textContent = 'Part des adultes de 18 à 75 ans selon leur';
  svg.appendChild(title1);

  const title2 = document.createElementNS(ns, 'text');
  title2.setAttribute('x', '230');
  title2.setAttribute('y', '39');
  title2.setAttribute('text-anchor', 'middle');
  title2.setAttribute('font-family', 'Poppins, sans-serif');
  title2.setAttribute('font-weight', '700');
  title2.setAttribute('font-size', '11');
  title2.setAttribute('fill', '#1e1e1e');
  title2.textContent = 'fréquence de jeu au cours des 12 derniers mois';
  svg.appendChild(title2);

  const yAxis = document.createElementNS(ns, 'line');
  yAxis.setAttribute('x1', '54');
  yAxis.setAttribute('y1', '58');
  yAxis.setAttribute('x2', '54');
  yAxis.setAttribute('y2', '290');
  yAxis.setAttribute('stroke', '#1e1e1e');
  yAxis.setAttribute('stroke-width', '1.5');
  svg.appendChild(yAxis);

  const yArrow = document.createElementNS(ns, 'polyline');
  yArrow.setAttribute('points', '49,65 54,57 59,65');
  yArrow.setAttribute('fill', 'none');
  yArrow.setAttribute('stroke', '#1e1e1e');
  yArrow.setAttribute('stroke-width', '1.5');
  svg.appendChild(yArrow);

  const xAxis = document.createElementNS(ns, 'line');
  xAxis.setAttribute('x1', '54');
  xAxis.setAttribute('y1', '290');
  xAxis.setAttribute('x2', '438');
  xAxis.setAttribute('y2', '290');
  xAxis.setAttribute('stroke', '#1e1e1e');
  xAxis.setAttribute('stroke-width', '1.5');
  svg.appendChild(xAxis);

  const xArrow = document.createElementNS(ns, 'polyline');
  xArrow.setAttribute('points', '431,285 439,290 431,295');
  xArrow.setAttribute('fill', 'none');
  xArrow.setAttribute('stroke', '#1e1e1e');
  xArrow.setAttribute('stroke-width', '1.5');
  svg.appendChild(xArrow);

  for (let p = 0; p <= 100; p += 10) {
    const y = 290 - (p * 2.1);
    const label = document.createElementNS(ns, 'text');
    label.setAttribute('x', '45');
    label.setAttribute('y', y + 3);
    label.setAttribute('text-anchor', 'end');
    label.setAttribute('font-family', 'Poppins, sans-serif');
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

  const stacks = [
    {
      id: 'non-joueurs',
      label: ['Non - joueurs'],
      fullTitle: 'Non - joueurs',
      pct: 48.4,
      display: '48,4 %',
      x: 118,
      chips: 15,
      accent: '#d93829',
      desc: "La part des 18-75 ans qui n'ont pratiqué aucun jeu d'argent au cours des douze derniers mois. Près d'un adulte sur deux reste donc à l'écart."
    },
    {
      id: 'occasionnels',
      label: ['Joueurs', 'occasionnels'],
      fullTitle: 'Joueurs occasionnels',
      pct: 46.7,
      display: '46,7 %',
      x: 245,
      chips: 14,
      accent: '#f7c325',
      desc: "Ceux qui ont joué au moins une fois dans l'année, sans régularité particulière. C'est de loin le profil le plus répandu parmi les joueurs."
    },
    {
      id: 'reguliers',
      label: ['Joueurs', 'réguliers'],
      fullTitle: 'Joueurs réguliers',
      pct: 4.9,
      display: '4,9 %',
      x: 372,
      chips: 2,
      accent: '#439666',
      desc: "Ceux qui jouent au moins une fois par semaine. Minoritaires, ils concentrent pourtant une grande partie des mises et sont la cible principale des politiques de prévention."
    }
  ];

  const allGroups = [];

  stacks.forEach((st, idx) => {
    const g = document.createElementNS(ns, 'g');
    g.setAttribute('class', idx === 0 ? 'chip-stack-group active' : 'chip-stack-group');
    g.setAttribute('tabindex', '0');
    g.setAttribute('role', 'button');
    g.setAttribute('aria-label', `${st.fullTitle} : ${st.display}`);

    const hitArea = document.createElementNS(ns, 'rect');
    hitArea.setAttribute('x', st.x - 42);
    hitArea.setAttribute('y', 290 - st.chips * 7 - 26);
    hitArea.setAttribute('width', '84');
    hitArea.setAttribute('height', st.chips * 7 + 26);
    hitArea.setAttribute('fill', 'transparent');
    g.appendChild(hitArea);

    const chipHeight = 7;
    for (let i = 0; i < st.chips; i++) {
      const offsetX = (i % 3 === 0 ? -2 : i % 2 === 0 ? 2 : 0);
      const yPos = 290 - (i + 1) * chipHeight;
      const isAccent = (i % 3 === 0) || st.chips <= 2;

      const chip = document.createElementNS(ns, 'rect');
      chip.setAttribute('x', st.x - 32 + offsetX);
      chip.setAttribute('y', yPos);
      chip.setAttribute('width', '64');
      chip.setAttribute('height', chipHeight - 1);
      chip.setAttribute('rx', '3');
      chip.setAttribute('fill', isAccent ? st.accent : '#333333');
      g.appendChild(chip);
    }

    const topY = 290 - st.chips * chipHeight - 8;
    const valText = document.createElementNS(ns, 'text');
    valText.setAttribute('x', st.x);
    valText.setAttribute('y', topY);
    valText.setAttribute('text-anchor', 'middle');
    valText.setAttribute('font-family', 'Poppins, sans-serif');
    valText.setAttribute('font-weight', '800');
    valText.setAttribute('font-size', '11');
    valText.setAttribute('fill', st.accent === '#f7c325' ? '#d49b00' : st.accent);
    valText.textContent = st.display;
    g.appendChild(valText);

    st.label.forEach((line, lIdx) => {
      const lbl = document.createElementNS(ns, 'text');
      lbl.setAttribute('x', st.x);
      lbl.setAttribute('y', 308 + lIdx * 12);
      lbl.setAttribute('text-anchor', 'middle');
      lbl.setAttribute('font-family', 'Poppins, sans-serif');
      lbl.setAttribute('font-weight', '600');
      lbl.setAttribute('font-size', '9.5');
      lbl.setAttribute('fill', '#1e1e1e');
      lbl.textContent = line;
      g.appendChild(lbl);
    });

    const activateStack = () => {
      allGroups.forEach((item) => {
        item.classList.remove('active');
        item.style.opacity = '0.65';
      });
      g.classList.add('active');
      g.style.opacity = '1';

      if (badgeEl && titleEl && descEl && detailBox) {
        const badgeColor = st.accent === '#f7c325' ? '#eab308' : st.accent;
        badgeEl.textContent = st.display;
        badgeEl.style.backgroundColor = badgeColor;
        badgeEl.style.color = st.accent === '#f7c325' ? '#1e1e1e' : '#ffffff';
        titleEl.textContent = st.fullTitle;
        descEl.textContent = st.desc;
        detailBox.style.borderColor = badgeColor;
      }
    };

    g.addEventListener('mouseenter', activateStack);
    g.addEventListener('click', activateStack);
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activateStack();
      }
    });

    g.addEventListener('mouseleave', () => {
      allGroups.forEach((item) => {
        item.style.opacity = '1';
      });
    });

    allGroups.push(g);
    svg.appendChild(g);
  });
}

/* ==========================================================================
   3. SECTION 03 : TICKETS À GRATTER & JETONS INTERACTIFS
   ========================================================================== */
function initScratchTickets() {
  const zones = document.querySelectorAll('.scratch-zone');
  const blankEl = document.getElementById('ticket-1-blank');

  zones.forEach((zone) => {
    const canvas = zone.querySelector('.scratch-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const cardNum = zone.dataset.card;
    const value = zone.dataset.value || '';
    const label = zone.dataset.label || '';

    let w = canvas.width;
    let h = canvas.height;
    let isFinished = false;
    let hasScratched = false;

    function drawCover() {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, Math.round(rect.width || canvas.width || 280));
      h = Math.max(1, Math.round(rect.height || canvas.height || 120));
      canvas.width = w;
      canvas.height = h;

      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, w, h);

      ctx.fillStyle = '#f7c325';
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = '#e0a800';
      const stripeW = 12;
      for (let x = -h; x < w + h; x += stripeW * 2) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + stripeW, 0);
        ctx.lineTo(x + stripeW - h, h);
        ctx.lineTo(x - h, h);
        ctx.closePath();
        ctx.fill();
      }

      const fontSize = Math.max(13, Math.min(16, Math.round(h * 0.14)));
      ctx.font = `800 ${fontSize}px Poppins, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#b38200';
      ctx.strokeText('GRATTEZ ICI', w / 2, h / 2);
      ctx.fillStyle = '#ffffff';
      ctx.fillText('GRATTEZ ICI', w / 2, h / 2);
    }

    drawCover();

    function updateCardState() {
      if (cardNum === '1' && blankEl) {
        blankEl.textContent = `${value} (${label})`;
        blankEl.classList.add('filled');
      }
    }

    function checkScratchedPercent() {
      const pixels = ctx.getImageData(0, 0, w, h).data;
      let transparentCount = 0;
      const totalPixels = pixels.length / 4;

      for (let i = 3; i < pixels.length; i += 16) {
        if (pixels[i] < 128) {
          transparentCount += 4;
        }
      }

      const ratio = transparentCount / totalPixels;
      if (ratio >= 0.58 && !isFinished) {
        isFinished = true;
        zone.classList.add('completed');
        updateCardState();
      }
    }

    function scratchAt(clientX, clientY) {
      if (isFinished) return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      hasScratched = true;
      const x = ((clientX - rect.left) / rect.width) * w;
      const y = ((clientY - rect.top) / rect.height) * h;

      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, 13, 0, Math.PI * 2);
      ctx.fill();

      checkScratchedPercent();
    }

    canvas.addEventListener('mousemove', (e) => {
      scratchAt(e.clientX, e.clientY);
    });

    canvas.addEventListener('touchstart', (e) => {
      if (e.touches.length > 0) {
        e.preventDefault();
        scratchAt(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: false });

    canvas.addEventListener('touchmove', (e) => {
      if (e.touches.length > 0) {
        e.preventDefault();
        scratchAt(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: false });

    window.addEventListener('resize', () => {
      if (!isFinished && !hasScratched) {
        drawCover();
      }
    });
  });
}

function initCoinsTicket() {
  const grid = document.getElementById('coins-grid');
  const infoTitle = document.getElementById('coin-info-title');
  const infoText = document.getElementById('coin-info-text');
  if (!grid) return;
  grid.innerHTML = '';

  const coinsData = [
    {
      icon: '♥',
      color: '#d93829',
      value: '6 M+',
      title: 'Le grattage passe en ligne.',
      desc: "Plus de 6 millions de joueurs jouent à la loterie en ligne fin 2025. Son chiffre d'affaires a progressé de 8,1 % en un an."
    },
    {
      icon: '♠',
      color: '#1e1e1e',
      value: '+3,4%',
      title: 'Un marché qui grossit',
      desc: "En 2025, le produit brut des jeux (PBJ) des tickets à gratter a augmenté de 3,4 %, comme celui des jeux de tirage. Le PBJ, c'est l'argent misé moins les gains versés aux joueurs."
    },
    {
      icon: '♠',
      color: '#1e1e1e',
      value: '1 Md€',
      title: 'Les buralistes',
      desc: "FDJ United a versé plus d'un milliard d'euros à ses quelque 29 000 détaillants en France en 2025. Les tickets se vendent surtout chez eux."
    },
    {
      icon: '♦',
      color: '#d93829',
      value: '29 000',
      title: 'Réseau de détaillants',
      desc: "Environ 29 000 détaillants (notamment les buralistes) distribuent les tickets à gratter sur le territoire en France."
    },
    {
      icon: '♣',
      color: '#1e1e1e',
      value: '+8,1%',
      title: 'Loterie en ligne',
      desc: "Le chiffre d'affaires de la loterie en ligne a progressé de 8,1 % en un an fin 2025, porté par plus de 6 millions de joueurs."
    }
  ];

  coinsData.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'coin-btn';
    btn.setAttribute('aria-label', `Gratter le jeton ${item.value}`);

    btn.innerHTML = `
      <svg viewBox="0 0 46 46" width="46" height="46">
        <circle cx="23" cy="23" r="21" fill="#f7c325" stroke="#d99b00" stroke-width="2"/>
        <circle cx="23" cy="23" r="16" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="3 2"/>
        <text x="23" y="29" text-anchor="middle" font-size="18" font-weight="800" fill="${item.color}">${item.icon}</text>
      </svg>
    `;

    const revealCoin = (isReread) => {
      if (!btn.classList.contains('scratched')) {
        btn.classList.add('scratched');
        btn.innerHTML = `
          <svg viewBox="0 0 46 46" width="46" height="46">
            <circle cx="23" cy="23" r="21" fill="#ffffff" stroke="#d93829" stroke-width="2"/>
            <text x="23" y="26" text-anchor="middle" font-family="Righteous, sans-serif" font-size="9.5" fill="${item.color}">${item.value}</text>
          </svg>
        `;
      }

      if (infoTitle && infoText) {
        infoTitle.textContent = isReread
          ? `Relecture — ${item.title} (${item.value})`
          : `${item.title} (${item.value})`;
        infoText.textContent = item.desc;
      }
    };

    btn.addEventListener('mouseenter', () => {
      if (!btn.classList.contains('scratched')) {
        revealCoin(false);
      }
    });

    btn.addEventListener('click', () => revealCoin(true));

    grid.appendChild(btn);
  });
}

/* ==========================================================================
   4. SECTION LE SAVIEZ-VOUS : ROUE DE ROULETTE / CAMEMBERT (SVG NATIF)
   ========================================================================== */
function renderRouletteChart() {
  const svg = document.getElementById('roulette-svg');
  if (!svg) return;
  svg.innerHTML = '';

  const ns = 'http://www.w3.org/2000/svg';
  const cx = 180;
  const cy = 180;
  const outerR = 166;
  const innerRimR = 132;
  const pieR = 128;

  const sideItems = document.querySelectorAll('.saviez-item');

  function highlightSideText(sliceId) {
    sideItems.forEach((el) => {
      if (el.dataset.slice === sliceId) {
        el.classList.add('highlighted');
        el.classList.remove('dimmed');
      } else {
        el.classList.remove('highlighted');
        el.classList.add('dimmed');
      }
    });
  }

  function resetSideText() {
    sideItems.forEach((el) => {
      el.classList.remove('highlighted', 'dimmed');
    });
  }

  const rimGroup = document.createElementNS(ns, 'g');
  const pockets = 36;
  const stepDeg = 360 / pockets;

  function polarToCartesian(r, angleDeg) {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad)
    };
  }

  function createSectorPath(rInner, rOuter, startAngle, endAngle) {
    const p1 = polarToCartesian(rOuter, startAngle);
    const p2 = polarToCartesian(rOuter, endAngle);
    const p3 = polarToCartesian(rInner, endAngle);
    const p4 = polarToCartesian(rInner, startAngle);
    const largeArc = endAngle - startAngle > 180 ? 1 : 0;

    if (rInner === 0) {
      return [
        `M ${cx} ${cy}`,
        `L ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
        `A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
        'Z'
      ].join(' ');
    }

    return [
      `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
      `A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
      `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
      `A ${rInner} ${rInner} 0 ${largeArc} 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
      'Z'
    ].join(' ');
  }

  for (let i = 0; i < pockets; i++) {
    const a0 = i * stepDeg;
    const a1 = (i + 1) * stepDeg;
    const pocketPath = document.createElementNS(ns, 'path');
    pocketPath.setAttribute('d', createSectorPath(innerRimR, outerR, a0, a1));
    pocketPath.setAttribute('fill', i % 2 === 0 ? '#1e1e1e' : '#f4f1e6');
    pocketPath.setAttribute('stroke', '#1e1e1e');
    pocketPath.setAttribute('stroke-width', '1');
    rimGroup.appendChild(pocketPath);
  }

  const outerCircle = document.createElementNS(ns, 'circle');
  outerCircle.setAttribute('cx', cx);
  outerCircle.setAttribute('cy', cy);
  outerCircle.setAttribute('r', outerR);
  outerCircle.setAttribute('fill', 'none');
  outerCircle.setAttribute('stroke', '#1e1e1e');
  outerCircle.setAttribute('stroke-width', '3');
  rimGroup.appendChild(outerCircle);

  const innerCircle = document.createElementNS(ns, 'circle');
  innerCircle.setAttribute('cx', cx);
  innerCircle.setAttribute('cy', cy);
  innerCircle.setAttribute('r', innerRimR);
  innerCircle.setAttribute('fill', 'none');
  innerCircle.setAttribute('stroke', '#1e1e1e');
  innerCircle.setAttribute('stroke-width', '2.5');
  rimGroup.appendChild(innerCircle);

  svg.appendChild(rimGroup);

  const slices = [
    { id: 'gains', label: '85 %', pct: 85, color: '#3f8f63', textColor: '#ffffff' },
    { id: 'taxes', label: '8 %', pct: 8, color: '#e85b4c', textColor: '#ffffff' },
    { id: 'marge', label: '6 %', pct: 6, color: '#95d152', textColor: '#ffffff' },
    { id: 'marketing', label: '1 %', pct: 1, color: '#f5b800', textColor: '#ffffff' }
  ];

  let currentAngle = 24;

  slices.forEach((sl) => {
    const angleSpan = (sl.pct / 100) * 360;
    const startA = currentAngle;
    const endA = currentAngle + angleSpan;
    const midA = startA + angleSpan / 2;

    const gSlice = document.createElementNS(ns, 'g');
    gSlice.setAttribute('class', 'roulette-slice');
    gSlice.setAttribute('tabindex', '0');
    gSlice.setAttribute('role', 'button');
    gSlice.setAttribute('aria-label', `Part ${sl.label}`);

    const pathEl = document.createElementNS(ns, 'path');
    pathEl.setAttribute('d', createSectorPath(0, pieR, startA, endA));
    pathEl.setAttribute('fill', sl.color);
    pathEl.setAttribute('stroke', '#f4f1e6');
    pathEl.setAttribute('stroke-width', '1.4');
    gSlice.appendChild(pathEl);

    if (sl.id !== 'marketing') {
      const labelRadius = sl.pct >= 50 ? pieR * 0.50 : pieR * 0.68;
      const pos = polarToCartesian(labelRadius, midA);

      const textEl = document.createElementNS(ns, 'text');
      textEl.setAttribute('x', pos.x.toFixed(1));
      textEl.setAttribute('y', pos.y.toFixed(1));
      textEl.setAttribute('text-anchor', 'middle');
      textEl.setAttribute('dominant-baseline', 'middle');
      textEl.setAttribute('font-family', 'Poppins, sans-serif');
      textEl.setAttribute('font-weight', '800');
      textEl.setAttribute('font-size', '13');
      textEl.setAttribute('fill', sl.textColor);
      textEl.textContent = sl.label;
      gSlice.appendChild(textEl);
    }

    const focusSlice = () => highlightSideText(sl.id);
    gSlice.addEventListener('mouseenter', focusSlice);
    gSlice.addEventListener('click', focusSlice);
    gSlice.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        focusSlice();
      }
    });

    svg.appendChild(gSlice);
    currentAngle = endA;
  });

  svg.addEventListener('mouseleave', resetSideText);
}

/* ==========================================================================
   5. SECTION 04 : MACHINE À SOUS CHRONOLOGIQUE INTERACTIVE
   ========================================================================== */
function renderSlotMachine() {
  const svg = document.getElementById('slot-machine-svg');
  if (!svg) return;
  svg.innerHTML = '';

  const ns = 'http://www.w3.org/2000/svg';
  const counterEl = document.getElementById('slot-counter');

  const phrases = [
    {
      reel1: ['~3000', 'av. J.-C.,'],
      reel2: ['premiers jeux', 'de hasard en', 'Mésopotamie'],
      reel3: ['avec', 'des dés.'],
      yearColor: '#439666'
    },
    {
      reel1: ['XIe', 'siècle,'],
      reel2: ['les cartes', 'à jouer', 'arrivent'],
      reel3: ['en Europe', 'et en', 'Égypte.'],
      yearColor: '#439666'
    },
    {
      reel1: ['1461,'],
      reel2: ['jeux de cartes', 'et de dés', 'interdits'],
      reel3: ['en Angleterre,', 'sauf 12 jours', 'à Noël.'],
      yearColor: '#d93829'
    },
    {
      reel1: ['1765,'],
      reel2: ['le premier', 'casino ouvre', 'ses portes'],
      reel3: ['à Spa,', 'en', 'Belgique.'],
      yearColor: '#439666'
    },
    {
      reel1: ['1834,'],
      reel2: ['première', 'référence', 'connue'],
      reel3: ['au jeu', 'de cartes', '« poker ».'],
      yearColor: '#439666'
    },
    {
      reel1: ['1965,'],
      reel2: ['le premier', 'site de poker', 'en ligne'],
      reel3: ['ouvre', 'ses', 'portes.'],
      yearColor: '#439666'
    },
    {
      reel1: ['Avant', '1987,'],
      reel2: ['il fallait', '21 ans pour', 'jouer.'],
      reel3: ['Désormais,', '18 ans.'],
      yearColor: '#d93829'
    },
    {
      reel1: ['1988,'],
      reel2: ['les machines', 'à sous'],
      reel3: ['sont de', 'retour en', 'France.'],
      yearColor: '#439666'
    },
    {
      reel1: ['2010,'],
      reel2: ['le jeu en', 'ligne', "s'ouvre"],
      reel3: ['et le', 'marché', 'explose.'],
      yearColor: '#439666'
    },
    {
      reel1: ['Depuis', '2020,'],
      reel2: ['un gendarme', 'des jeux', 'veille :'],
      reel3: ["l'ANJ protège", 'les', 'joueurs.'],
      yearColor: '#d93829'
    }
  ];

  let currentIndex = 0;
  let isSpinning = false;
  const centerX = 365;

  const leftBumper = document.createElementNS(ns, 'rect');
  leftBumper.setAttribute('x', '117');
  leftBumper.setAttribute('y', '172');
  leftBumper.setAttribute('width', '48');
  leftBumper.setAttribute('height', '72');
  leftBumper.setAttribute('rx', '8');
  leftBumper.setAttribute('fill', '#d93829');
  svg.appendChild(leftBumper);

  const rightBumper = document.createElementNS(ns, 'rect');
  rightBumper.setAttribute('x', '565');
  rightBumper.setAttribute('y', '172');
  rightBumper.setAttribute('width', '48');
  rightBumper.setAttribute('height', '72');
  rightBumper.setAttribute('rx', '8');
  rightBumper.setAttribute('fill', '#d93829');
  svg.appendChild(rightBumper);

  const bodyRect = document.createElementNS(ns, 'rect');
  bodyRect.setAttribute('x', '151');
  bodyRect.setAttribute('y', '24');
  bodyRect.setAttribute('width', '428');
  bodyRect.setAttribute('height', '272');
  bodyRect.setAttribute('rx', '28');
  bodyRect.setAttribute('fill', '#f7c325');
  svg.appendChild(bodyRect);

  const machineTitle = document.createElementNS(ns, 'text');
  machineTitle.setAttribute('x', centerX);
  machineTitle.setAttribute('y', '54');
  machineTitle.setAttribute('text-anchor', 'middle');
  machineTitle.setAttribute('font-family', 'Poppins, sans-serif');
  machineTitle.setAttribute('font-weight', '800');
  machineTitle.setAttribute('font-size', '12.5');
  machineTitle.setAttribute('letter-spacing', '0.06em');
  machineTitle.setAttribute('fill', '#1e1e1e');
  machineTitle.textContent = 'LA CHRONOLOGIE DU JEU';
  svg.appendChild(machineTitle);

  const screenRect = document.createElementNS(ns, 'rect');
  screenRect.setAttribute('x', '171');
  screenRect.setAttribute('y', '68');
  screenRect.setAttribute('width', '388');
  screenRect.setAttribute('height', '198');
  screenRect.setAttribute('rx', '16');
  screenRect.setAttribute('fill', '#f4f1e6');
  screenRect.setAttribute('stroke', '#d93829');
  screenRect.setAttribute('stroke-width', '3.5');
  svg.appendChild(screenRect);

  const div1 = document.createElementNS(ns, 'line');
  div1.setAttribute('x1', '300');
  div1.setAttribute('y1', '70');
  div1.setAttribute('x2', '300');
  div1.setAttribute('y2', '264');
  div1.setAttribute('stroke', '#d93829');
  div1.setAttribute('stroke-width', '2.5');
  svg.appendChild(div1);

  const div2 = document.createElementNS(ns, 'line');
  div2.setAttribute('x1', '430');
  div2.setAttribute('y1', '70');
  div2.setAttribute('x2', '430');
  div2.setAttribute('y2', '264');
  div2.setAttribute('stroke', '#d93829');
  div2.setAttribute('stroke-width', '2.5');
  svg.appendChild(div2);

  const badgeBg = document.createElementNS(ns, 'rect');
  badgeBg.setAttribute('x', String(centerX - 34));
  badgeBg.setAttribute('y', '280');
  badgeBg.setAttribute('width', '68');
  badgeBg.setAttribute('height', '22');
  badgeBg.setAttribute('rx', '11');
  badgeBg.setAttribute('fill', '#ffffff');
  svg.appendChild(badgeBg);

  const badgeText = document.createElementNS(ns, 'text');
  badgeText.setAttribute('x', centerX);
  badgeText.setAttribute('y', '295');
  badgeText.setAttribute('text-anchor', 'middle');
  badgeText.setAttribute('font-family', 'Poppins, sans-serif');
  badgeText.setAttribute('font-weight', '700');
  badgeText.setAttribute('font-size', '10.5');
  badgeText.setAttribute('fill', '#1e1e1e');
  badgeText.textContent = '01/10';
  svg.appendChild(badgeText);

  const reelGroups = [
    document.createElementNS(ns, 'g'),
    document.createElementNS(ns, 'g'),
    document.createElementNS(ns, 'g')
  ];
  const reelCentersX = [235.5, 365, 494.5];
  reelGroups.forEach((rg) => svg.appendChild(rg));

  function renderLines(group, lines, cxPos, fontSize, fontWeight, fill) {
    group.innerHTML = '';
    const lineHeight = fontSize * 1.25;
    const totalH = lines.length * lineHeight;
    const startY = 167 - totalH / 2 + fontSize * 0.35;

    lines.forEach((line, idx) => {
      const t = document.createElementNS(ns, 'text');
      t.setAttribute('x', cxPos);
      t.setAttribute('y', (startY + idx * lineHeight).toFixed(1));
      t.setAttribute('text-anchor', 'middle');
      t.setAttribute('font-family', 'Poppins, sans-serif');
      t.setAttribute('font-weight', fontWeight);
      t.setAttribute('font-size', fontSize);
      t.setAttribute('fill', fill);
      t.textContent = line;
      group.appendChild(t);
    });
  }

  function displayPhrase(index) {
    const item = phrases[index];
    renderLines(reelGroups[0], item.reel1, reelCentersX[0], 22, '800', item.yearColor || '#439666');
    renderLines(reelGroups[1], item.reel2, reelCentersX[1], 14, '700', '#1e1e1e');
    renderLines(reelGroups[2], item.reel3, reelCentersX[2], 14, '700', '#1e1e1e');

    const formatted = `${String(index + 1).padStart(2, '0')}/${String(phrases.length).padStart(2, '0')}`;
    badgeText.textContent = formatted;
    if (counterEl) counterEl.textContent = formatted;
  }

  const leverGroup = document.createElementNS(ns, 'g');
  leverGroup.setAttribute('class', 'slot-lever-group');
  leverGroup.setAttribute('tabindex', '0');
  leverGroup.setAttribute('role', 'button');
  leverGroup.setAttribute('aria-label', 'Lancer un tirage de la chronologie');

  const leverArm = document.createElementNS(ns, 'path');
  leverArm.setAttribute('d', 'M 611 202 L 649 202 L 649 112');
  leverArm.setAttribute('fill', 'none');
  leverArm.setAttribute('stroke', '#ffffff');
  leverArm.setAttribute('stroke-width', '7');
  leverArm.setAttribute('stroke-linecap', 'round');
  leverArm.setAttribute('stroke-linejoin', 'round');
  leverGroup.appendChild(leverArm);

  const leverKnob = document.createElementNS(ns, 'circle');
  leverKnob.setAttribute('cx', '649');
  leverKnob.setAttribute('cy', '104');
  leverKnob.setAttribute('r', '16');
  leverKnob.setAttribute('fill', '#439666');
  leverGroup.appendChild(leverKnob);

  const leverHighlight = document.createElementNS(ns, 'circle');
  leverHighlight.setAttribute('cx', '644');
  leverHighlight.setAttribute('cy', '99');
  leverHighlight.setAttribute('r', '5');
  leverHighlight.setAttribute('fill', '#86efac');
  leverHighlight.setAttribute('opacity', '0.7');
  leverGroup.appendChild(leverHighlight);

  svg.appendChild(leverGroup);

  function spinSlot() {
    if (isSpinning) return;
    isSpinning = true;

    leverGroup.setAttribute('transform', 'translate(0, 12)');
    setTimeout(() => {
      leverGroup.setAttribute('transform', 'translate(0, 0)');
    }, 220);

    let ticks = 0;
    const maxTicks = 8;
    const interval = setInterval(() => {
      const randIdx = Math.floor(Math.random() * phrases.length);
      const sample = phrases[randIdx];
      renderLines(reelGroups[0], sample.reel1, reelCentersX[0], 22, '800', '#439666');
      renderLines(reelGroups[1], sample.reel2, reelCentersX[1], 14, '700', '#1e1e1e');
      renderLines(reelGroups[2], sample.reel3, reelCentersX[2], 14, '700', '#1e1e1e');
      ticks += 1;

      if (ticks >= maxTicks) {
        clearInterval(interval);
        currentIndex = (currentIndex + 1) % phrases.length;
        displayPhrase(currentIndex);
        isSpinning = false;
      }
    }, 65);
  }

  leverGroup.addEventListener('click', spinSlot);
  leverGroup.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      spinSlot();
    }
    
  });
  badgeBg.addEventListener('click', spinSlot);
  badgeText.addEventListener('click', spinSlot);

  displayPhrase(currentIndex);
}


