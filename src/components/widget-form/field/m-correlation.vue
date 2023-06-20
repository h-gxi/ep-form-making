<template>
  <widget-form-item
    :designer="designer"
    :rules="rules"
    :prop="item.options.name"
    :label="item.options.label"
    :selected="selected"
    :index="index"
    :card-index="cardIndex"
  >
    <transition-group
      tag="ul"
      class="correlation-list"
      name="list"
    >
      <li
        v-for="(obj,i) in fieldModel"
        :key="i"
        class="correlation-item"
        tabindex="0"
      >
        <slot :item="obj">
          <span v-show="!designer">请在表单组件中使用correlation插槽</span>
        </slot>
      </li>
    </transition-group>
    <div class="footer">
      <slot name="btn">
        <el-button @click="dialogVisible=true">
          <template #icon>
            <i-ep-plus />
          </template>
          添加审批
        </el-button>
      </slot>
      <slot name="tip">
        <div v-if="item.options.tip" class="el-correlation__tip">
          {{ item.options.tip }}
        </div>
      </slot>
    </div>
  </widget-form-item>
  <el-dialog
    v-model="dialogVisible"
    title="选择关联审批"
    append-to-body
  >
    <slot name="dialog" :callback="onCallback">
      <span v-show="!designer">请在表单组件中使用correlation-dialog插槽</span>
    </slot>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="onSave">
          确定
        </el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script>
import { ref, reactive, toRaw } from 'vue'
import props from './props'
import field from './field'

export default {
  name: 'MCorrelation',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const dialogVisible = ref(false)

    let list = []
    const onCallback = (e) => {
      list = [...e]
    }
    const onSave = () => {
      dialogVisible.value = false
      emit('update:modelValue', list)
    }
    return {
      ...field(props, emit),
      dialogVisible,
      onCallback,
      onSave
    }
  }
}
</script>

<style lang="scss" scoped>
  .correlation-list {
    display: flex;
    flex-direction: column;
    width: 100%;
  }
  .footer {
    display: flex;
    flex-direction: column;
    padding-top: 5px;
  }
  .el-correlation__tip {
    font-size: 12px;
    color: var(--el-color-info);
    margin-top: 7px;
  }
</style>

