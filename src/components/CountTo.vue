<template>
  <div>{{ d.number }}</div>
</template>

<script setup>
import { reactive, watch } from "vue";
import gsap from "gsap";
import { valueEquals } from "element-plus";

const props = defineProps({
  value: {
    type: Number,
    default: 0,
    format: function(value) {
      if (typeof value === "number") {
        return value.toFixed(0);
      }

      if (typeof value === "float") {
        return value.toFixed(2);
      }
    }
  }
});

const d = reactive({
  number: 0
});

function AnimateToValue() {
  gsap.to(d, {
    number: props.value,
    duration: 1.5
  });
}

AnimateToValue();

watch(
  () => props.value,
  () => {
    AnimateToValue();
  }
);
</script>