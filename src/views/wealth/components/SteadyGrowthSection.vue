span<script setup>
import { ref } from 'vue'

const products = [
  {
    id: 1,
    name: '青禾理财“青禾匠心·灵动”7天同业存单及存款增强人民币理财产品',
    rate: '1.74',
    period: '2023/05/04-2026/12/11',
    hold: '最低持有7天',
    buyInfo: '1.00元起购 | 中低风险',
    hot: true,
  },
  {
    id: 2,
    name: '青禾理财青禾安心·灵动30天理财产品第6期',
    rate: '2.05',
    period: '2026/07/01-2026/12/11',
    hold: '最低持有30天',
    buyInfo: '1.00元起购 | 中低风险',
    hot: false,
  },
]

const disclaimer =
  '理财产品过往业绩不预示未来表现，不等于理财产品实际收益，投资须谨慎。理财非存款、产品有风险、投资须谨慎。产品乃是虚构，仅仅用来展示UI效果，非真实产品。'

const showDisclaimer = ref(false)
</script>

<template>
  <section class="steady-growth page-core">
    <header class="section-header">
      <span class="title">稳健增长</span>
      <span class="header-right">
        <span class="subtitle">中-低风险 稳健理财</span>
        <van-icon name="arrow" color="#999" />
      </span>
    </header>

    <ul class="growth-card">
      <li
        v-for="(item, index) in products"
        :key="item.id"
        class="product-item"
        :class="{ 'is-hot': item.hot, 'has-divider': index > 0 }"
      >
        <span v-if="item.hot" class="hot-ribbon"></span>

        <p class="product-name">{{ item.name }}</p>

        <div class="product-body">
          <div class="rate-col">
            <p class="rate">{{ item.rate }}<span class="percent">%</span></p>
            <p class="rate-label">成立以来年化 <van-icon name="info-o" /></p>
            <p class="period">{{ item.period }}</p>
          </div>
          <div class="hold-col">
            <p class="hold">{{ item.hold }}</p>
            <p class="buy-info">{{ item.buyInfo }}</p>
          </div>
        </div>

        <div class="disclaimer" @click="showDisclaimer = true">
          <p class="disclaimer-text">{{ disclaimer }}</p>
          <van-icon name="arrow-down" class="disclaimer-arrow" />
        </div>
      </li>
    </ul>

    <!-- 说明弹窗 -->
    <DisclaimerPopup v-model:show="showDisclaimer" :text="disclaimer" />
  </section>
</template>

<style lang="scss" scoped>
.steady-growth {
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

.growth-card {
  margin: 0;
  padding: 0;
  list-style: none;
  background: #fff;
  border-radius: 12px;
  overflow: hidden; // 让“热销”角标沿卡片圆角裁剪
  box-shadow: 2px 4px 10px rgba(0, 0, 0, 0.08);
}

.product-item {
  position: relative;
  padding: 14px;

  &.has-divider {
    border-top: 1px solid #f2f3f5;
  }
}

// 右上角“热销”斜角标：小容器 overflow hidden + 旋转色条
.hot-ribbon {
  position: absolute;
  top: 0;
  right: 0;
  width: 56px;
  height: 56px;
  overflow: hidden;
  pointer-events: none;

  &::before {
    content: '热销';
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

  .is-hot & {
    padding-right: 36px; // 给角标让位
  }
}

.product-body {
  display: flex;
  margin-top: 10px;

  .rate-col,
  .hold-col {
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
  .period {
    margin-top: 4px;
    font-size: 10px;
    color: #c8c9cc;
  }
  .hold {
    margin-top: 4px;
    font-size: 15px;
    font-weight: 700;
    color: #323233;
  }
  .buy-info {
    margin-top: 6px;
    font-size: 12px;
    color: #969799;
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
    transition: transform 0.2s;
  }
}
</style>
