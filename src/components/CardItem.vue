<script setup>
import { computed } from "vue";
import IconRenderer from "./IconRenderer.vue";
import { iconTheme } from "../utils/iconTheme";

const props = defineProps({
  card: { type: Object, required: true },
});

const isFlipped = computed(() => props.card.flipped || props.card.matched);
const theme = computed(() => iconTheme(String(props.card.value)));

const styleVars = computed(() => ({
  "--t-light1": theme.value.light1,
  "--t-light2": theme.value.light2,
  "--t-dark1": theme.value.dark1,
  "--t-dark2": theme.value.dark2,
  "--t-accent": theme.value.accent,
}));
</script>

<template>
  <div class="flip-card" :style="styleVars">
    <div class="flip-card-inner" :class="{ flipped: isFlipped }">
      <!-- FRONT -->
      <div class="flip-card-front" :class="{ matched: card.matched }">
        <div class="front-badge"></div>
        <p class="title">MEMORY</p>
        <p class="subtitle">Tap</p>
      </div>

      <!-- BACK -->
      <div class="flip-card-back" :class="{ matched: card.matched }">
        <div class="icon-wrap">
          <IconRenderer :name="card.value" :size="40" class="icon" />
        </div>
        <p v-if="card.matched" class="matched-text">Matched</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.flip-card {
  width: 100%;
  height: 100%;
  perspective: 1100px;
  font-family: sans-serif;
}

.flip-card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.55s cubic-bezier(.2,.8,.2,1);
}

.flip-card-inner.flipped {
  transform: rotateY(180deg);
}

.flip-card-front,
.flip-card-back {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;

  border-radius: 1rem;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;

  box-shadow: 0 10px 20px rgba(0,0,0,0.22);
  overflow: hidden;
}


.flip-card-front {
  border: 1px solid rgba(255, 127, 80, 0.55);
  background: linear-gradient(
    120deg,
    bisque 60%,
    rgb(255, 231, 222) 88%,
    rgb(255, 211, 195) 40%,
    rgba(255, 127, 80, 0.55) 48%
  );
  color: #ff7f50;
}


.flip-card-back {
  transform: rotateY(180deg);

  border: 1px solid rgba(255,255,255,0.22);
  background: linear-gradient(120deg, var(--t-dark2) 15%, var(--t-dark1) 88%, #ffffff12 100%);
  color: white;
}

.title {
  font-size: 0.9rem;
  font-weight: 900;
  margin: 0;
  letter-spacing: 0.6px;
}

.subtitle {
  margin: 0;
  opacity: 0.9;
  font-size: 0.75rem;
}

.front-badge {
  width: 32px;
  height: 32px;
  border-radius: 16px;
  border: 1px solid rgba(255, 127, 80, 0.35);
  background: rgba(255,255,255,0.25);
  box-shadow: inset 0 0 0 2px rgba(255,255,255,0.14);
}

.icon-wrap {
  width: 52px;
  height: 52px;
  border-radius: 22px;
  background: rgba(255,255,255,0.12);
  border: 1px solid rgba(255,255,255,0.18);
  display: grid;
  place-items: center;
}


.icon {
  color: var(--t-light2);
  filter: drop-shadow(0 10px 10px rgba(0,0,0,0.25));
}

.matched-text {
  margin: 0;
  font-size: 0.8rem;
  opacity: 0.95;
}


.flip-card-front.matched,
.flip-card-back.matched {
  border-color: rgba(52, 211, 153, 0.85);
  box-shadow: 0 12px 26px rgba(16, 185, 129, 0.22);
}
</style>
