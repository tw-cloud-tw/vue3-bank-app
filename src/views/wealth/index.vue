<script setup>
import ProductCard from './components/ProductCard.vue'
import CashZoneSection from './components/CashZoneSection.vue'
import SteadyGrowthSection from './components/SteadyGrowthSection.vue'
import YieldAdvanceSection from './components/YieldAdvanceSection.vue'
import HotDepositSection from './components/HotDepositSection.vue'

import { useRouter } from 'vue-router'

const router = useRouter()

const hour = new Date().getHours()
const greeting = hour < 12 ? '早上好' : hour < 18 ? '下午好' : '晚上好'

const goLogin = () => {
  router.push({ name: 'login' })
}

// 财富分类
const categoryList = [
  { id: 1, text: '存款', icon: 'cunkuan' },
  { id: 2, text: '理财', icon: 'touzilicai' },
  { id: 3, text: '基金', icon: 'jijin' },
  { id: 4, text: '保险', icon: 'baoxian' },
  { id: 5, text: '贵金属', icon: 'guijinshu' },
  { id: 6, text: '外汇', icon: 'waihui' },
  { id: 7, text: '债券', icon: 'quanzhaiquan' },
  { id: 8, text: '风险评估', icon: 'fengxianpingu' },
  { id: 9, text: '个人养老金', icon: 'daijiaoyanglaojin' },
  { id: 10, text: '全部', icon: 'quanbu' },
]
</script>

<template>
  <div class="wealth-container">
    <NavBar solid left-icon="icon-saoyisao" left-text="扫一扫" placeholder="存款证明" />

    <!-- 问候卡片 -->
    <div class="greeting-card page-core">
      <p class="greeting-text">{{ greeting }}，点击查看持仓</p>
      <button type="button" class="login-btn" @click="goLogin">登录</button>
    </div>

    <!-- 财富分类宫格 -->
    <BaseIconGrid class="category-grid page-core" :items="categoryList" />

    <!-- 产品卡片 -->
    <ProductCard class="wealth-product page-core" />

    <!-- 活钱专区 -->
    <CashZoneSection />

    <!-- 稳健增长 -->
    <SteadyGrowthSection />

    <!-- 收益进阶 -->
    <YieldAdvanceSection />

    <!-- 热门存款 -->
    <HotDepositSection />

    <!-- 回到顶部：滚动超过 300px 才出现 -->
    <van-back-top
      :offset="300"
      :bottom="80"
      :style="{ '--van-back-top-background': 'rgba(0, 0, 0, 0.45)' }"
    >
      <van-icon name="back-top" size="24" />
    </van-back-top>
  </div>
</template>

<style lang="scss" scoped>
.wealth-container {
  padding-top: 60px;
  padding-bottom: calc(50px + env(safe-area-inset-bottom) + 10px);
}

// 问候卡片
.greeting-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 12px;
  padding: 48px 24px;
  border-radius: 16px;
  background: radial-gradient(ellipse 40% 120% at 50% 30%, #fdeecd 0%, #fdeecd 20%, #f5ddb7 100%);
  box-shadow: 2px 4px 10px rgba(0, 0, 0, 0.08);

  .greeting-text {
    font-size: 20px;
    font-weight: 700;
    color: #7b3418;
  }

  .login-btn {
    flex-shrink: 0; // 空间不够时也不压缩按钮
    padding: 6px 24px;
    font-size: 15px;
    color: #7b3418;
    border: 1px solid #7b3418;
    border-radius: 999px;
  }
}

// 财富分类宫格
.category-grid {
  margin-top: 24px;
}

.wealth-product {
  margin-top: 24px;
}
</style>
