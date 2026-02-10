<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import CardItem from "./CardItem.vue";

const props = defineProps({
  cards: { type: Array, required: true },
  onCardClick: { type: Function, required: true },
  size: { type: Number, required: true },
});

const boardMaxWClass = computed(() => {
  if (props.size === 4) return "max-w-[760px] xl:max-w-[900px]";
  if (props.size === 6) return "max-w-[980px] 2xl:max-w-[1150px]";
  return "max-w-[1200px] 2xl:max-w-[1400px]";
});

const gapClass = computed(() => {
  if (props.size === 4) return "gap-3";
  if (props.size === 6) return "gap-2";
  return "gap-1.5";
});

// --- Fit board to viewport ---
const wrapRef = ref(null);
const cellPx = ref(96);

const gapPx = computed(() => {
  if (props.size === 4) return 12; // gap-3
  if (props.size === 6) return 8;  // gap-2
  return 6;                        // gap-1.5
});

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function recalcCell() {
  const el = wrapRef.value;
  if (!el) return;

  const cols = props.size;
  const g = gapPx.value;

  const w = el.clientWidth;
  const top = el.getBoundingClientRect().top;
  const hAvail = window.innerHeight - top - 16;

  const byWidth = (w - g * (cols - 1)) / cols;
  const byHeight = (hAvail - g * (cols - 1)) / cols;

  cellPx.value = Math.floor(clamp(Math.min(byWidth, byHeight), 36, 160));
}

onMounted(() => {
  recalcCell();
  window.addEventListener("resize", recalcCell, { passive: true });
});
onBeforeUnmount(() => window.removeEventListener("resize", recalcCell));

const gridStyle = computed(() => {
  const n = props.size;
  const px = `${cellPx.value}px`;
  return { gridTemplateColumns: `repeat(${n}, ${px})`, gridAutoRows: px };
});
</script>

<template>
  <div ref="wrapRef" class="w-full mx-auto px-4" :class="boardMaxWClass">
    <div class="grid select-none justify-center" :class="[gapClass]" :style="gridStyle">
      <button
        v-for="(c, idx) in cards"
        :key="c.id"
        class="rounded-xl sm:rounded-2xl border border-slate-800 bg-transparent
               hover:bg-slate-800/10 transition relative overflow-hidden"
        @click="onCardClick(idx)"
      >
        <CardItem :card="c" :cell="cellPx" />
      </button>
    </div>
  </div>
</template>
