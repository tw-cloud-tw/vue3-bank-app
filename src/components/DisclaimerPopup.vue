<script setup>
defineProps({
  text: { type: String, required: true },
})
const show = defineModel('show', { type: Boolean, default: false })
</script>

<template>
  <van-popup v-model:show="show" teleport="body" class="disclaimer-popup">
    <div class="popup-content">
      <h3 class="popup-title">温馨提示</h3>
      <p class="popup-text">{{ text }}</p>
    </div>
    <button type="button" class="popup-confirm" @click="show = false">关闭</button>
  </van-popup>
</template>

<style lang="scss" scoped>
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
