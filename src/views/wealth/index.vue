<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const hour = new Date().getHours()
const greeting = hour < 12 ? '早上好' : hour < 18 ? '下午好' : '晚上好'

const goLogin = () => {
  router.push({ name: 'login' })
}
</script>

<template>
  <div class="wealth-container">
    <NavBar solid left-icon="icon-saoyisao" left-text="扫一扫" placeholder="存款证明" />

    <!-- 问候卡片 -->
    <div class="greeting-card page-core">
      <p class="greeting-text">{{ greeting }}，点击查看持仓</p>
      <button type="button" class="login-btn" @click="goLogin">登录</button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.wealth-container {
  padding-top: 60px; 
  padding-bottom: calc(50px + env(safe-area-inset-bottom) + 10px); 
}

.greeting-card {
  display: flex;
  align-items: center; 
  justify-content: space-between; 
  gap: 12px; 
  margin-top: 12px;
  padding: 48px 24px; 
  border-radius: 16px;
  background: radial-gradient(
    ellipse 40% 120% at 50% 30%,
    #fdeecd 0%,
    #fdeecd 20%,
    #f5ddb7 100%
  );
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
</style>
