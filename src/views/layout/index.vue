<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute() // 当前在哪条路由上（只读）
const router = useRouter() // 用来跳转（手动）

// tabbar 高亮哪个，跟着路由的 name 走
const active = ref(route.name)

watch(
  () => route.name,
  (val) => {
    if (val) active.value = val
  },
)

// 点 tabbar → 跳路由
function onChange(tab) {
  router.push({ name: tab })
}
</script>

<template>
  <router-view />
  <van-tabbar v-model="active" active-color="#ff9500" inactive-color="#000000" @change="onChange">
    <van-tabbar-item name="home">
      <template #icon="{ active }">
        <i class="iconfont tabbar-icon" :class="active ? 'icon-shouye-fill' : 'icon-shouye'" />
      </template>
      首页
    </van-tabbar-item>
    <van-tabbar-item name="wealth">
      <template #icon="{ active }">
        <i class="iconfont tabbar-icon" :class="active ? 'icon-caifu-fill' : 'icon-caifu'" />
      </template>
      财富
    </van-tabbar-item>
    <van-tabbar-item name="life">
      <template #icon="{ active }">
        <i class="iconfont tabbar-icon" :class="active ? 'icon-life-fill' : 'icon-life'" />
      </template>
      生活
    </van-tabbar-item>
    <van-tabbar-item name="news">
      <template #icon="{ active }">
        <i class="iconfont tabbar-icon" :class="active ? 'icon-zixun-fill' : 'icon-zixun'" />
      </template>
      资讯
    </van-tabbar-item>
    <van-tabbar-item name="user">
      <template #icon="{ active }">
        <i class="iconfont tabbar-icon" :class="active ? 'icon-my-fill' : 'icon-my'" />
      </template>
      我的
    </van-tabbar-item>
  </van-tabbar>
</template>

<style scoped>
.tabbar-icon {
  font-size: 22px;
  line-height: 1;
}
</style>
