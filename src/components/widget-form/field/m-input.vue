<template>
  <widget-form-item :designer="designer" :label="item.options.label" :selected="selected" :index="index">
    <el-input
      ref="fieldEditor"
      v-model="fieldModel"
      type="text"
      :disabled="item.options && item.options.disabled"
      :readonly="designer || item.options && item.options.readonly"
      :placeholder="item.options && item.options.placeholder"
      :clearable="item.options && item.options.clearable"
      :maxlength="item.options && item.options.maxlength"
      @change="change"
    />
  </widget-form-item>
</template>

<script>
import { ref } from 'vue'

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
    },
    designer: {
      type: Boolean,
      default: false
    }
  },
  setup(props) {
    const fieldModel = ref('')
    fieldModel.value = props.item.options && props.item.options.defaultValue

    const change = (val) => {
      console.log('val :>> ', val)
    }
    return { fieldModel, change }
  }
}
</script>

<style lang="scss">

</style>
