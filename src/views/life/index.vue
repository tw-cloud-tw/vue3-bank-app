<script setup>
import CarLifeSection from './components/CarLifeSection.vue'
import UtilityPaymentSection from './components/UtilityPaymentSection.vue'
import ConvenienceSection from './components/ConvenienceSection.vue'

import banner1 from '@/assets/images/life-images/banner/banner-1.webp'
import banner2 from '@/assets/images/life-images/banner/banner-2.webp'
import banner3 from '@/assets/images/life-images/banner/banner-3.webp'
import banner4 from '@/assets/images/life-images/banner/banner-4.webp'
import carPoster1 from '@/assets/images/life-images/car/car-1.webp'
import carPoster2 from '@/assets/images/life-images/car/car-2.webp'
import carPoster3 from '@/assets/images/life-images/car/car-3.webp'

import iconFenqi from '@/assets/images/life-images/car/icon-fenqi.png'
import iconXuanche from '@/assets/images/life-images/car/icon-xuanche.png'
import iconYouhui from '@/assets/images/life-images/car/icon-youhui.png'

import iconDianfei from '@/assets/images/life-images/utility/icon-dianfei.png'
import iconShuifei from '@/assets/images/life-images/utility/icon-shuifei.png'
import iconRanqifei from '@/assets/images/life-images/utility/icon-ranqifei.png'

import imgShebao from '@/assets/images/life-images/convenience/shebao.png'
import imgYibao from '@/assets/images/life-images/convenience/yibao.png'
import imgGjj from '@/assets/images/life-images/convenience/gongjijin.png'
import imgXinyong from '@/assets/images/life-images/convenience/xinyong.png'

const banners = [
  { id: 1, url: banner1 },
  { id: 2, url: banner2 },
  { id: 3, url: banner3 },
  { id: 4, url: banner4 },
]

const lifeServices = [
  { id: 1, text: '饭票', icon: 'meal-ticket' },
  { id: 2, text: '校园卡充值', icon: 'xiaoyuanqiachongzhi' },
  { id: 3, text: '电影票', icon: 'movie-ticket' },
  { id: 4, text: '出行', icon: 'travel' },
  { id: 5, text: '积分', icon: 'jifen' },
  { id: 6, text: '便民服务', icon: 'Convenience-Services' },
  { id: 7, text: '医保卡', icon: 'yibaoka' },
  { id: 8, text: '生活缴费', icon: 'shenghuojiaofei' },
  { id: 9, text: '手机充值', icon: 'shoujichongzhi' },
  { id: 10, text: '更多', icon: 'quanbu' },
]

const carPosters = [
  { id: 1, url: carPoster1 },
  { id: 2, url: carPoster2 },
  { id: 3, url: carPoster3 },
]

const carServices = [
  { id: 1, icon: iconFenqi, name: '购车分期', desc: '至高150万' },
  { id: 2, icon: iconXuanche, name: '选新车', desc: '汇聚热门品牌' },
  { id: 3, icon: iconYouhui, name: '购车优惠', desc: '最高2000元' },
]

const utilityItems = [
  { id: 1, icon: iconDianfei, name: '电费', action: '去添加' },
  { id: 2, icon: iconShuifei, name: '水费', action: '去添加' },
  { id: 3, icon: iconRanqifei, name: '燃气费', action: '去添加' },
]

const convenienceItems = [
  { id: 1, name: '社保', desc: '信息查询 | 社保缴纳', action: '去查询', image: imgShebao },
  { id: 2, name: '医保', desc: '余额查询 | 医保支付', action: '刷医保', image: imgYibao },
  { id: 3, name: '住房公积金', desc: '信息查询 | 业务办理', action: '查余额', image: imgGjj },
  { id: 4, name: '个人信用报告', desc: '线上查阅 | 下载保存', action: '去查询', image: imgXinyong },
]
</script>

<template>
  <div class="life-container">
    <NavBar left-icon="icon-positioning" left-text="长沙市" left-inline />

    <van-swipe class="banner-swipe page-core" :autoplay="3000" indicator-color="#F8F7F7">
      <van-swipe-item v-for="banner in banners" :key="banner.id">
        <img :src="banner.url" class="banner-img" alt="生活优惠横幅" />
      </van-swipe-item>
    </van-swipe>

    <BaseIconGrid class="life-grid page-core" :items="lifeServices" />
    <CarLifeSection :posters="carPosters" :services="carServices" />
    <UtilityPaymentSection :items="utilityItems" />
    <ConvenienceSection :items="convenienceItems" />
  </div>
</template>

<style lang="scss" scoped>
.life-container {
  padding-top: 60px;
  padding-bottom: calc(50px + env(safe-area-inset-bottom) + 10px);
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
  height: auto; // 按图片原始比例自适应，完整显示不裁剪
}

.life-grid {
  margin-top: 20px;
}
</style>
