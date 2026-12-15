<script setup>
const products = [
  {
    id: 1,
    name: '青禾理财“青禾匠心·灵动”7天同业存单及存款增强人民币理财产品',
    ribbon: '热销',
    rate: '1.74',
    rateLabel: '成立以来年化',
    info: true,
    note: '2023/05/04-2026/12/11',
    rightValue: '最低持有7天',
    rightSub: '1.00元起购 | 中低风险',
    disclaimer: true,
  },
  {
    id: 2,
    name: '青禾理财青禾安心·灵动30天理财产品第6期',
    rate: '2.05',
    rateLabel: '成立以来年化',
    info: true,
    note: '2026/07/01-2026/12/11',
    rightValue: '最低持有30天',
    rightSub: '1.00元起购 | 中低风险',
    disclaimer: true,
  },
]
</script>

<template>
  <BaseListCardSection title="稳健增长" subtitle="中-低风险 稳健理财" :items="products" />
</template>
