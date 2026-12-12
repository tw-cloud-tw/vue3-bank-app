<script setup>
import { ref, computed } from 'vue'

const products = [
  {
    id: 1,
    tab: '日日悦享',
    name: '青禾理财青禾安心·天天利同业存单及七天通知存款',
    rate: {
      value: '1.72',
      label: '成立以来年化',
      note: '2024/01/26-2026/12/08',
    },
    risk: '低风险',
    holding: '最低持有1天',
  },
  {
    id: 2,
    tab: '低波稳健',
    name: '青禾稳盈·90天持有纯债理财产品',
    rate: { value: '2.30', label: '近一年年化', note: '2025/11/17-2026/12/09' },
    risk: '中低风险',
    holding: '最低持有90天',
  },
  {
    id: 3,
    tab: '业绩优选',
    name: '青禾优选·稳健增益混合类理财产品',
    rate: { value: '3.12', label: '近一年涨跌幅', note: '2025/06/30-2026/12/09' },
    risk: '中风险',
    holding: '最低持有1年',
  },
]

const activeIndex = ref(0)
const current = computed(() => products[activeIndex.value])

const disclaimer =
  '理财产品过往业绩不预示未来表现，不等于理财产品实际收益，投资须谨慎。理财非存款、产品有风险、投资须谨慎。产品由青禾理财发行与管理，青禾银行作为代销机构不承担产品的投资和兑付责任。'
const showDisclaimer = ref(false)
</script>

<template>
  <div class="product-card">
    <div class="segmented">
      <button
        v-for="(product, index) in products"
        :key="product.id"
        type="button"
        class="segment"
        :class="{ active: index === activeIndex }"
        @click="activeIndex = index"
      >
        {{ product.tab }}
      </button>
    </div>

    <div>
      <p class="product-name">{{ current.name }}</p>
      <div class="chip-row">
        <span class="chip chip-risk">{{ current.risk }}</span>
        <span class="chip chip-holding">{{ current.holding }}</span>
      </div>

      <div class="main-row">
        <div class="rate-block">
          <p class="rate-value">{{ current.rate.value }}<span class="rate-unit">%</span></p>
          <p class="rate-label">
            {{ current.rate.label }}
            <van-icon name="info-o" class="info-icon" />
          </p>
          <p class="rate-note">{{ current.rate.note }}</p>
        </div>

        <button type="button" class="buy-btn">立即购买</button>
      </div>
    </div>

    <!-- 说明文字：固定两行，点击弹窗看全文 -->
    <div class="disclaimer-wrap" @click="showDisclaimer = true">
      <p class="disclaimer">{{ disclaimer }}</p>
      <van-icon name="arrow-down" class="disclaimer-toggle" />
    </div>

    <p class="ad-tag">【广告】</p>

    <!-- 完整说明弹窗：居中，挂到body避免被卡片overflow裁剪 -->
    <van-popup v-model:show="showDisclaimer" teleport="body" class="disclaimer-popup">
      <div class="popup-content">
        <h3 class="popup-title">温馨提示</h3>
        <p class="popup-text">{{ disclaimer }}</p>
      </div>
      <button type="button" class="popup-confirm" @click="showDisclaimer = false">关闭</button>
    </van-popup>
  </div>
</template>

<style lang="scss" scoped>
.product-card {
  padding: 16px 16px 8px;
  border-radius: 16px;
  background-color: #fff;
  background-image: radial-gradient(
    circle 120px at 100% 0%,
    rgba(255, 149, 0, 0.12),
    transparent 70%
  );
  box-shadow: 2px 4px 10px rgba(0, 0, 0, 0.08);
}

// ---------- 分段控制器 ----------
.segmented {
  display: flex;
  padding: 3px;
  border-radius: 999px;
  background: #f7f8fa;

  .segment {
    flex: 1;
    height: 30px;
    font-size: 13px;
    color: #969799;
    border-radius: 999px;
    transition:
      color 0.25s,
      background-color 0.25s,
      box-shadow 0.25s;

    &.active {
      font-weight: 600;
      color: #ff9500;
      background: #fff;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
    }
  }
}

// ---------- 产品信息 ----------
.product-name {
  margin-top: 14px;
  font-size: 15px;
  font-weight: 600;
  color: #323233;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.chip-row {
  display: flex;
  gap: 6px;
  margin-top: 8px;

  .chip {
    padding: 2px 8px;
    font-size: 11px;
    border-radius: 4px;
  }

  .chip-risk {
    color: #ff9500;
    background: #fff3e0;
  }

  .chip-holding {
    color: #646566;
    background: #f7f8fa;
  }
}

.main-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 12px;
}

.rate-block {
  min-width: 0; // 允许在 flex 里收缩，日期不挤破布局
}

.rate-value {
  font-size: 30px;
  font-weight: 700;
  line-height: 1.1;
  color: #ff9500;
  font-variant-numeric: tabular-nums; // 等宽数字，切换产品时数字不跳动

  .rate-unit {
    margin-left: 2px;
    font-size: 16px;
  }
}

.rate-label {
  margin-top: 2px;
  font-size: 12px;
  color: #969799;

  .info-icon {
    font-size: 12px;
    vertical-align: -2px;
  }
}

.rate-note {
  margin-top: 2px;
  font-size: 10px;
  color: #c8c9cc;
}

.buy-btn {
  flex-shrink: 0;
  height: 36px;
  padding: 0 22px;
  font-size: 14px;
  font-weight: 600;
  color: #fff;
  border-radius: 10px;
  background: linear-gradient(135deg, #ffb84d, #ff9500);
  box-shadow: 0 4px 10px rgba(255, 149, 0, 0.3);
}

.disclaimer-wrap {
  position: relative;
  margin-top: 14px;
  padding: 10px 20px 0 0;
  border-top: 1px solid #f2f3f5;
  cursor: pointer;

  .disclaimer {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2; // 永远只显示两行，全文交给弹窗
    overflow: hidden;
    font-size: 10px;
    line-height: 1.6;
    color: #c8c9cc;
  }

  .disclaimer-toggle {
    position: absolute;
    top: 12px;
    right: 0;
    padding: 0 2px;
    font-size: 12px;
    color: #c8c9cc;
    background: #fff; // 盖住被省略的文字末端
  }
}

.ad-tag {
  margin-top: 4px;
  font-size: 10px;
  color: #c8c9cc;
  text-align: right;
}

// ---------- 说明弹窗 ----------
.disclaimer-popup {
  width: calc(100vw - 2 * var(--page-gutter));
  overflow: hidden;
  border-radius: 16px;
}

.popup-content {
  max-height: 60vh;
  overflow-y: auto;
  padding: 26px 16px 24px;
}

.popup-title {
  font-size: 16px;
  font-weight: 700;
  color: #323233;
  text-align: center;
}

.popup-text {
  margin-top: 24px;
  font-size: 14px;
  line-height: 22px;
  color: #646566;
  text-align: justify;
}

.popup-confirm {
  display: block;
  width: 100%;
  height: 46px;
  font-size: 16px;
  font-weight: 700;
  color: #ff9500;
  border-top: 1px solid #ebedf0;
}
</style>
