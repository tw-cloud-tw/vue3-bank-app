<script setup>
defineProps({
  title: { type: String, required: true },
  mainItem: { type: Object, required: true }, // 左大卡的标题/标签/描述
  subItems: { type: Array, default: () => [] }, // 右侧小卡列表
  subtitle: { type: String, default: '' }, // 标题右侧灰字，可选
})
</script>

<template>
  <div class="card-section page-core">
    <div class="section-header">
      <span class="title">{{ title }}</span>
      <span class="header-right">
        <span v-if="subtitle" class="subtitle">{{ subtitle }}</span>
        <van-icon name="arrow" color="#999" />
      </span>
    </div>

    <div class="section-grid">
      <!-- 左大卡：上半段结构固定，底部留给插槽 -->
      <div class="card main-card">
        <div class="card-title">
          <span class="name">{{ mainItem.name }}</span>
          <span v-if="mainItem.tag" class="tag">{{ mainItem.tag }}</span>
        </div>
        <p class="desc">{{ mainItem.desc }}</p>
        <slot />
        <span v-if="mainItem.ad" class="ad-tag">【广告】</span>
      </div>

      <!-- 右小卡：完全数据驱动 -->
      <div
        v-for="item in subItems"
        :key="item.id"
        class="card sub-card"
        :class="item.theme ? `theme-${item.theme}` : ''"
      >
        <div class="card-title">
          <span class="name">{{ item.name }}</span>
          <span v-if="item.tag" class="tag">{{ item.tag }}</span>
        </div>
        <p class="desc">{{ item.desc }}</p>

        <!-- 可选利率显示，优先级高于 link -->
        <p v-if="item.rate" class="rate-line">
          <span class="rate-prefix">{{ item.ratePrefix }}</span>
          <span class="rate-value">{{ item.rate }}%</span>
        </p>
        <span v-else-if="item.link" class="link">
          {{ item.link }}
          <van-icon name="arrow" size="11" />
        </span>

        <!-- 可选配图，比如吉祥物 -->
        <img v-if="item.image" class="sub-img" :src="item.image" alt="" />
        <span v-if="item.ad" class="ad-tag">【广告】</span>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.card-section {
  margin-top: 24px; // 左右边距交给 page-core
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 4px 4px 12px;

  .header-right {
    display: flex;
    align-items: center;
    gap: 2px;
  }
  .subtitle {
    font-size: 12px;
    color: #999;
  }

  .title {
    font-size: 17px;
    font-weight: 700;
    color: #323233;
  }
}

.section-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr 1fr;
  gap: 12px;
}

.card {
  display: flex;
  flex-direction: column;
  padding: 14px;
  border-radius: 12px;
  background: radial-gradient(circle at right top, #fff3e2 0%, #fff 55%);
  box-shadow: 2px 4px 10px rgba(0, 0, 0, 0.08);
}

// 主题色：热门活动里那张绿卡
.theme-green {
  background: radial-gradient(circle at right top, #e4f7ec 0%, #fff 55%);
}

.main-card {
  grid-row: 1 / 3;
  position: relative;
}

.sub-card {
  position: relative; // 给配图定位用
}

.card-title {
  display: flex;
  align-items: center;
  gap: 6px;

  .name {
    font-size: 15px;
    font-weight: 700;
    color: #323233;
  }

  .tag {
    font-size: 10px;
    color: #e6a23c;
    border: 1px solid #e6a23c;
    border-radius: 4px;
    padding: 0 4px;
    line-height: 16px;
  }
}

.desc {
  margin-top: 6px;
  font-size: 12px;
  color: #646566;
  white-space: pre-line; // 让数据里的 \n 生效
}

.rate-line {
  margin-top: auto; // 和 .link 同一招：推到卡片底部
  display: flex;
  align-items: baseline;
  gap: 4px;
  flex-wrap: wrap;

  .rate-prefix {
    font-size: 11px;
    color: #999;
  }
  .rate-value {
    font-size: 16px;
    font-weight: 700;
    color: #f0283c;
  }
}

.link {
  margin-top: auto;
  display: flex;
  align-items: center;
  gap: 2px;
  font-size: 13px;
  color: #ff9500;
}

.sub-img {
  position: absolute;
  right: 8px;
  bottom: 22px;
  width: 56px;
}
.ad-tag {
  position: absolute;
  right: 8px;
  bottom: 6px;
  font-size: 10px;
  color: #c8c9cc;
}
</style>
