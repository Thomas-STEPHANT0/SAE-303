document.addEventListener('DOMContentLoaded', () => {
  initNavToggle();
  renderTreemapCards();
  renderChipsChart();
  initScratchTickets();
  initCoinsTicket();
  renderRouletteChart();
  renderSlotMachine();
});

const SVG_NS = 'http://www.w3.org/2000/svg';
const COLOR_RED = '#e52e21';
const COLOR_SUIT_RED = '#d31a0f';
const COLOR_YELLOW = '#ffc61a';
const COLOR_GREEN = '#419969';
const COLOR_CREAM = '#f9f4e1';
const COLOR_DARK = '#1e1e1e';

/* Petit utilitaire pour créer un élément SVG avec ses attributs */
function svgEl(tag, attrs, parent) {
  const node = document.createElementNS(SVG_NS, tag);
  Object.keys(attrs || {}).forEach((key) => node.setAttribute(key, attrs[key]));
  if (parent) parent.appendChild(node);
  return node;
}

/* ==========================================================================
   1. SECTION 01 : TREEMAP CARTES À JOUER (SVG NATIF)
   ========================================================================== */
function renderTreemapCards() {
  const svg = document.getElementById('treemap-svg');
  if (!svg) return;
  svg.innerHTML = '';
  svg.setAttribute('viewBox', '0 0 670 484');

  const sectors = [
    {
      id: 'loterie',
      title: 'LOTERIE',
      lines: ['LOTERIE'],
      amount: '4,40 Md€',
      rank: '9',
      suit: '♦',
      color: COLOR_SUIT_RED,
      x: 0, y: 0, w: 313, h: 484,
      titleSize: 40, amountSize: 34, cornerSize: 36,
      desc: "C'est le premier segment du marché. Elle regroupe les tirages (comme l'Euromillions) et les tickets à gratter, vendus en points de vente et en ligne."
    },
    {
      id: 'casino',
      title: 'CASINO TERRESTRE',
      lines: ['CASINO TERRESTRE'],
      amount: '2,82 Md€',
      rank: '7',
      suit: '♠',
      color: COLOR_DARK,
      x: 326, y: 0, w: 344, h: 223,
      titleSize: 28, amountSize: 24, cornerSize: 24,
      desc: "Ce sont les établissements de jeu physiques, où l'on vient jouer sur des machines à sous ou à des tables, et qui accueillent des millions de visiteurs chaque année."
    },
    {
      id: 'paris-sportifs',
      title: 'PARIS SPORTIF EN LIGNE',
      lines: ['PARIS', 'SPORTIF EN', 'LIGNE'],
      amount: '1,77 Md€',
      rank: '5',
      suit: '♥',
      color: COLOR_SUIT_RED,
      x: 326, y: 235, w: 160, h: 249,
      titleSize: 21, amountSize: 17, cornerSize: 20,
      desc: "Les joueurs parient sur des matchs et des compétitions depuis un site ou une application, et c'est le segment en ligne qui progresse le plus vite."
    },
    {
      id: 'pmu',
      title: 'PMU',
      lines: ['PMU'],
      amount: '1,65 Md€',
      rank: '4',
      suit: '♣',
      color: COLOR_DARK,
      x: 498, y: 235, w: 172, h: 113,
      titleSize: 16, amountSize: 13, cornerSize: 13,
      desc: "C'est le pari sur les courses de chevaux, joué surtout en point de vente, qui perd des joueurs d'année en année."
    },
    {
      id: 'cercle',
      title: 'JEU DE CERCLE EN LIGNE',
      lines: ['JEU DE', 'CERCLE EN', 'LIGNE'],
      amount: '0,53 Md€',
      rank: '3',
      suit: '♦',
      color: COLOR_SUIT_RED,
      x: 498, y: 360, w: 83, h: 124,
      titleSize: 9.5, amountSize: 8, cornerSize: 9,
      desc: "Ce segment correspond surtout au poker, joué sur internet contre d'autres joueurs, avec des tournois et des parties d'argent."
    },
    {
      id: 'clubs',
      title: 'CLUBS DE JEUX',
      lines: ['CLUBS DE', 'JEUX'],
      amount: '0,10 Md€',
      rank: '2',
      suit: '♦',
      color: COLOR_SUIT_RED,
      x: 587, y: 360, w: 83, h: 124,
      titleSize: 9.5, amountSize: 8, cornerSize: 9,
      desc: "Ce sont les cercles de jeux parisiens, un tout petit segment réservé à des jeux de table."
    }
  ];

  function createCornerIndex(parent, x, y, rank, suit, color, size, rotateDeg) {
    const gCorner = svgEl('g', { transform: `translate(${x}, ${y}) rotate(${rotateDeg})`, 'aria-hidden': 'true' }, parent);

    const rankEl = svgEl('text', {
      x: 0, y: 0,
      'text-anchor': 'middle',
      'dominant-baseline': 'middle',
      'font-family': 'Righteous, Poppins, sans-serif',
      'font-size': size,
      fill: color
    }, gCorner);
    rankEl.textContent = rank;

    const suitEl = svgEl('text', {
      x: 0, y: size * 0.95,
      'text-anchor': 'middle',
      'dominant-baseline': 'middle',
      'font-family': 'Poppins, sans-serif',
      'font-size': size * 0.95,
      fill: color
    }, gCorner);
    suitEl.textContent = suit;
  }

  const rects = [];

  sectors.forEach((s) => {
    const g = svgEl('g', {
      class: 'treemap-card',
      tabindex: '0',
      role: 'button',
      'aria-label': `${s.lines.join(' ')} ${s.amount}`
    }, svg);

    const radius = s.w > 200 ? 14 : 10;
    const rect = svgEl('rect', {
      x: s.x, y: s.y, width: s.w, height: s.h, rx: radius,
      fill: '#ffffff', stroke: 'none', 'data-card-bg': 'true'
    }, g);
    rects.push(rect);

    const inset = s.w > 200 ? 11 : s.w > 100 ? 8 : 6;
    svgEl('rect', {
      x: s.x + inset, y: s.y + inset,
      width: s.w - inset * 2, height: s.h - inset * 2,
      rx: radius - 4, fill: 'none', stroke: COLOR_RED, 'stroke-width': s.w > 100 ? 1.8 : 1.2
    }, g);

    const padX = s.cornerSize * 0.95 + inset;
    const padY = s.cornerSize * 0.95 + inset + 4;
    createCornerIndex(g, s.x + padX, s.y + padY, s.rank, s.suit, s.color, s.cornerSize, 0);
    createCornerIndex(g, s.x + s.w - padX, s.y + s.h - padY, s.rank, s.suit, s.color, s.cornerSize, 180);

    const lineHeight = s.titleSize * 1.15;
    const blockHeight = s.lines.length * lineHeight + s.amountSize * 1.3;
    const centerX = s.x + s.w / 2;
    let currentY = s.y + s.h / 2 - blockHeight / 2 + s.titleSize * 0.85;

    s.lines.forEach((line) => {
      const titleEl = svgEl('text', {
        x: centerX, y: currentY.toFixed(1),
        'text-anchor': 'middle',
        'font-family': 'Righteous, Poppins, sans-serif',
        'font-size': s.titleSize,
        fill: COLOR_DARK
      }, g);
      titleEl.textContent = line;
      currentY += lineHeight;
    });

    const amountEl = svgEl('text', {
      x: centerX, y: (currentY + s.amountSize * 0.1).toFixed(1),
      'text-anchor': 'middle',
      'font-family': 'Poppins, sans-serif',
      'font-weight': '400',
      'font-size': s.amountSize,
      fill: COLOR_DARK
    }, g);
    amountEl.textContent = s.amount;

    const ringT = svgEl('rect', {
      class: 'focus-ring', x: s.x - 5, y: s.y - 5,
      width: s.w + 10, height: s.h + 10, rx: radius + 4
    }, g);
    bindFocusRing(g, ringT);

    const selectCard = () => {
      rects.forEach((el) => {
        el.setAttribute('stroke', 'none');
      });
      rect.setAttribute('stroke', COLOR_YELLOW);
      rect.setAttribute('stroke-width', '4');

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
  });
}

/* Anneau de focus clavier : visible uniquement au clavier (:focus-visible) */
function bindFocusRing(el, ring) {
  el.addEventListener('focus', () => {
    let kb = true;
    try { kb = el.matches(':focus-visible'); } catch (e) {}
    if (kb) ring.classList.add('visible');
  });
  el.addEventListener('blur', () => ring.classList.remove('visible'));
}

/* ==========================================================================
   2. SECTION 02 : GRAPHIQUE EN PILES DE JETONS (SVG NATIF)
   ========================================================================== */
function renderChipsChart() {
  const svg = document.getElementById('chips-chart-svg');
  if (!svg) return;
  svg.innerHTML = '';
  svg.setAttribute('viewBox', '0 0 520 510');

  const detailBox = document.getElementById('profil-detail-box');
  const badgeEl = document.getElementById('profil-badge');
  const titleEl = document.getElementById('profil-title');
  const descEl = document.getElementById('profil-desc');

  const baseY = 455;
  const axisX = 70;
  const unit = 3.5; // pixels par point de pourcentage

  ['Part des adultes de 18 à 75 ans selon leur', 'fréquence de jeu au cours des 12 derniers mois'].forEach((line, i) => {
    const t = svgEl('text', {
      x: 280, y: 28 + i * 24,
      'text-anchor': 'middle',
      'font-family': 'Poppins, sans-serif',
      'font-weight': '500',
      'font-size': 17,
      fill: COLOR_DARK
    }, svg);
    t.textContent = line;
  });

  // Axes
  svgEl('line', { x1: axisX, y1: baseY, x2: axisX, y2: 84, stroke: COLOR_DARK, 'stroke-width': 3 }, svg);
  svgEl('polyline', { points: `${axisX - 10},100 ${axisX},84 ${axisX + 10},100`, fill: 'none', stroke: COLOR_DARK, 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);
  svgEl('line', { x1: axisX, y1: baseY, x2: 508, y2: baseY, stroke: COLOR_DARK, 'stroke-width': 3 }, svg);
  svgEl('polyline', { points: `494,${baseY - 10} 508,${baseY} 494,${baseY + 10}`, fill: 'none', stroke: COLOR_DARK, 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);

  for (let p = 10; p <= 100; p += 10) {
    const y = baseY - p * unit;
    const label = svgEl('text', {
      x: axisX - 14, y: y + 4,
      'text-anchor': 'end',
      'font-family': 'Poppins, sans-serif',
      'font-weight': '500',
      'font-size': 11,
      fill: COLOR_DARK
    }, svg);
    label.textContent = `${p}%`;
    svgEl('line', { x1: axisX - 8, y1: y, x2: axisX + 8, y2: y, stroke: COLOR_DARK, 'stroke-width': 3 }, svg);
  }

  const zero = svgEl('text', {
    x: axisX - 14, y: baseY + 20,
    'text-anchor': 'end',
    'font-family': 'Poppins, sans-serif',
    'font-size': 12,
    fill: COLOR_DARK
  }, svg);
  zero.textContent = '0';

  const stacks = [
    {
      label: ['Non - joueurs'],
      fullTitle: 'Non - joueurs',
      display: '48,4 %',
      x: 165,
      chips: 11,
      accent: COLOR_RED,
      desc: "La part des 18-75 ans qui n'ont pratiqué aucun jeu d'argent au cours des douze derniers mois. Près d'un adulte sur deux reste donc à l'écart."
    },
    {
      label: ['Joueurs', 'occasionnels'],
      fullTitle: 'Joueurs occasionnels',
      display: '46,7 %',
      x: 300,
      chips: 10,
      accent: COLOR_YELLOW,
      desc: "Ceux qui ont joué au moins une fois dans l'année, sans régularité particulière. C'est de loin le profil le plus répandu parmi les joueurs."
    },
    {
      label: ['Joueurs', 'réguliers'],
      fullTitle: 'Joueurs réguliers',
      display: '4,9 %',
      x: 430,
      chips: 1,
      accent: COLOR_GREEN,
      desc: "Ceux qui jouent au moins une fois par semaine. Minoritaires, ils concentrent pourtant une grande partie des mises et sont la cible principale des politiques de prévention."
    }
  ];

  const offsets = [-8, 5, -3, 9, -10, 2, 7, -5, 4, -9, 6];
  const accentIdx = [0, 2, 5, 7, 9];
  const chipHeight = 14;
  const chipPitch = 15.2;
  const allGroups = [];

  stacks.forEach((st, idx) => {
    const g = svgEl('g', {
      class: idx === 0 ? 'chip-stack-group active' : 'chip-stack-group',
      tabindex: '0',
      role: 'button',
      'aria-label': `${st.display} ${st.label.join(' ')}`
    }, svg);

    const stackH = st.chips * chipPitch;
    svgEl('rect', {
      x: st.x - 55, y: baseY - stackH - 34,
      width: 110, height: stackH + 34,
      fill: 'transparent'
    }, g);

    for (let i = 0; i < st.chips; i++) {
      const isAccent = st.chips === 1 || accentIdx.indexOf(i) !== -1;
      svgEl('rect', {
        x: st.x - 41 + offsets[i % offsets.length],
        y: baseY - (i + 1) * chipPitch + 1,
        width: 82, height: chipHeight, rx: 5,
        fill: isAccent ? st.accent : '#3d3d3d',
        stroke: COLOR_DARK, 'stroke-width': 1.4
      }, g);
    }

    const valText = svgEl('text', {
      x: st.x, y: baseY - stackH - 12,
      'text-anchor': 'middle',
      'font-family': 'Poppins, sans-serif',
      'font-weight': '700',
      'font-size': 17,
      fill: st.accent === COLOR_YELLOW ? '#e0a800' : st.accent
    }, g);
    valText.textContent = st.display;

    st.label.forEach((line, lIdx) => {
      const lbl = svgEl('text', {
        x: st.x, y: baseY + 27 + lIdx * 17,
        'text-anchor': 'middle',
        'font-family': 'Poppins, sans-serif',
        'font-weight': '500',
        'font-size': 14,
        fill: COLOR_DARK
      }, g);
      lbl.textContent = line;
    });

    const ringC = svgEl('rect', {
      class: 'focus-ring on-light',
      x: st.x - 58, y: baseY - stackH - 38,
      width: 116, height: stackH + 38 + 27 + st.label.length * 17 - 8, rx: 10
    }, g);
    bindFocusRing(g, ringC);

    const activateStack = () => {
      allGroups.forEach((item) => {
        item.classList.remove('active');
        item.style.opacity = '0.6';
      });
      g.classList.add('active');
      g.style.opacity = '1';

      if (badgeEl && titleEl && descEl && detailBox) {
        const badgeColor = st.accent === COLOR_YELLOW ? '#e0a800' : st.accent;
        badgeEl.textContent = st.display;
        badgeEl.style.backgroundColor = badgeColor;
        badgeEl.style.color = st.accent === COLOR_YELLOW ? COLOR_DARK : '#ffffff';
        titleEl.textContent = st.fullTitle;
        descEl.textContent = st.desc;
        detailBox.style.borderColor = badgeColor;
      }
    };

    g.addEventListener('mouseenter', activateStack);
    g.addEventListener('click', activateStack);
    g.addEventListener('focus', activateStack);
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

      // fond jaune + rayures orange en diagonale (comme la maquette)
      ctx.fillStyle = COLOR_YELLOW;
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = '#f5a515';
      const stripeW = 11;
      for (let x = -h; x < w + h; x += stripeW * 2) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + stripeW, 0);
        ctx.lineTo(x + stripeW - h, h);
        ctx.lineTo(x - h, h);
        ctx.closePath();
        ctx.fill();
      }

      const fontSize = Math.max(20, Math.min(34, Math.round(w * 0.11)));
      ctx.font = `400 ${fontSize}px Righteous, Poppins, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#c4301a';
      ctx.fillText('GRATTEZ ICI', w / 2 + 2, h / 2 + 3);
      ctx.fillStyle = '#ffffff';
      ctx.fillText('GRATTEZ ICI', w / 2, h / 2);
    }

    drawCover();

    // Redessine la couverture quand les polices sont chargées
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!isFinished && !hasScratched) drawCover();
      });
    }

    function updateCardState() {
      if (cardNum === '1' && blankEl) {
        blankEl.textContent = `${value}`;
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
      ctx.arc(x, y, 14, 0, Math.PI * 2);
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
      color: COLOR_SUIT_RED,
      value: '6 M+',
      title: 'Le grattage passe en ligne.',
      desc: "Plus de 6 millions de joueurs jouent à la loterie en ligne fin 2025. Son chiffre d'affaires a progressé de 8,1 % en un an."
    },
    {
      icon: '♠',
      color: COLOR_DARK,
      value: '+3,4%',
      title: 'Un marché qui grossit',
      desc: "En 2025, le produit brut des jeux (PBJ) des tickets à gratter a augmenté de 3,4 %, comme celui des jeux de tirage. Le PBJ, c'est l'argent misé moins les gains versés aux joueurs."
    },
    {
      icon: '♣',
      color: COLOR_DARK,
      value: '1 Md€',
      title: 'Les buralistes',
      desc: "FDJ United a versé plus d'un milliard d'euros à ses quelque 29 000 détaillants en France en 2025. Les tickets se vendent surtout chez eux."
    },
    {
      icon: '♦',
      color: COLOR_SUIT_RED,
      value: '29 000',
      title: 'Réseau de détaillants',
      desc: "Environ 29 000 détaillants (notamment les buralistes) distribuent les tickets à gratter sur le territoire en France."
    },
    {
      icon: '♥',
      color: COLOR_SUIT_RED,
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
      <svg viewBox="0 0 46 46" width="58" height="58">
        <circle cx="23" cy="23" r="21.5" fill="url(#coin-stripes)" stroke="#e8a000" stroke-width="1.2"/>
        <text x="23" y="30" text-anchor="middle" font-family="Poppins, sans-serif" font-size="22" font-weight="700" fill="${item.color}">${item.icon}</text>
      </svg>
    `;

    const revealCoin = (isReread) => {
      if (!btn.classList.contains('scratched')) {
        btn.classList.add('scratched');
        btn.innerHTML = `
          <svg viewBox="0 0 46 46" width="58" height="58">
            <circle cx="23" cy="23" r="21.5" fill="#ffffff" stroke="${COLOR_RED}" stroke-width="2"/>
            <text x="23" y="27" text-anchor="middle" font-family="Righteous, sans-serif" font-size="10.5" fill="${item.color}">${item.value}</text>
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

  const cx = 180;
  const cy = 180;
  const outerR = 172;
  const innerRimR = 134;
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

  // Couronne : alvéoles noires et crème
  const rimGroup = svgEl('g', {}, svg);
  svgEl('circle', { cx, cy, r: outerR, fill: COLOR_DARK }, rimGroup);

  for (let i = 0; i < pockets; i++) {
    if (i % 2 !== 0) continue;
    const a0 = i * stepDeg + 1.2;
    const a1 = (i + 1) * stepDeg - 1.2;
    svgEl('path', {
      d: createSectorPath(innerRimR + 3, outerR - 3, a0, a1),
      fill: COLOR_CREAM
    }, rimGroup);
  }

  svgEl('circle', { cx, cy, r: innerRimR, fill: 'none', stroke: COLOR_RED, 'stroke-width': 3 }, rimGroup);

  // Parts : 8 % en haut à droite, puis 6 %, 1 %, et les 85 % restants
  const slices = [
    { id: 'taxes', label: '8 %', pct: 8, color: '#4aa755', textColor: '#ffffff' },
    { id: 'marge', label: '6 %', pct: 6, color: '#86d143', textColor: '#ffffff' },
    { id: 'marketing', label: '1 %', pct: 1, color: '#f5b800', textColor: '#ffffff' },
    { id: 'gains', label: '85 %', pct: 85, color: COLOR_GREEN, textColor: '#ffffff' }
  ];

  let currentAngle = 0;
  const sliceRings = [];

  slices.forEach((sl) => {
    const angleSpan = (sl.pct / 100) * 360;
    const startA = currentAngle;
    const endA = currentAngle + angleSpan;
    const midA = startA + angleSpan / 2;

    const gSlice = svgEl('g', {
      class: 'roulette-slice',
      tabindex: '0',
      role: 'button',
      'aria-label': `Part ${sl.label}`
    }, svg);

    svgEl('path', {
      d: createSectorPath(0, pieR, startA, endA),
      fill: sl.color,
      stroke: COLOR_CREAM,
      'stroke-width': 1.6,
      'stroke-linejoin': 'round'
    }, gSlice);

    if (sl.id !== 'marketing') {
      const labelRadius = sl.pct >= 50 ? pieR * 0.5 : pieR * 0.7;
      const pos = polarToCartesian(labelRadius, sl.pct >= 50 ? 205 : midA);

      const textEl = svgEl('text', {
        x: pos.x.toFixed(1), y: pos.y.toFixed(1),
        'text-anchor': 'middle',
        'dominant-baseline': 'middle',
        'font-family': 'Poppins, sans-serif',
        'font-weight': '700',
        'font-size': 14,
        fill: sl.textColor
      }, gSlice);
      textEl.textContent = sl.label;
    }

    const focusSlice = () => highlightSideText(sl.id);
    gSlice.addEventListener('mouseenter', focusSlice);
    gSlice.addEventListener('click', focusSlice);
    gSlice.addEventListener('focus', focusSlice);
    gSlice.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        focusSlice();
      }
    });

    gSlice.addEventListener('blur', resetSideText);
    sliceRings.push({ el: gSlice, d: createSectorPath(0, pieR, startA, endA) });

    currentAngle = endA;
  });

  // Anneaux de focus dessinés par-dessus toutes les parts
  const ringGroup = svgEl('g', { 'aria-hidden': 'true' }, svg);
  sliceRings.forEach((r) => {
    const ringR = svgEl('path', { class: 'focus-ring solid', d: r.d, 'stroke-linejoin': 'round' }, ringGroup);
    bindFocusRing(r.el, ringR);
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

  const counterEl = document.getElementById('slot-counter');
  const FONT = 'Righteous, Poppins, sans-serif';

  const phrases = [
    {
      reel1: ['~3000', 'av. J.-C.,'],
      reel2: ['premiers jeux', 'de hasard en', 'Mésopotamie'],
      reel3: ['avec', 'des dés.'],
      yearColor: COLOR_GREEN
    },
    {
      reel1: ['XIe', 'siècle,'],
      reel2: ['les cartes', 'à jouer', 'arrivent'],
      reel3: ['en Europe', 'et en', 'Égypte.'],
      yearColor: COLOR_GREEN
    },
    {
      reel1: ['1461,'],
      reel2: ['jeux de cartes', 'et de dés', 'interdits'],
      reel3: ['en Angleterre,', 'sauf 12 jours', 'à Noël.'],
      yearColor: COLOR_GREEN
    },
    {
      reel1: ['1765,'],
      reel2: ['le premier', 'casino ouvre', 'ses portes'],
      reel3: ['à Spa,', 'en', 'Belgique.'],
      yearColor: COLOR_GREEN
    },
    {
      reel1: ['1834,'],
      reel2: ['première', 'référence', 'connue'],
      reel3: ['au jeu', 'de cartes', '« poker ».'],
      yearColor: COLOR_GREEN
    },
    {
      reel1: ['1965,'],
      reel2: ['le premier', 'site de poker', 'en ligne'],
      reel3: ['ouvre', 'ses', 'portes.'],
      yearColor: COLOR_GREEN
    },
    {
      reel1: ['Avant', '1987,'],
      reel2: ['il fallait', '21 ans pour', 'jouer.'],
      reel3: ['Désormais,', '18 ans.'],
      yearColor: COLOR_GREEN
    },
    {
      reel1: ['1988,'],
      reel2: ['les machines', 'à sous'],
      reel3: ['sont de', 'retour en', 'France.'],
      yearColor: COLOR_GREEN
    },
    {
      reel1: ['2010,'],
      reel2: ['le jeu en', 'ligne', "s'ouvre"],
      reel3: ['et le', 'marché', 'explose.'],
      yearColor: COLOR_GREEN
    },
    {
      reel1: ['Depuis', '2020,'],
      reel2: ['un gendarme', 'des jeux', 'veille :'],
      reel3: ["l'ANJ protège", 'les', 'joueurs.'],
      yearColor: COLOR_GREEN
    }
  ];

  let currentIndex = 0;
  let isSpinning = false;
  const centerX = 365;

  // Embouts rouges sur les côtés
  svgEl('rect', { x: 117, y: 168, width: 52, height: 80, rx: 10, fill: COLOR_RED }, svg);
  svgEl('rect', { x: 561, y: 168, width: 52, height: 80, rx: 10, fill: COLOR_RED }, svg);

  // Corps jaune de la machine
  svgEl('rect', { x: 151, y: 14, width: 428, height: 292, rx: 44, fill: COLOR_YELLOW }, svg);

  const machineTitle = svgEl('text', {
    x: centerX, y: 46,
    'text-anchor': 'middle',
    'font-family': 'Poppins, sans-serif',
    'font-weight': '700',
    'font-size': 11.5,
    'letter-spacing': '0.04em',
    fill: COLOR_DARK
  }, svg);
  machineTitle.textContent = 'LA CHRONOLOGIE DU JEU';

  // Écran crème + bordure rouge épaisse
  svgEl('rect', { x: 169, y: 60, width: 392, height: 216, rx: 30, fill: COLOR_CREAM, stroke: COLOR_RED, 'stroke-width': 5 }, svg);
  svgEl('line', { x1: 300, y1: 62, x2: 300, y2: 274, stroke: COLOR_RED, 'stroke-width': 4 }, svg);
  svgEl('line', { x1: 430, y1: 62, x2: 430, y2: 274, stroke: COLOR_RED, 'stroke-width': 4 }, svg);

  // Pastille compteur
  const badgeBg = svgEl('rect', {
    x: centerX - 24, y: 285, width: 48, height: 18, rx: 9,
    fill: '#ffffff', stroke: COLOR_GREEN, 'stroke-width': 1.5
  }, svg);
  badgeBg.style.cursor = 'pointer';

  const badgeText = svgEl('text', {
    x: centerX, y: 298,
    'text-anchor': 'middle',
    'font-family': 'Poppins, sans-serif',
    'font-weight': '700',
    'font-size': 8.5,
    fill: COLOR_GREEN
  }, svg);
  badgeText.textContent = '01/10';
  badgeText.style.cursor = 'pointer';

  const reelGroups = [svgEl('g', {}, svg), svgEl('g', {}, svg), svgEl('g', {}, svg)];
  const reelCentersX = [235.5, 365, 494.5];
  const reelMaxWidth = 116;
  const centerY = 168;

  // Ajuste la taille de la police pour que le texte tienne dans le rouleau
  function renderLines(group, lines, cxPos, baseSize, fill) {
    group.innerHTML = '';
    const longest = lines.reduce((max, l) => Math.max(max, l.length), 1);
    const fontSize = Math.min(baseSize, reelMaxWidth / (longest * 0.56));
    const lineHeight = fontSize * 1.22;
    const totalH = lines.length * lineHeight;
    const startY = centerY - totalH / 2 + fontSize * 0.86;

    lines.forEach((line, idx) => {
      const t = svgEl('text', {
        x: cxPos,
        y: (startY + idx * lineHeight).toFixed(1),
        'text-anchor': 'middle',
        'font-family': FONT,
        'font-size': fontSize.toFixed(1),
        fill
      }, group);
      t.textContent = line;
    });
  }

  function drawReels(item, color) {
    renderLines(reelGroups[0], item.reel1, reelCentersX[0], 38, color);
    renderLines(reelGroups[1], item.reel2, reelCentersX[1], 21, COLOR_DARK);
    renderLines(reelGroups[2], item.reel3, reelCentersX[2], 21, COLOR_DARK);
  }

  function displayPhrase(index) {
    const item = phrases[index];
    drawReels(item, item.yearColor || COLOR_GREEN);

    const formatted = `${String(index + 1).padStart(2, '0')}/${String(phrases.length).padStart(2, '0')}`;
    badgeText.textContent = formatted;
    if (counterEl) counterEl.textContent = formatted;
  }

  // Levier : tige blanche + boule verte
  const leverGroup = svgEl('g', {
    class: 'slot-lever-group',
    tabindex: '0',
    role: 'button',
    'aria-label': 'Lancer un tirage de la chronologie'
  }, svg);

  svgEl('path', {
    d: 'M 603 212 L 645 212 L 645 112',
    fill: 'none',
    stroke: '#ffffff',
    'stroke-width': 8,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round'
  }, leverGroup);

  svgEl('circle', { cx: 645, cy: 98, r: 19, fill: COLOR_GREEN }, leverGroup);
  svgEl('circle', { cx: 639, cy: 92, r: 6, fill: '#86efac', opacity: 0.7 }, leverGroup);

  const ringL = svgEl('rect', {
    class: 'focus-ring', x: 592, y: 72, width: 80, height: 152, rx: 12
  }, svg);
  bindFocusRing(leverGroup, ringL);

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
      const sample = phrases[Math.floor(Math.random() * phrases.length)];
      drawReels(sample, COLOR_GREEN);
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

  // Les polices web arrivent parfois après le premier dessin : on redessine
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (!isSpinning) displayPhrase(currentIndex);
    });
  }
}

/* ==========================================================================
   0. MENU BURGER (format téléphone / tablette)
   ========================================================================== */
function initNavToggle() {
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav-links');
  if (!toggle || !nav) return;

  function setOpen(open) {
    nav.classList.toggle('open', open);
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  }

  toggle.addEventListener('click', () => {
    setOpen(!nav.classList.contains('open'));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false);
  });

  // Si on repasse en grand écran, on referme le menu
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) setOpen(false);
  });
}
