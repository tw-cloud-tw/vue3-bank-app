<script setup>
const deposits = [
  { id: 1, name: '青禾2026年第32期个人大额存单（可转让）', rate: '1.00', rateLabel: '年利率', rightValue: '6个月', rightSub: '200,000.00元起购' },
  { id: 2, name: '青禾2026年第16期个人大额存单（可转让）', rate: '1.15', rateLabel: '年利率', rightValue: '1年', rightSub: '200,000.00元起购' },
]
</script>

<template>
  <BaseListCardSection title="热门存款" subtitle="托底保障 安心选择" :items="deposits" />
</template>
