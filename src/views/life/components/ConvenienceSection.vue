<script setup>
defineProps({
  title: { type: String, default: '便民服务' },
  items: { type: Array, default: () => [] }
})
</script>

<template>
  <section class="convenience page-core">
    <header class="section-header">
      <span class="title">{{ title }}</span>
      <span class="header-right">
        <span class="more">更多</span>
        <van-icon name="arrow" color="#999" />
      </span>
    </header>

    <div class="conv-grid">
      <div v-for="item in items" :key="item.id" class="conv-card">
        <p class="card-name">{{ item.name }}</p>
        <p class="card-desc">{{ item.desc }}</p>
        <button type="button" class="action-btn" >
          {{ item.action }}
        </button>
        <img :src="item.image" class="card-watermark" alt="" />
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.convenience {
  margin-top: 24px;
  padding: 14px;
  border-radius: 12px;
  background: radial-gradient(circle at left top, #cfe3ff 0%, #f4f9ff 45%, #fff 100%);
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

.conv-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.conv-card {
  position: relative;
  overflow: hidden; 
  display: flex;
  flex-direction: column;
  padding: 14px;
  border-radius: 10px;
  background: #fff;

  .card-name {
    font-size: 15px;
    font-weight: 700;
    color: #323233;
  }
  .card-desc {
    margin-top: 6px;
    font-size: 12px;
    color: #969799;
  }
  .action-btn {
    margin-top: 12px;
    align-self: flex-start; // 按钮按内容宽度，不拉满
    padding: 5px 14px;
    border-radius: 999px;
    border: 1px solid #c8c9cc;
    background: transparent;
    font-size: 12px;
    color: #323233;
    cursor: pointer;
  }
  .card-watermark {
    position: absolute;
    right: 6px;
    bottom: 6px;
    width: 56px;
    opacity: 0.18; // 淡化成背景水印
    pointer-events: none; // 不挡按钮点击
  }
}
</style>
