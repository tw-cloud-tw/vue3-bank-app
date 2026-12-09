<script setup>
const entries = [
  { id: 1, title: '多彩消保', desc: '学习金融知识' },
  { id: 2, title: '投诉指南', desc: '多种投诉渠道' },
]
</script>

<template>
  <div class="consumer-section page-core">
    <template v-for="(entry, index) in entries" :key="entry.id">
      <div class="entry">
        <span class="title">{{ entry.title }}</span>
        <span class="desc">{{ entry.desc }}</span>
      </div>
      <span v-if="index < entries.length - 1" class="divider"></span>
    </template>
  </div>
</template>

<style lang="scss" scoped>
.consumer-section {
  display: flex;
  align-items: center;
  margin-top: 24px; // 左右边距交给 page-core
  padding: 16px 0 24px; 
}

.entry {
  flex: 1;
  display: flex;
  flex-direction: column; 
  align-items: center;
  gap: 6px;

  .title {
    font-size: 15px;
    font-weight: 600;
    color: #323233;
  }

  .desc {
    font-size: 12px;
    color: #969799;
  }
}

.divider {
  width: 1px;
  height: 32px; 
  background: #dcdee0;
}
</style>
