<template>
  <div class="ep-widget-form-item-container">
    <div
      v-if="type==='card' || type==='text'"
      :class="[{'selected': designer && selected, 'card':designer}, 'form-item']"
      @click="designer && setSelected && setSelected(index, cardIndex)"
    >
      <slot />
    </div>
    <el-form-item
      v-else
      :label="label"
      :rules="rules"
      :prop="prop"
      :class="{'selected': designer && selected}"
      @click.stop="designer && setSelected && setSelected(index, cardIndex)"
    >
      <slot />
    </el-form-item>

    <div v-if="designer && selected && cardIndex<0" class="drag-handler">
      <el-icon><Rank /></el-icon>
    </div>
    <div v-if="designer && selected" class="drag-action">
      <el-button-group>
        <el-button :disabled="cardIndex==0 || (index==0 && cardIndex==-1)" type="primary" icon="Top" size="small" @click.stop="moveup && moveup(index, cardIndex)" />
        <el-button :disabled="index==lastIndex || cardIndex==lastIndex" type="primary" icon="Bottom" size="small" @click.stop="movedown && movedown(index, cardIndex)" />
        <el-button type="primary" icon="Delete" size="small" @click.stop="remove && remove(index, cardIndex)" />
      </el-button-group>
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
    /** card索引位置 */
    cardIndex: {
      type: Number,
      default: -1
    },
    /** 最后一个索引位置 */
    lastIndex: {
      type: Number,
      default: -1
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
    const moveup = inject('moveup', null)
    const movedown = inject('movedown', null)

    return {
      setSelected,
      remove,
      moveup,
      movedown
    }
  }
}
</script>

<style lang="scss">
.ep-widget-form-item-container {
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

    i {
      font-size: 14px;
      color: #fff;
      margin: 0 3px;
      cursor: pointer;
    }
  }

  .selected {
    outline: 2px solid #409eff;
  }
  .form-item {
    min-height: 32px;
    margin-bottom: 18px;
  }
  .card {
    outline: 1px dashed #999;
    padding: 10px 0;

    &.selected {
      outline: 2px solid #409eff;
    }
  }
}
</style>
