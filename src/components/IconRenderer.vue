<script setup>
import * as icons from "lucide-vue-next";

const props = defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: 56 },
});

const Icon = icons[props.name] ?? icons.HelpCircle;
</script>

<template>
  <component :is="Icon" :size="Number(size)" />
</template>
