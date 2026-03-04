const SHAPES = {
  square: `
    <svg viewBox="0 0 100 100">
      <rect x="15" y="15" width="70" height="70"
        fill="#FF6B6B" stroke="black" stroke-width="6"/>
    </svg>
  `,

  circle: `
    <svg viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="35"
        fill="#4ECDC4" stroke="black" stroke-width="6"/>
    </svg>
  `,

  triangle: `
    <svg viewBox="0 0 100 100">
      <polygon points="50,15 85,80 15,80"
        fill="#FFD93D" stroke="black" stroke-width="6"/>
    </svg>
  `,

  diamond: `
    <svg viewBox="0 0 100 100">
      <polygon points="50,10 90,50 50,90 10,50"
        fill="#6C5CE7" stroke="black" stroke-width="6"/>
    </svg>
  `,

  pentagon: `
    <svg viewBox="0 0 100 100">
      <polygon points="50,10 90,40 75,90 25,90 10,40"
        fill="#FF9F1C" stroke="black" stroke-width="6"/>
    </svg>
  `,

  hexagon: `
    <svg viewBox="0 0 100 100">
      <polygon points="25,10 75,10 95,50 75,90 25,90 5,50"
        fill="#2EC4B6" stroke="black" stroke-width="6"/>
    </svg>
  `,

  star: `
    <svg viewBox="0 0 100 100">
      <polygon points="50,10 61,38 90,38 66,57 75,85 50,68 25,85 34,57 10,38 39,38"
        fill="#F72585" stroke="black" stroke-width="6"/>
    </svg>
  `,

  heart: `
    <svg viewBox="0 0 100 100">
      <path d="M50 85 
               C20 60, 10 40, 25 25 
               C40 10, 50 25, 50 25
               C50 25, 60 10, 75 25
               C90 40, 80 60, 50 85 Z"
        fill="#E63946" stroke="black" stroke-width="6"/>
    </svg>
  `,

  moon: `
    <svg viewBox="0 0 100 100">
      <path d="M60 15 
               A35 35 0 1 0 60 85 
               A25 35 0 1 1 60 15 Z"
        fill="#3A86FF" stroke="black" stroke-width="6"/>
    </svg>
  `,

  cross: `
    <svg viewBox="0 0 100 100">
      <path d="M35 10 H65 V35 H90 V65 H65 V90 H35 V65 H10 V35 H35 Z"
        fill="#8338EC" stroke="black" stroke-width="6"/>
    </svg>
  `,

  cloud: `
    <svg viewBox="0 0 100 100">
      <path d="M30 70 
               Q10 70 15 50 
               Q20 35 40 45
               Q45 25 65 35
               Q85 35 85 55
               Q95 55 90 70 Z"
        fill="#90DBF4" stroke="black" stroke-width="6"/>
    </svg>
  `,

bomb: `
  <svg viewBox="0 0 100 100">
    <!-- fuse cord -->
    <path d="M54 28 Q68 10 74 18 Q80 26 70 32"
  fill="none" stroke="#8D5524" stroke-width="5" stroke-linecap="round"/>
<circle cx="73" cy="16" r="6" fill="#FFBE0B" stroke="black" stroke-width="3"/>
<line x1="73" y1="9"  x2="73" y2="4"  stroke="#FFBE0B" stroke-width="3" stroke-linecap="round"/>
<line x1="79" y1="11" x2="84" y2="7"  stroke="#FFBE0B" stroke-width="3" stroke-linecap="round"/>
<line x1="67" y1="11" x2="62" y2="7"  stroke="#FFBE0B" stroke-width="3" stroke-linecap="round"/>
<line x1="80" y1="16" x2="86" y2="16" stroke="#FFBE0B" stroke-width="3" stroke-linecap="round"/>
    <!-- main bomb body -->
    <circle cx="50" cy="62" r="32"
      fill="#2d2d2d" stroke="black" stroke-width="6"/>
    <!-- shine highlight -->
    <circle cx="38" cy="50" r="8"
      fill="white" opacity="0.15"/>
    <!-- fuse base cap -->
    <rect x="44" y="28" width="12" height="8" rx="3"
      fill="#555" stroke="black" stroke-width="4"/>
  </svg>
`,
};

const gameSettings = {
  easy: {
    pairs: 7,
    bombs: 2,    
    gridSize: 4  
  },
  hard: {
    pairs: 11,
    bombs: 3,    
    gridSize: 5  
  }
};

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function generateDeck(level) {
  const config = gameSettings[level];
  const shapeKeys = Object.keys(SHAPES);
  let deck = [];

  for (let i = 0; i < config.pairs; i++) {
    deck.push(shapeKeys[i], shapeKeys[i]);
  }

 
  for (let i = 0; i < config.bombs; i++) {
    deck.push('bomb');
  }


  return shuffle(deck);
}

function buildGrid(level) {
  const config = gameSettings[level];
  const deck = generateDeck(level);
  const grid = document.querySelector('#cardGrid');

  
  grid.style.gridTemplateColumns = `repeat(${config.gridSize}, 1fr)`;
  grid.innerHTML = '';

  deck.forEach(item => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.dataset.type = item;

    if (item === 'bomb') {
      card.innerHTML = SHAPES['bomb'];  
      card.classList.add('bomb');
    } else {
      card.innerHTML = SHAPES[item];   
    }

    grid.appendChild(card);
  });


  document.querySelectorAll('.level-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelector(`[data-level="${level}"]`).classList.add('active');
}