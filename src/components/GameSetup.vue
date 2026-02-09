<script setup>
defineProps({
  onStart: { type: Function, required: true },
});
</script>

<template>
  <div class="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
    <h2 class="text-xl font-semibold mb-4">اندازه بازی را انتخاب کن</h2>

    <div class="grid sm:grid-cols-3 gap-3">
      <button
        class="p-4 rounded-2xl bg-slate-800 hover:bg-slate-700 transition text-left"
        @click="onStart(4)"
      >
        <div class="text-lg font-bold">4 × 4</div>
        <div class="text-sm text-slate-300">16 کارت / 8 جفت</div>
      </button>

      <button
        class="p-4 rounded-2xl bg-slate-800 hover:bg-slate-700 transition text-left"
        @click="onStart(6)"
      >
        <div class="text-lg font-bold">6 × 6</div>
        <div class="text-sm text-slate-300">36 کارت / 18 جفت</div>
      </button>

      <button
        class="p-4 rounded-2xl bg-slate-800 hover:bg-slate-700 transition text-left"
        @click="onStart(8)"
      >
        <div class="text-lg font-bold">8 × 8</div>
        <div class="text-sm text-slate-300">64 کارت / 32 جفت</div>
      </button>
    </div>

    <div class="mt-6 text-sm text-slate-300 leading-6 ">
      <div class="font-semibold text-slate-200 mb-1">قانون امتیازدهی</div>
      هر بار که مچ کنی، به اندازه
      <span class="text-slate-100 font-semibold">تعداد جفت‌های باقی‌مانده</span>
      امتیاز می‌گیری.
    </div>
  </div>
</template>
