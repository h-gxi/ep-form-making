<template>
  <div class="widget-form-item-container">
    <div
      v-if="type==='text'"
      :class="{'selected2': designer && selected}"
      @click.stop="designer && setSelected && setSelected(index)"
    >
      <slot />
    </div>
    <el-form-item
      v-else
      :label="label"
      :rules="rules"
      :prop="prop"
      :class="{'selected': designer && selected}"
      @click.stop="designer && setSelected && setSelected(index)"
    >
      <slot />
    </el-form-item>

    <div v-if="designer && selected" class="drag-handler">
      <el-icon class="m-icon"><i-ep-rank /></el-icon>
    </div>
    <div v-if="designer && selected" class="drag-action">
      <el-icon class="m-icon"><i-ep-delete @click.stop="remove && remove(index)" /></el-icon>
    </div>
  </div>
</template>

<script>
import { inject } from 'vue'
export default {
  props: {
    /** 组件类型 */
    type: {
      type: String,
      default: ''
    },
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
    /** 组件索引 */
    index: {
      type: Number,
      default: 0
    },
    /** 设计器中展示 */
    designer: {
      type: Boolean,
      default: false
    }
  },
  setup() {
    const setSelected = inject('setSelected', null)

    const remove = inject('remove', null)

    return {
      setSelected,
      remove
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
    background: #409eff;
    color: white;
    height: 22px;
    line-height: 22px;
    z-index: 9;
    cursor: move;
  }

  .drag-action {
    position: absolute;
    right: 0;
    bottom: 0;
    background: #409eff;
    color: white;
    z-index: 9;
    cursor: pointer;
  }

  .el-form-item.selected {
    outline: 2px solid #409eff;
  }
  .selected2 {
    outline: 2px solid #409eff;
    height: 32px;
    margin-bottom: 18px;
  }
}
</style>
