<script setup>
defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: 28 }, 
})
</script>

<template>
  <svg
    class="svg-icon"
    aria-hidden="true"
    :style="{ width: `${size}px`, height: `${size}px` }"
  >
    <use :href="`#icon-${name}`" />
  </svg>
</template>

<style scoped>
.svg-icon {
  display: block; /* 消除 inline 元素的基线缝隙 */
}
</style>