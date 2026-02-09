<script setup>
defineProps({
  state: { type: Object, required: true },
  winner: { type: String, required: true },
  onRestart: { type: Function, required: true },
  onMenu: { type: Function, required: true },
});
</script>

<template>
  <div class="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
    <h2 class="text-2xl font-bold">پایان بازی 🎉</h2>

    <div class="mt-4 grid sm:grid-cols-2 gap-3">
      <div class="rounded-2xl border border-slate-800 bg-slate-950/40 p-4">
        <div class="text-sm text-slate-300">پلیر ۱</div>
        <div class="text-2xl font-bold">{{ state.p1 }}</div>
      </div>

      <div class="rounded-2xl border border-slate-800 bg-slate-950/40 p-4">
        <div class="text-sm text-slate-300">پلیر ۲</div>
        <div class="text-2xl font-bold">{{ state.p2 }}</div>
      </div>
    </div>

    <div class="mt-4 text-lg">
      نتیجه:
      <span class="font-bold text-indigo-300">{{ winner }}</span>
      <span v-if="winner === 'مساوی'"> 🤝</span>
    </div>

    <div class="mt-6 flex gap-2">
      <button
        class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 transition"
        @click="onRestart"
      >
        بازی دوباره با همین اندازه
      </button>

      <button
        class="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 transition"
        @click="onMenu"
      >
        انتخاب اندازه جدید
      </button>
    </div>
  </div>
</template>
