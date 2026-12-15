<script setup>
const funds = [
  { id: 1, name: '青禾纯债债券A级', ribbon: '优选', rate: '3.31', rateLabel: '近一年涨幅', rightValue: '债券型' },
  { id: 2, name: '青禾安鑫信用债A', rate: '2.60', rateLabel: '近一年涨幅', rightValue: '债券型' },
]
</script>

<template>
  <BaseListCardSection title="收益进阶" subtitle="专业投研 优选基金" :items="funds" />
</template>
