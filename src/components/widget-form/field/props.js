export default {
  /** 平台类型 PC/Pad/H5 */
  layoutType: {
    type: String,
    required: true
  },
  /** 组件配置项 */
  item: {
    type: Object,
    default: {}
  },
  /** 索引位置 */
  index: {
    type: Number,
    default: 0
  },
  /** 是否当前选中项 */
  selected: {
    type: Boolean,
    default: false
  },
  /** 是否设计器中展示 */
  designer: {
    type: Boolean,
    default: false
  },
  /** 组件绑定值 */
  modelValue: {
    type: [String, Number, Array, Date],
    default: ''
  }
}
