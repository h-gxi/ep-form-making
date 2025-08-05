export default {
  /** 是否渲染H5 UI组件 */
  h5: {
    type: Boolean,
    default: false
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
  /** card索引位置 */
  cardIndex: {
    type: Number,
    default: -1
  },
  /** 最后一个索引位置 */
  lastIndex: {
    type: Number,
    default: -1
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
    default: null
  },
  /** 表单数据，表单组件中使用 */
  formData: {
    type: Object,
    default: null
  },
  /** 详情页中展示 */
  detail: {
    type: Boolean,
    default: false
  }
}
