<script setup>
defineProps({
  title: { type: String, default: '生活缴费' },
  items: { type: Array, default: () => [] }, 
})
</script>

<template>
  <section class="utility page-core">
    <header class="section-header">
      <span class="title">{{ title }}</span>
      <span class="header-right">
        <span class="more">更多</span>
        <van-icon name="arrow" color="#999" />
      </span>
    </header>

    <ul class="utility-list">
      <li v-for="item in items" :key="item.id" class="utility-item">
        <img :src="item.icon" class="item-icon" alt="" />
        <span class="item-name">{{ item.name }}</span>
        <button type="button" class="add-btn">
          {{ item.action }}
        </button>
      </li>
    </ul>
  </section>
</template>

<style lang="scss" scoped>
.utility {
  margin-top: 24px;
  padding: 14px;
  border-radius: 12px;
  background: #fff;
  box-shadow: 2px 4px 10px rgba(0, 0, 0, 0.08);
}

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
  .more {
    font-size: 12px;
    color: #999;
  }
}

.utility-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.utility-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 18px 14px;
  border-radius: 10px;
  background: #f5f7fa; 

  .item-icon {
    width: 24px;
    height: 24px;
    flex-shrink: 0;
  }
  .item-name {
    flex: 1; // 占满中间，把按钮推到右侧
    font-size: 15px;
    font-weight: 600;
    color: #323233;
  }
  .add-btn {
    padding: 6px 16px;
    border-radius: 999px;
    border: 1px solid #c8c9cc;
    background: transparent;
    font-size: 13px;
    color: #323233;
    cursor: pointer;
  }
}
</style>
