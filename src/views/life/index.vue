<template>
    <div class="life-container">
       <NavBar overlay left-icon="icon-positioning" left-text="中国" placeholder="本地优惠" left-inline />

        <div class="bg-image"></div>
    </div>
</template>

<style lang="scss" scoped>
.life-container {
  padding-bottom: calc(50px + env(safe-area-inset-bottom) + 10px);
  height:1000px
}

.bg-image {
  height: 200px;
  background: url('@/assets/images/life-images/life-bg.webp') no-repeat;
  background-size: cover;
}
</style>
