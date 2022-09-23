<template>
  <div class="setting-panel-container">
    <el-card shadow="never">
      <el-scrollbar :style="{height: panelHeight}">
        <el-tabs v-model="rightTabs" stretch>
          <el-tab-pane name="field">
            <template #label>
              <el-icon class="m-icon"><i-ep-link /></el-icon>
              <span>组件属性</span>
            </template>
            组件属性
          </el-tab-pane>
          <el-tab-pane name="form">
            <template #label>
              <el-icon class="m-icon"><i-ep-setting /></el-icon>
              <span>表单属性</span>
            </template>
            表单属性
          </el-tab-pane>
        </el-tabs>
      </el-scrollbar>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const props = defineProps({
  layoutType: {
    type: String,
    required: true
  },
  height: {
    type: Number,
    default: 0
  }
})

const panelHeight = computed(() => {
  return props.height + 'px'
})

const rightTabs = ref('field')

</script>

<style lang="scss">
.setting-panel-container {
  height: 100%;
}
</style>
