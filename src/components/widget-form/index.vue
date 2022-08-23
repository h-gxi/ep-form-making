<template>
  <div ref="formMain" class="widget-form-container">
    <el-card :class="[layoutType+'-layout']" shadow="never">
      <el-scrollbar class="container-scroll-bar" :style="{height: scrollerHeight}">
        <el-form>

        </el-form>
        <div class="form-empty">从左侧拖拽或点击来添加字段</div>
      </el-scrollbar>
    </el-card>
  </div>
</template>

<script setup lang="ts">
  import { ref, nextTick, onMounted } from 'vue'
  import { addWindowResizeHandler } from "~/utils/util"
  

  const props = defineProps({
    layoutType: { 
      type: String, 
      required: true 
    },
  })

  const formMain:any = ref(null)
  const scrollerHeight = ref('0px')

  onMounted(() => {
    scrollerHeight.value = formMain.value.offsetHeight - 20 + 'px'
  })
  
  addWindowResizeHandler(() => {
    nextTick(() => {
      scrollerHeight.value = formMain.value.offsetHeight - 20 + 'px'
    })
  })

  
</script>

<style lang="scss">
.widget-form-container {
  height: 100%;

  .Pad-layout {
    margin: auto;
    max-width: 820px;
    border-radius: 20px;
  }

  .H5-layout {
    margin: auto;
    max-width: 390px;
    border-radius: 20px;
  }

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