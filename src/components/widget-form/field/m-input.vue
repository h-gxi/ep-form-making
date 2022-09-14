<template>
  <widget-form-item :label="item.options.label" :selected="selected" :index="index">
    <el-input
      ref="fieldEditor"
      type="text"
      :disabled="item.options && item.options.disabled"
      :readonly="item.options && item.options.readonly"
      :placeholder="item.options && item.options.placeholder"
      :clearable="item.options && item.options.clearable"
      :maxlength="item.options && item.options.maxlength"
      @change="change"
    />
  </widget-form-item>
</template>

<script>
export default {
  name: 'MInput',
  props: {
    item: {
      type: Object,
      default: null
    },
    index: {
      type: Number,
      default: 0
    },
    selected: {
      type: Boolean,
      default: false
    }
  },
  setup() {
    const change = (val) => {
      console.log('val :>> ', val)
    }
    return { change }
  }
}
</script>

<style lang="scss">

</style>
