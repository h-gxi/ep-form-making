<template>
  <div class="detail-form-container">
    <div
      v-for="(item, index) in detailCells"
      :key="index"
      class="detail-cell"
      :style="cellStype"
    >
      <div class="detail-cell__title" :style="labelStyle">
        {{ item.title }}
      </div>
      <div class="detail-cell__value">
        {{ item.value }}
      </div>
    </div>
  </div>
</template>

<script>
import { computed } from 'vue'

export default {
  name: 'DetailForm',
  props: {
    /** 是否渲染H5 UI组件 */
    h5: {
      type: Boolean,
      default: false
    },
    /** 表单组件列表 */
    widgetList: {
      type: Object,
      required: true
    },
    /** 表单展示数据 */
    formData: {
      type: Object,
      required: true
    },
    /** 字体颜色 */
    color: {
      type: String,
      default: null
    },
    /** 字体大小 */
    fontSize: {
      type: [String, Number],
      default: null
    },
    /** 标题颜色 */
    labelColor: {
      type: String,
      default: null
    },
    /** 标题大小 */
    labelFontSize: {
      type: [String, Number],
      default: null
    },
    /** 标题宽度 */
    labelWidth: {
      type: [String, Number],
      default: null
    }
  },
  setup(props) {
    const cellStype = computed(() => {
      const style = {}
      if (props.color) {
        style.color = props.color
      }
      if (props.fontSize) {
        if (typeof props.fontSize === 'number') {
          style.fontSize = props.fontSize + 'px'
        }
        if (typeof props.fontSize === 'string') {
          style.fontSize = props.fontSize
        }
      }
      return style
    })

    const labelStyle = computed(() => {
      const style = {}
      if (props.labelColor) {
        style.color = props.labelColor
      }
      if (props.labelFontSize) {
        if (typeof props.labelFontSize === 'number') {
          style.fontSize = props.labelFontSize + 'px'
        }
        if (typeof props.labelFontSize === 'string') {
          style.fontSize = props.labelFontSize
        }
      }
      if (props.labelWidth) {
        if (typeof props.labelWidth === 'number') {
          style.width = props.labelWidth + 'px'
        }
        if (typeof props.labelWidth === 'string') {
          style.width = props.labelWidth
        }
      }
      return style
    })

    const detailCells = computed(() => {
      const list = []
      props.widgetList.forEach(item => {
        list.push({
          name: item.options.name,
          title: item.options.label,
          value: props.formData[item.options.name]
        })
      })
      return list
    })

    return {
      cellStype,
      labelStyle,
      detailCells
    }
  }
}
</script>

<style lang="scss" scoped>
.detail-form-container {
  position: relative;
  .detail-cell {
    position: relative;
    display: flex;
    box-sizing: border-box;
    width: 100%;
    padding: 10px 15px;
    overflow: hidden;
    color: #323233;
    line-height: 24px;
    background: #fff;
  }
  .detail-cell__title {
    width: 100px;
    color: #909399;
  }
  .detail-cell__value {
    flex: 1;
  }
}
</style>
