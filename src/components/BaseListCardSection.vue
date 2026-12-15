<script setup>
import { ref } from 'vue'

defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  items: { type: Array, required: true },
})

const disclaimer =
  '理财产品过往业绩不预示未来表现，不等于理财产品实际收益，投资须谨慎。理财非存款、产品有风险、投资须谨慎。产品乃是虚构，仅仅用来展示UI效果，非真实产品。'
const showDisclaimer = ref(false)
</script>

<template>
  <section class="list-section page-core">
    <header class="section-header">
      <span class="title">{{ title }}</span>
      <span class="header-right">
        <span v-if="subtitle" class="subtitle">{{ subtitle }}</span>
        <van-icon name="arrow" color="#999" />
      </span>
    </header>

    <ul class="list-card">
      <li
        v-for="(item, index) in items"
        :key="item.id"
        class="product-item"
        :class="{ 'has-ribbon': item.ribbon, 'has-divider': index > 0 }"
      >
        <span v-if="item.ribbon" class="corner-ribbon" :data-text="item.ribbon"></span>

        <p class="product-name">{{ item.name }}</p>

        <div class="product-body">
          <div class="rate-col">
            <p class="rate">{{ item.rate }}<span class="percent">%</span></p>
            <p class="rate-label">
              {{ item.rateLabel }}
              <van-icon v-if="item.info" name="info-o" />
            </p>
            <p v-if="item.note" class="note">{{ item.note }}</p>
          </div>
          <div class="right-col" :class="{ 'no-sub': !item.rightSub }">
            <p class="right-value">{{ item.rightValue }}</p>
            <p v-if="item.rightSub" class="right-sub">{{ item.rightSub }}</p>
          </div>
        </div>

        <div v-if="item.disclaimer" class="disclaimer" @click="showDisclaimer = true">
          <p class="disclaimer-text">{{ disclaimer }}</p>
          <van-icon name="arrow-down" class="disclaimer-arrow" />
        </div>
      </li>
    </ul>

    <DisclaimerPopup v-model:show="showDisclaimer" :text="disclaimer" />
  </section>
</template>

<style lang="scss" scoped>
.list-section {
  margin-top: 24px;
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
  .subtitle {
    font-size: 12px;
    color: #999;
  }
}

.list-card {
  margin: 0;
  padding: 0;
  list-style: none;
  background: #fff;
  border-radius: 12px;
  overflow: hidden; // 让角标沿卡片圆角裁剪
  box-shadow: 2px 4px 10px rgba(0, 0, 0, 0.08);
}

.product-item {
  position: relative;
  padding: 14px;

  &.has-divider {
    border-top: 1px solid #f2f3f5;
  }
}

// 右上角斜角标：文字来自 data-text，热销/优选通用
.corner-ribbon {
  position: absolute;
  top: 0;
  right: 0;
  width: 56px;
  height: 56px;
  overflow: hidden;
  pointer-events: none;

  &::before {
    content: attr(data-text);
    position: absolute;
    top: 9px;
    right: -17px;
    width: 76px;
    padding: 2px 0;
    text-align: center;
    font-size: 11px;
    color: #fff;
    background: linear-gradient(90deg, #ff7a45, #e60012);
    transform: rotate(45deg);
  }
}

.product-name {
  font-size: 14px;
  font-weight: 600;
  color: #323233;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  .has-ribbon & {
    padding-right: 36px; // 给角标让位
  }
}

.product-body {
  display: flex;
  margin-top: 10px;

  .rate-col,
  .right-col {
    flex: 1;
  }
  .rate {
    font-size: 22px;
    font-weight: 700;
    color: #f0283c;

    .percent {
      font-size: 14px;
    }
  }
  .rate-label {
    margin-top: 2px;
    font-size: 12px;
    color: #969799;
  }
  .note {
    margin-top: 4px;
    font-size: 10px;
    color: #c8c9cc;
  }
  .right-value {
    margin-top: 4px;
    font-size: 15px;
    font-weight: 700;
    color: #323233;
  }
  .right-sub {
    margin-top: 6px;
    font-size: 12px;
    color: #969799;
  }
  // 右列只有一行时（如“债券型”），整列垂直居中
  .right-col.no-sub {
    align-self: center;

    .right-value {
      margin-top: 0;
    }
  }
}

.disclaimer {
  margin-top: 12px;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 10px;
  border-radius: 6px;
  background: #f7f8fa;

  .disclaimer-text {
    flex: 1;
    font-size: 11px;
    color: #969799;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .disclaimer-arrow {
    color: #c8c9cc;
  }
}
</style>
