<template>
  <div class="widget-form-container">
    <el-card shadow="never" :style="cardStyle">
      <el-scrollbar :style="{height: panelHeight}">
        <el-form />
        <div class="form-empty">从左侧拖拽或点击来添加字段</div>
      </el-scrollbar>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps({
  scrollerHeight: {
    type: Number,
    default: 0
  },
  maxWidth: {
    type: [String, Number],
    default: 0
  }
})

const panelHeight = computed(() => {
  return props.scrollerHeight + 'px'
})

const cardStyle = computed(() => {
  if (props.maxWidth) {
    return { maxWidth: props.maxWidth, borderRadius: '20px' }
  }
  return {}
})

</script>

<style lang="scss">
.widget-form-container {
  height: 100%;

  .form-empty {
    position: absolute;
    text-align: center;
    height: 20px !important;
    min-height: 20px !important;
    font-size: 20px;
    top: 50%;
    width: 100%;
    margin-top: -10px;
    color: #ccc;
  }

  .el-scrollbar {
    :deep(.el-scrollbar__wrap), :deep(.el-scrollbar__view) {
      overflow-x: hidden;
    }
  }
}

</style>
