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
            <el-form v-if="fieldConfig" :model="fieldConfig" label-width="80px" label-position="right">
              <el-form-item label="组件宽度">
                <el-slider v-model="fieldConfig.width" />
              </el-form-item>
            </el-form>
          </el-tab-pane>
          <el-tab-pane name="form">
            <template #label>
              <el-icon class="m-icon"><i-ep-setting /></el-icon>
              <span>表单属性</span>
            </template>
            <el-form :model="settingConfig" label-width="80px" label-position="right">
              <el-form-item label="组件大小">
                <el-radio-group v-model="settingConfig.size" label="组件大小">
                  <el-radio-button label="large">large</el-radio-button>
                  <el-radio-button label="default">default</el-radio-button>
                  <el-radio-button label="small">small</el-radio-button>
                </el-radio-group>
              </el-form-item>
            </el-form>
          </el-tab-pane>
        </el-tabs>
      </el-scrollbar>
    </el-card>
  </div>
</template>

<script>
import { ref, computed } from 'vue'

export default {
  props: {
  /** 平台类型 PC/Pad/H5 */
    layoutType: {
      type: String,
      required: true
    },
    /** 容器滚动条高度 */
    height: {
      type: Number,
      default: 0
    },
    /** 表单配置 */
    formConfig: {
      type: Object,
      default: null
    },
    /** 设计表单当前选中项 */
    selected: {
      type: Object,
      default: null
    }
  },
  setup(props) {
    const panelHeight = computed(() => {
      return props.height + 'px'
    })

    const rightTabs = ref('field')

    const fieldConfig = computed(() => props.selected.options)
    const settingConfig = ref(props.formConfig)

    return {
      panelHeight,
      rightTabs,
      fieldConfig,
      settingConfig
    }
  }
}
</script>

<style lang="scss">
.setting-panel-container {
  height: 100%;
}
</style>
