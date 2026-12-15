<script setup>
const quotes = [
  { id: 1, label: '美元(USD)', value: '668.19' },
  { id: 2, label: '黄金(AU)', value: '805.40' },
]
</script>

<template>
  <div class="quote-bar page-core">
    <template v-for="(quote, index) in quotes" :key="quote.id">
      <div class="quote-item">
        <span class="label">{{ quote.label }}</span>
        <span class="value">{{ quote.value }}</span>
      </div>
      <span v-if="index < quotes.length - 1" class="divider"></span>
    </template>
  </div>
</template>

<style lang="scss" scoped>
.quote-bar {
  display: flex;
  align-items: center;
  margin-top: 24px; // 左右边距交给 page-core
  padding: 12px 16px;
  background: #fff;
  border-radius: 999px; 
  box-shadow: 2px 4px 10px rgba(0, 0, 0, 0.08);
}

.quote-item {
  flex: 1; 
  display: flex;
  justify-content: center;
  align-items: baseline;
  gap: 8px;

  .label {
    font-size: 16px;
    font-weight: 700;
    color: #9c7c4c
  }

  .value {
    font-size: 15px;
    font-weight: 600;
    color: #323233;
  }
}

.divider {
  width: 1px;
  height: 20px;
  background: #ebedf0;
}
</style>
