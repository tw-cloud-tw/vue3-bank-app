<script setup>
defineProps({
  title: { type: String, default: '汽车生活' },
  posters: { type: Array, default: () => [] }, // 左侧竖版海报轮播
  services: { type: Array, default: () => [] }, // 右侧图标列表
})
</script>

<template>
  <section class="car-life page-core">
    <header class="section-header">
      <span class="title">{{ title }}</span>
      <span class="header-right">
        <span class="more">更多</span>
        <van-icon name="arrow" color="#999" />
      </span>
    </header>

    <div class="car-body">
      <van-swipe class="car-poster" :autoplay="4000" indicator-color="#ffffff">
        <van-swipe-item v-for="p in posters" :key="p.id">
          <img :src="p.url" class="poster-img" alt="汽车活动海报" />
        </van-swipe-item>
      </van-swipe>

      <ul class="car-list">
        <li v-for="s in services" :key="s.id" class="car-item">
          <img :src="s.icon" class="item-icon" alt="" />
          <div class="item-text">
            <p class="item-name">{{ s.name }}</p>
            <p class="item-desc">{{ s.desc }}</p>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.car-life {
  margin-top: 24px;
  padding: 14px;
  border-radius: 12px;
  background: radial-gradient(circle at right top, #ffe3d0 0%, #fff 55%);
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

.car-body {
  display: flex;
  gap: 12px;
}

.car-poster {
  width: 46%;
  height: 210px; // 与右侧三行高度对齐
  border-radius: 12px;
  overflow: hidden; // 裁出圆角

  .poster-img {
    width: 100%;
    height: 100%;
    object-fit: cover; // 竖版海报填满不变形
  }
}

.car-list {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between; // 三行均匀撑满左侧高度
}

.car-item {
  display: flex;
  align-items: center;
  gap: 10px;

  .item-icon {
    width: 36px;
    height: 36px;
    flex-shrink: 0;
  }
  .item-name {
    font-size: 15px;
    font-weight: 600;
    color: #323233;
  }
  .item-desc {
    margin-top: 4px;
    font-size: 12px;
    color: #969799;
  }
}
</style>
