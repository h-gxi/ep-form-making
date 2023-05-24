<template>
  <widget-form-item
    :designer="designer"
    :type="item.type"
    :selected="selected"
    :index="index"
    :card-index="cardIndex"
  >
    <slot :components="item.components" />
  </widget-form-item>
</template>

<script>
import props from './props'
import field from './field'

export default {
  name: 'MCard',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    return field(props, emit)
  }
}
</script>

