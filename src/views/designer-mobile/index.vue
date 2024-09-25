<template>
  <van-form-making v-model="formMaking" />
</template>

<script setup>
import { ref } from 'vue'

const formMaking = ref({ widgetList2: [] })
</script>
