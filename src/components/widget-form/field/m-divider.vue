<template>
  <div v-if="h5">
    <div>1</div>
  </div>
  <widget-form-item v-else :designer="designer" :widget-list="widgetList" :item="item" :index="index">
    <el-divider
      :direction="item.options.direction"
      :content-position="item.options.titlePosition"
      :border-style="lineStyle"
      style="margin: 12px 0"
    >
      {{ item.options.title }}
    </el-divider>
  </widget-form-item>
</template>

<script>
import props from './props'
import field from './field'
import { computed } from 'vue'

export default {
  name: 'MDivider',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const lineStyle = computed(() => {
      if (props.item.options.lineStyle === 'dashed') {
        return 'dashed'
      }
      return 'double'
    })
    return {
      ...field(props, emit),
      lineStyle
    }
  }
}
</script>
