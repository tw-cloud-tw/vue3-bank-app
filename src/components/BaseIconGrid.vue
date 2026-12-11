<script setup>
defineProps({
  items: { type: Array, required: true },
  columns: { type: Number, default: 5 },
})
</script>

<template>
  <div class="icon-grid" :style="{ gridTemplateColumns: `repeat(${columns}, 1fr)` }">
    <div v-for="item in items" :key="item.id" class="icon-grid-item">
      <BaseSvgIcon :name="item.icon" :size="30" />
      <span class="icon-grid-label">{{ item.text }}</span>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.icon-grid {
  display: grid;
  row-gap: 20px;

  .icon-grid-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
  }

  .icon-grid-label {
    font-size: 13px;
    font-weight: 500;
    color: #323233;
    white-space: nowrap; 
  }
}
</style>
