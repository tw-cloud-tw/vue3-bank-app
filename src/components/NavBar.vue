<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const scrollProgress = ref(0)
const gradualChange = 100

const updateProgress = () => {
  scrollProgress.value = Math.min(window.scrollY / gradualChange, 1)
}

onMounted(() => {
  updateProgress() // 刷新页面时可能停在半路，先算一次初始值
  window.addEventListener('scroll', updateProgress, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateProgress)
})
</script>

<template>
  <div class="nav-bar" :style="{ backgroundColor: `rgba(255, 255, 255, ${scrollProgress})` }">
    <div class="nav-header">
      <div class="icon-item">
        <i class="iconfont icon-version"></i>
        <span>版本</span>
      </div>

      <button
        type="button"
        class="search-entry"
        :style="{ borderColor: `rgba(0, 0, 0, ${0.1 * scrollProgress})` }"
      >
        <van-icon name="search" class="search-entry-icon" />
        <span class="search-entry-placeholder">支付好礼</span>
      </button>

      <div class="icon-item">
        <i class="iconfont icon-kefu"></i>
        <span>客服</span>
      </div>
      <div class="icon-item">
        <i class="iconfont icon-message"></i>
        <span>消息</span>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.nav-bar {
  z-index: 10;
  width: 100%;
  position: fixed;
  top: 0;
  padding: 10px 0;
  background: transparent;
  .nav-header {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 var(--page-gutter);
  }
  .search-entry {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    height: 36px;
    padding: 0 14px;
    background-color: #ffffff;
    border-radius: 999px;
    cursor: pointer;
    border: 1px solid transparent;

    .search-entry-icon {
      font-size: 16px;
    }

    .search-entry-placeholder {
      margin-left: 6px;
      font-size: 13px;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis; // 热词太长时省略，不撑破胶囊
    }
  }

  .icon-item {
    flex-shrink: 0; // 空间不够时也不许压缩我
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 0 2px;
    .iconfont {
      font-size: 20px;
    }

    span {
      font-size: 10px;
    }
  }
}
</style>
