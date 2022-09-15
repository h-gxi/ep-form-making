<template>
  <widget-form-item :designer="designer" :label="item.options.label" :selected="selected" :index="index">
    <el-input
      ref="fieldEditor"
      type="textarea"
      :disabled="item.options && item.options.disabled"
      :readonly="designer || item.options && item.options.readonly"
      :placeholder="item.options && item.options.placeholder"
      :clearable="item.options && item.options.clearable"
      :maxlength="item.options && item.options.maxlength"
      :rows="item.options && item.options.rows"
      :show-word-limit="item.options && item.options.showWordLimit"
      :autosize="item.options && item.options.autosize"
      @change="change"
    />
  </widget-form-item>
</template>

<script>
export default {
  name: 'MTextarea',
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
    },
    designer: {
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
