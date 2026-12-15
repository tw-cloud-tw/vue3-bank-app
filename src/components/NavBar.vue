<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  leftIcon: { type: String, default: 'icon-version' },
  leftText: { type: String, default: '版本' },
  placeholder: { type: String, default: '支付好礼' },
  solid: { type: Boolean, default: false }, // true：纯白背景，不随滚动变化
  overlay: { type: Boolean, default: false }, // true：悬浮头图，从透明白字渐变到白底态
  leftInline: { type: Boolean, default: false }, // true：左侧图标文字横排（定位+城市）
})

// 右侧固定入口
const rightItems = [
  { icon: 'icon-kefu', text: '客服' },
  { icon: 'icon-message', text: '消息' },
]

const scrollProgress = ref(0)
const gradualChange = 100 // 渐变完成的滚动距离(px)

// 背景“白”的程度：solid 时恒为 1，否则跟着滚动进度走
const bgOpacity = computed(() => (props.solid ? 1 : scrollProgress.value))

// 从白色(255)向目标灰度插值，overlay 渐变的核心公式
const fadeGray = (target) => Math.round(255 - (255 - target) * bgOpacity.value)

// 外层图标/文字：白底态 #333；overlay 从白色渐变过来
const fgColor = computed(() => {
  if (!props.overlay) return '#333'
  const c = fadeGray(51)
  return `rgb(${c}, ${c}, ${c})`
})

// 搜索框内部图标/文字：白底态 #9c9c9c
const searchFgColor = computed(() => {
  if (!props.overlay) return '#9c9c9c'
  const c = fadeGray(156)
  return `rgb(${c}, ${c}, ${c})`
})

// 搜索框背景：白底态纯白；overlay 从全透明渐变
const searchBg = computed(() =>
  props.overlay ? `rgba(255, 255, 255, ${bgOpacity.value})` : '#ffffff',
)

// 搜索框边线：白底态 #9c9c9c；overlay 从半透明白描边渐变
const searchBorder = computed(() => {
  if (!props.overlay) return '#9c9c9c'
  const c = fadeGray(156)
  return `rgba(${c}, ${c}, ${c}, ${0.6 + 0.4 * bgOpacity.value})`
})

const updateProgress = () => {
  scrollProgress.value = Math.min(window.scrollY / gradualChange, 1)
}

onMounted(() => {
  if (props.solid) return
  updateProgress() // 刷新页面时可能停在半路，先算一次初始值
  window.addEventListener('scroll', updateProgress, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateProgress)
})
</script>

<template>
  <div
    class="nav-bar"
    :style="{ backgroundColor: `rgba(255, 255, 255, ${bgOpacity})`, color: fgColor }"
  >
    <div class="nav-header">
      <div class="icon-item" :class="{ 'icon-item--inline': leftInline }">
        <i class="iconfont" :class="leftIcon"></i>
        <span>{{ leftText }}</span>
      </div>

      <button
        type="button"
        class="search-entry"
        :style="{ borderColor: searchBorder, backgroundColor: searchBg, color: searchFgColor }"
      >
        <van-icon name="search" class="search-entry-icon" />
        <span class="search-entry-placeholder">{{ placeholder }}</span>
      </button>

      <div v-for="item in rightItems" :key="item.icon" class="icon-item">
        <i class="iconfont" :class="item.icon"></i>
        <span>{{ item.text }}</span>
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
    border-radius: 999px;
    cursor: pointer;
    border: 1px solid transparent; // 宽度样式在这，颜色由内联绑定控制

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

    // 横向模式：定位+城市，按设计稿左侧比例放大
    &.icon-item--inline {
      flex-direction: row;
      gap: 4px;

      .iconfont {
        font-size: 26px; 
      }

      span {
        font-size: 14px; 
      }
    }
  }
}
</style>
