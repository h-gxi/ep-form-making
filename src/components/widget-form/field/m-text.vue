<template>
  <div v-if="h5">
    <div
      :style="{
        size: item.options.size,
        color: item.options.color,
        marginLeft: item.options.left,
        marginRight: item.options.right,
        marginTop: item.options.top,
        marginBottom: item.options.bottom,
      }"
    >
      {{ item.options.defaultValue }}
    </div>
  </div>
  <widget-form-item
    v-else
    :designer="designer"
    :type="item.type"
    :selected="selected"
    :index="index"
    :card-index="cardIndex"
    :last-index="lastIndex"
  >
    <div
      :style="{
        size: item.options.size,
        color: item.options.color,
        marginLeft: item.options.left,
        marginRight: item.options.right,
        marginTop: item.options.top,
        marginBottom: item.options.bottom,
      }"
    >
      {{ item.options.defaultValue }}
    </div>
  </widget-form-item>
</template>

<script>
import props from './props'
import field from './field'

export default {
  name: 'MText',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    return field(props, emit)
  }
}
</script>

