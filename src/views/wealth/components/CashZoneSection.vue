<script setup>
const mainProduct = {
  name: '青禾每时付',
  tag: '理财',
  desc: '现金管理类产品\n信用卡一键还款',
}
const subProducts = [
  { id: 1, name: '青禾零钱宝2号', tag: '基金', desc: '最高20万元快赎额度', ratePrefix: '最高近7日年化', rate: '1.62' },
  { id: 2, name: '青禾零钱宝', tag: '基金', desc: '支持自动还款', ratePrefix: '近7日年化', rate: '0.86' },
]

</script>

<template>
  <BaseCardSection
    title="活钱专区"
    subtitle="闲钱打理 随用随取"
    :main-item="mainProduct"
    :sub-items="subProducts"
  >
    <div class="rate-block">
      <p class="rate">0.87%</p>
      <p class="rate-label">近7日年化</p>
      <span class="btn">查看详情</span>
    </div>
  </BaseCardSection>
</template>

<style lang="scss" scoped>
.rate-block {
  margin-top: auto; // 和财富精选的金额块同一招：推到左卡底部

  .rate {
    font-size: 24px;
    font-weight: 700;
    color: #f0283c;
  }
  .rate-label {
    font-size: 12px;
    color: #999;
    margin: 2px 0 10px;
  }
  .btn {
    display: inline-block;
    padding: 6px 18px;
    border-radius: 999px;
    font-size: 13px;
    font-weight: 600;
    color: #fff;
    background: linear-gradient(90deg, #ffc53d, #ff9f0a);
  }
}
</style>
