<script setup>
defineProps({
  title: { type: String, required: true },
  rightText: { type: String, default: '' }, 
  showArrow: { type: Boolean, default: true },
})
</script>

<template>
  <header class="section-header" >
    <span class="title">{{ title }}</span>
    <span class="header-right">
      <span v-if="rightText" class="right-text">{{ rightText }}</span>
      <van-icon v-if="showArrow" name="arrow" color="#999" />
    </span>
  </header>
</template>

<style lang="scss" scoped>
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 4px 4px 12px;

  .title {
    font-size: 17px;
    font-weight: 700;
    color: #323233;
  }
  .header-right {
    display: flex;
    align-items: center;
    gap: 2px;
  }
  .right-text {
    font-size: 12px;
    color: #999;
  }
}
</style>
