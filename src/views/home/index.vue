<script setup>
import accountIcon from '@/assets/images/home-images/func-card/account.webp'
import transferIcon from '@/assets/images/home-images/func-card/transfer-accounts.webp'
import detailIcon from '@/assets/images/home-images/func-card/revenue-expenditure.webp'
import scanIcon from '@/assets/images/home-images/func-card/scan.webp'
import banner1 from '@/assets/images/home-images/banner/banner-1.webp'
import banner2 from '@/assets/images/home-images/banner/banner-2.webp'
import banner3 from '@/assets/images/home-images/banner/banner-3.webp'
import banner4 from '@/assets/images/home-images/banner/banner-4.webp'

const funcs = [
  { id: 1, text: '我的账户', icon: accountIcon },
  { id: 2, text: '转账', icon: transferIcon },
  { id: 3, text: '收支', icon: detailIcon },
  { id: 4, text: '扫一扫', icon: scanIcon },
]

// 服务宫格：icon 是 iconfont 的 symbol 名，交给 BaseSvgIcon 组件渲染
const services = [
  { id: 1, text: '信用卡', icon: 'xinyongqia' },
  { id: 2, text: '存款', icon: 'cunkuan' },
  { id: 3, text: '生活缴费', icon: 'shenghuojiaofei' },
  { id: 4, text: '手机充值', icon: 'shoujichongzhi' },
  { id: 5, text: '贷款', icon: 'dkw_daikuan' },
  { id: 6, text: '理财', icon: 'touzilicai' },
  { id: 7, text: '保险', icon: 'baoxian' },
  { id: 8, text: '城市服务', icon: 'a-chengshifuwupoppy' },
  { id: 9, text: '养老社区', icon: 'yanglaoshequ' },
  { id: 10, text: '全部', icon: 'quanbu' },
]

const banners = [
  { id: 1, url: banner1 },
  { id: 2, url: banner2 },
  { id: 3, url: banner3 },
  { id: 4, url: banner4 },
]

// 财富精选卡片数据
const mainProduct = { name: '青禾盈宝', tag: '基金', desc: '随时申赎，实时到账' }
const subProducts = [
  { id: 1, name: '穗穗盈', tag: '存款', desc: '起存门槛低，存期灵活选', link: '去看看' },
  { id: 2, name: '攒金罐', tag: '贵金属', desc: '1克起买，积少成多', link: '去查看' },
]

</script>

<template>
  <div class="home-container">
    <NavBar />
    <div class="bg-image"></div>

    <!-- 功能卡片 -->
    <div class="func-card page-core">
      <div v-for="func in funcs" :key="func.id" class="func-item">
        <img :src="func.icon" class="func-icon" alt="" />
        <span>{{ func.text }}</span>
      </div>
    </div>

    <!-- 服务宫格：两行五列 -->
    <div class="service-grid page-core">
      <div v-for="service in services" :key="service.id" class="service-item">
        <BaseSvgIcon :name="service.icon" />
        <span>{{ service.text }}</span>
      </div>
    </div>

    <!-- 轮播图 -->
    <van-swipe class="banner-swipe page-core" :autoplay="3000" indicator-color="#F8F7F7">
      <van-swipe-item v-for="banner in banners" :key="banner.id">
        <img :src="banner.url" class="banner-img" alt="活动推荐横幅" />
      </van-swipe-item>
    </van-swipe>

    <BaseCardSection title="财富精选" :main-item="mainProduct" :sub-items="subProducts">
      <div class="amount-block">
        <p class="amount">1万元</p>
        <p class="amount-label">每日最高累计快赎额度</p>
        <span class="btn">查看详情</span>
      </div>
    </BaseCardSection>
    <QuoteBar />
    <ActivitySection />
    <ConsumerSection />
    <footer class="copyright page-core">© 2026 tw · 前端练习作品</footer>
  </div>
</template>

<style lang="scss" scoped>
// 页面底部留出 tabbar 高度，内容不被遮挡
.home-container {
  // tabbar 50px + iPhone 底部安全区 + 一点呼吸空间
  padding-bottom: calc(50px + env(safe-area-inset-bottom) + 10px);
}

// 头部背景图
.bg-image {
  height: 200px;
  background: url('@/assets/images/home-images/home-bg.webp') no-repeat;
  background-size: cover;
}

// 功能卡片
.func-card {
  position: relative;
  margin-top: -40px; // 左右边距交给 page-core，这里只管垂直方向
  padding: 16px 0;
  background: #fff;
  border-radius: 12px;
  box-shadow: 2px 4px 12px rgba(0, 0, 0, 0.08);
  display: flex;
}

.func-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;

  .func-icon {
    width: 40px; 
    height: 40px;
  }

  span {
    margin-top: 8px;
    font-size: 13px;
    color: #323233;
  }
}

// 服务宫格：两行五列
.service-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr); // 5 列均分，改列数只动这个数
  gap: 16px 0; // 行距 16px，列距 0
  margin-top: 12px;
  padding: 16px 0;
  background: #fff;
}

.service-item {
  display: flex;
  flex-direction: column;
  align-items: center;

  span {
    margin-top: 8px;
    font-size: 12px;
    color: #323233;
  }
}

// 轮播图
.banner-swipe {
  margin-top: 12px;
  margin-bottom: 12px;
  border-radius: 12px;
  overflow: hidden;
}

.banner-img {
  width: 100%;
  height: auto; // 高度按图片原始比例自适应，完整显示不裁剪
}

// 财富精选左大卡下部分插槽样式
.amount-block {
  margin-top: auto;

  .amount {
    font-size: 26px;
    font-weight: 700;
    color: #e64545;
  }

  .amount-label {
    margin: 4px 0 10px;
    font-size: 11px;
    color: #969799;
  }

  .btn {
    display: inline-block;
    padding: 6px 16px;
    font-size: 13px;
    color: #fff;
    border-radius: 999px;
    background: linear-gradient(90deg, #ffb84d, #ff9500);
  }

  .copyright {
  padding: 16px 0 8px;
  text-align: center;
  font-size: 11px;
  color: #c8c9cc;
}

}
</style>
