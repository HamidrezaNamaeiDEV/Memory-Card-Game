<template>
  <div class="min-h-screen  bg-slate-950 text-slate-100">
    <div class="max-w-6xl mx-auto px-4 py-8">
      <div class="flex items-center justify-between gap-4">
        <h1 class="text-2xl font-game sm:text-6xl font-bold mx-auto tracking-widest text-cyan-400">بازی حافظه کارتی</h1>

        <div class="flex gap-2">
          <button
            v-if="view !== 'menu'"
            class="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 transition"
            @click="backToMenu"
          >
            منو
          </button>

          <button
            v-if="view === 'game'"
            class="px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 transition"
            @click="restartSameSize"
          >
            شروع مجدد
          </button>
        </div>
      </div>

      <div v-if="view === 'menu'" class="mt-10">
        <GameSetup :onStart="startGame" />
      </div>

      <div v-else-if="view === 'game'" class="mt-8">
        <ScoreBoard :state="state" :remainingPairs="remainingPairs" />

        <GameBoard
          :cards="cards"
          :gridColsClass="gridColsClass"
          :onCardClick="onCardClick"
          :size="size"        
        />
      </div>

      <div v-else class="mt-10">
        <GameResult
          :state="state"
          :winner="winner"
          :onRestart="restartSameSize"
          :onMenu="backToMenu"
        />
      </div>

    </div>
  </div>
</template>

<script setup>
import { useMemoryGame } from "./composables/useMemoryGame";

import GameSetup from "./components/GameSetup.vue";
import ScoreBoard from "./components/ScoreBoard.vue";
import GameBoard from "./components/GameBoard.vue";
import GameResult from "./components/GameResult.vue";

const {
  view,
  size,        
  cards,
  state,
  remainingPairs,
  gridColsClass,
  winner,
  startGame,
  restartSameSize,
  backToMenu,
  onCardClick,
} = useMemoryGame();
</script>
