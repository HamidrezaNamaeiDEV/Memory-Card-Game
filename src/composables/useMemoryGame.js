import { computed, reactive, ref } from "vue";

export function useMemoryGame() {
  const view = ref("menu"); // menu | game | result
  const size = ref(4);
  const cards = ref([]);
  const lock = ref(false);

  const state = reactive({
    currentPlayer: 1,
    p1: 0,
    p2: 0,
    moves: 0,
    matchedPairs: 0,
    firstPick: null,
    secondPick: null,
  });

  const totalCards = computed(() => size.value * size.value);
  const totalPairs = computed(() => totalCards.value / 2);
  const remainingPairs = computed(() => totalPairs.value - state.matchedPairs);

  const gridColsClass = computed(() => {
    if (size.value === 4) return "grid-cols-4";
    if (size.value === 6) return "grid-cols-6";
    return "grid-cols-8";
  });

  const winner = computed(() => {
    if (state.p1 === state.p2) return "مساوی";
    return state.p1 > state.p2 ? "پلیر ۱" : "پلیر ۲";
  });

  function resetState() {
    state.currentPlayer = 1;
    state.p1 = 0;
    state.p2 = 0;
    state.moves = 0;
    state.matchedPairs = 0;
    state.firstPick = null;
    state.secondPick = null;
    lock.value = false;
  }

  const ICON_POOL = [
  "Heart","Star","Rocket","Crown","Gem","Flame","Leaf","Sun","Moon","Cloud",
  "Music","Bell","Camera","Plane","Car","Ship","Fish","Bug","Cat","Dog",
  "Ghost","Zap","Swords","Shield","Key","Lock","Gift","Pizza","Cherry","Bike",
  "Target","Globe","Palette","Medal","Trophy","Sparkles","Wand2"
];


function makeDeck(n) {
  const pairs = n / 2;

  const picks = Array.from({ length: pairs }, (_, i) => ICON_POOL[i % ICON_POOL.length]);

  const arr = [];
  for (let i = 0; i < pairs; i++) {
    arr.push({ value: picks[i] }, { value: picks[i] });
  }

  // shuffle
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  return arr.map((x, idx) => ({
    id: `${idx}-${x.value}-${Math.random().toString(16).slice(2)}`,
    value: x.value,     
    flipped: false,
    matched: false,
  }));
}


  function awardPoints() {
    const pts = remainingPairs.value;
    if (state.currentPlayer === 1) state.p1 += pts;
    else state.p2 += pts;
  }

  function switchTurn() {
    state.currentPlayer = state.currentPlayer === 1 ? 2 : 1;
  }

  function startGame(newSize) {
    size.value = newSize;
    resetState();
    cards.value = makeDeck(totalCards.value);
    view.value = "game";
  }

  function restartSameSize() {
    resetState();
    cards.value = makeDeck(totalCards.value);
    view.value = "game";
  }

  function backToMenu() {
    view.value = "menu";
  }

  function onCardClick(index) {
    const c = cards.value[index];
    if (!c) return;
    if (lock.value) return;
    if (c.matched || c.flipped) return;

    c.flipped = true;

    if (state.firstPick === null) {
      state.firstPick = index;
      return;
    }

    state.secondPick = index;
    state.moves += 1;
    lock.value = true;

    const a = cards.value[state.firstPick];
    const b = cards.value[state.secondPick];
    const isMatch = a.value === b.value;

    setTimeout(() => {
      if (isMatch) {
        awardPoints();
        a.matched = true;
        b.matched = true;
        state.matchedPairs += 1;

        if (state.matchedPairs === totalPairs.value) {
          view.value = "result";
        }
        // مچ شد => همان پلیر ادامه می‌دهد
      } else {
        a.flipped = false;
        b.flipped = false;
        switchTurn();
      }

      state.firstPick = null;
      state.secondPick = null;
      lock.value = false;
    }, 650);
  }

  return {
    // reactive
    view,
    size,
    cards,
    lock,
    state,

    // computed
    totalPairs,
    remainingPairs,
    gridColsClass,
    winner,

    // actions
    startGame,
    restartSameSize,
    backToMenu,
    onCardClick,
  };
}
