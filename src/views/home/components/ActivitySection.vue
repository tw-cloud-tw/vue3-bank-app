<script setup>
import carnivalImg from '@/assets/images/home-images/activity/carnival.webp'
import mascotImg from '@/assets/images/home-images/activity/mascot.webp'

const mainActivity = { name: '岁末嘉年华', desc: '解锁年度超值福利', ad: true }
const subActivities = [
  { id: 1, name: '支付立减金', desc: '满5元立减4元', link: '去看看', theme: 'green', image: mascotImg, ad: true },
  { id: 2, name: '天天返现', desc: '单笔满18元享随机返现', link: '去参与', ad: true },
]
</script>

<template>
  <BaseCardSection title="热门活动" :main-item="mainActivity" :sub-items="subActivities">
    <img class="activity-img" :src="carnivalImg" alt="岁末嘉年华活动图" />
  </BaseCardSection>
</template>

<style lang="scss" scoped>
.activity-img {
  width: 100%;
  margin-top: auto; // 推到左卡底部
}
</style>

626262
ff9500