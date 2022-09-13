<template>
  <div class="widget-form-item-container">
    <el-form-item
      :label="label"
      :rules="rules"
      :prop="prop"
      :class="{selected}"
      @click.stop="setSelected && setSelected(index)"
    >
      <slot />
    </el-form-item>
    <div v-if="selected" class="drag-handler">
      <el-icon><i-ep-rank /></el-icon>
    </div>
  </div>
</template>

<script>
import { inject } from 'vue'
export default {
  props: {
    /** 表单验证规则 */
    rules: {
      type: Array,
      default: null
    },
    /** 规则键名 */
    prop: {
      type: [String, Array],
      default: ''
    },
    /** 标签文本 */
    label: {
      type: String,
      default: ''
    },
    /** 选中组件，显示边框 */
    selected: {
      type: Boolean,
      default: false
    },
    index: {
      type: Number,
      default: 0
    }
  },
  setup() {
    const setSelected = inject('setSelected', null)

    return {
      setSelected
    }
  }
}
</script>

<style lang="scss">
.widget-form-item-container {
  position: relative;

  .drag-handler {
    position: absolute;
    top: -2px;
    left: -2px;
    background: var(--ep-color-primary);
    color: white;
    height: 22px;
    line-height: 22px;
    z-index: 9;
    cursor: move;
  }

  .ep-form-item.selected, .static-content-item.selected {
    outline: 2px solid var(--ep-color-primary);
  }
}
</style>
