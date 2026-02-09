<script setup>
import { computed } from "vue";
import CardItem from "./CardItem.vue";

const props = defineProps({
  cards: { type: Array, required: true },
  gridColsClass: { type: String, required: true },
  onCardClick: { type: Function, required: true },
  size: { type: Number, required: true }, 
});

const boardMaxWClass = computed(() => {
  
  if (props.size === 4) return "max-w-[760px] xl:max-w-[900px]";
  if (props.size === 6) return "max-w-[980px] 2xl:max-w-[1150px]";
  return "max-w-[1200px] 2xl:max-w-[1400px]"; // 8×8
});

const gapClass = computed(() => {
  
  if (props.size === 4) return "gap-3";
  if (props.size === 6) return "gap-2";
  return "gap-1.5";
});

const aspectClass = computed(() => {

  return props.size >= 6 ? "aspect-[2/3]" : "aspect-[5/7]";
});
</script>

<template>
  <div class="w-full mx-auto px-4" :class="boardMaxWClass">
    <div class="grid select-none" :class="[gridColsClass, gapClass]">
      <button
        v-for="(c, idx) in cards"
        :key="c.id"
        class="rounded-xl sm:rounded-2xl border border-slate-800 bg-transparent
               hover:bg-slate-800/10 transition relative overflow-hidden"
        :class="aspectClass"
        @click="onCardClick(idx)"
      >
        <CardItem :card="c" />
      </button>
    </div>
  </div>
</template>
