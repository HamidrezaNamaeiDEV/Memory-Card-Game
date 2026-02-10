<script setup>
defineProps({
  state: { type: Object, required: true },
  remainingPairs: { type: Number, required: true },
});
</script>

<template>
  <div class="grid sm:grid-cols-3 gap-3 mb-5 text-amber-300">
    <div
      class="rounded-2xl border border-slate-800 bg-slate-900/60 p-4"
      :class="state.currentPlayer === 1 ? 'ring-2 ring-indigo-500' : ''"
    >
      <div class="text-sm ">پلیر ۱</div>
      <div class="text-2xl font-bold">{{ state.p1 }}</div>
    </div>

    <div class="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
      <div class="text-sm">وضعیت</div>
      <div class="text-base font-semibold mt-1">
        نوبت:
        <span>پلیر {{ state.currentPlayer }}</span>
      </div>
      <div class="text-sm mt-1 flex gap-3">
        <span> حرکت‌ها: {{ state.moves }}</span>
        <span> باقی‌مانده: {{ remainingPairs }} جفت</span>
      </div>
    </div>

    <div
      class="rounded-2xl border border-slate-800 bg-slate-900/60 p-4"
      :class="state.currentPlayer === 2 ? 'ring-2 ring-indigo-500' : ''"
    >
      <div class="text-sm ">پلیر ۲</div>
      <div class="text-2xl font-bold">{{ state.p2 }}</div>
    </div>
  </div>
</template>
