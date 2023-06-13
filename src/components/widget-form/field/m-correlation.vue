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
        <el-button @click="click">
          <template #icon>
            <i-ep-plus />
          </template>
          添加审批
        </el-button>
      </slot>
      <slot name="tip">
        <div v-if="item.options.correlationTip" class="ep-correlation__tip">
          {{ item.options.correlationTip }}
        </div>
      </slot>
    </div>
  </widget-form-item>
</template>

<script>
import props from './props'
import field from './field'

export default {
  name: 'MCorrelation',
  props,
  emits: ['update:modelValue', 'click'],
  setup(props, { emit }) {
    const click = () => {
      emit('click')
    }
    return {
      ...field(props, emit),
      click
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
</style>

