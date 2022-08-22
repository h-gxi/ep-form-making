<template>
  <div class="widget-form-container" :class="[layoutType+'-layout']">
    <el-form>

    </el-form>
    <div class="form-empty">从左侧拖拽或点击来添加字段</div>
  </div>
</template>

<script setup lang="ts">
  const props = defineProps({
    layoutType: { 
      type: String, 
      required: true 
    },
  })
</script>

<style lang="scss">

</style>