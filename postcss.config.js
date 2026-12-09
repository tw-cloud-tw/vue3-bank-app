import mobile from 'postcss-mobile-forever'

export default {
  plugins: [
    mobile({
      viewportWidth: 375,   // 设计稿宽度，你以后写样式就按 375px 宽的稿子写 px
      appSelector: '#app',
      maxDisplayWidth: 560, // 电脑上打开超过 560px 就不再放大，居中显示
      rootContainingBlockSelectorList: ['.van-tabbar','.nav-bar']
    }),
  ],
}
