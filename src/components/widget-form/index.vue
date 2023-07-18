<template>
  <div class="widget-form-container">
    <el-card shadow="never" :style="cardStyle">
      <el-scrollbar :style="{height: panelHeight}">
        <el-form
          :model="formModel"
          :style="{height: panelHeight}"
          :validate-on-rule-change="false"
          :hide-required-asterisk="false"
          :label-position="labelPosition"
          :label-width="labelWidth"
          :size="size"
        >
          <draggable
            class="form-widget-list"
            :class="[{flex}]"
            tag="transition-group"
            item-key="id"
            v-bind="dragOptions"
            :component-data="componentData"
            :list="list"
            :move="checkMove"
            :disabled="useTemplate"
            @start="dragging = true"
            @end="dragging = false"
            @add="onDragAdd"
            @update="onDragUpdate"
          >
            <template #item="{ element: widget, index }">
              <div v-if="widget.type==='card'" :style="itemStype(widget.options.width)">
                <component
                  :is="`m-${widget.type}`"
                  v-slot="{components}"
                  v-model="formModel[widget.options.name]"
                  :form-data="formModel"
                  :item="widget"
                  :index="index"
                  :selected="selected.id===widget.id"
                  :designer="true"
                >
                  <div v-for="(row,i) in components" :key="i" style="width: 100%;">
                    <component
                      :is="`m-${row.type}`"
                      v-model="formModel[row.options.name]"
                      :form-data="formModel"
                      :item="row"
                      :index="i"
                      :card-index="index"
                      :selected="selected.id===row.id"
                      :designer="true"
                    />
                  </div>
                </component>
              </div>
              <div v-else :style="itemStype(widget.options.width)">
                <component
                  :is="`m-${widget.type}`"
                  v-model="formModel[widget.options.name]"
                  :form-data="formModel"
                  :item="widget"
                  :index="index"
                  :selected="selected.id===widget.id"
                  :designer="true"
                />
              </div>
            </template>
          </draggable>
        </el-form>
        <div v-if="list.length === 0" class="form-empty">从左侧拖拽或点击来添加字段</div>
      </el-scrollbar>
    </el-card>
  </div>
</template>

<script>
import { ref, reactive, toRefs, computed, provide } from 'vue'
import draggable from '@/../lib/vuedraggable/dist/vuedraggable.umd.js'
import fields from './field/index'

export default {
  components: { draggable, ...fields },
  props: {
    /** 平台类型 PC/Pad/H5 */
    layoutType: {
      type: String,
      required: true
    },
    /** 容器滚动条高度 */
    height: {
      type: Number,
      default: 0
    },
    /** Json表单 */
    list: {
      type: Array,
      default: null
    },
    /** 表单配置 */
    formConfig: {
      type: Object,
      default: null
    },
    /** 设计表单变更时触发钩子 */
    changeFunc: {
      type: Function,
      default: null
    },
    /** 设计表单当前选中项 */
    selected: {
      type: Object,
      default: null
    }
  },
  setup(props) {
    const panelHeight = computed(() => {
      return props.height + 'px'
    })

    const cardStyle = computed(() => {
      if (props.layoutType === 'Pad') {
        return { maxWidth: '820px', borderRadius: '20px' }
      }
      if (props.layoutType === 'H5') {
        return { maxWidth: '390px', borderRadius: '20px' }
      }
      return {}
    })

    const itemStype = (width) => {
      if (props.layoutType === 'H5' || !props.formConfig.flex) {
        return { width: '100%' }
      }
      return {
        width: width + '%',
        paddingLeft: props.formConfig.paddingLeft + 'px',
        paddingRight: props.formConfig.paddingRight + 'px'
      }
    }

    const labelPosition = computed(() => {
      const positon = props.formConfig && props.formConfig.labelPosition || 'left'
      if (props.layoutType === 'H5' && positon === 'top') {
        return 'left' // h5表单中顶部对齐方式替换成左对齐
      }
      return positon
    })
    const labelWidth = computed(() => props.formConfig && props.formConfig.labelWidth || '100px')
    const size = computed(() => props.formConfig && props.formConfig.size || 'default')
    const flex = computed(() => props.formConfig && props.formConfig.flex || false)
    const useTemplate = computed(() => props.formConfig && props.formConfig.useTemplate || 0)

    const drag = reactive({
      dragging: false,
      componentData: {
        tag: 'div',
        type: 'transition-group'
      },
      dragOptions: {
        animation: 300,
        group: 'people',
        ghostClass: 'ghost',
        disabled: false,
        handle: '.drag-handler'
      }
    })

    /** 表单数据对象 */
    const formModel = ref({})

    /** 拖拽组件进入表单时触发 */
    const onDragAdd = (evt) => {
      props.changeFunc && props.changeFunc('push', evt.newIndex)
    }
    /** 拖拽移动组件时触发 */
    const checkMove = () => {
      return true
    }
    /** 拖拽移动组件有变化时触发 */
    const onDragUpdate = () => {
      console.log('onDragUpdate')
    }

    /** 选中组件时触发 */
    const setSelected = (n, cardIndex) => {
      // 自定义组件中字段
      if (cardIndex > -1) {
        const obj = props.list[cardIndex]
        if (obj.components) {
          if (obj.components[n] !== props.selected) {
            props.changeFunc && props.changeFunc('selected', n, cardIndex)
          }
        }
      } else {
        if (props.list[n] !== props.selected) {
          props.changeFunc && props.changeFunc('selected', n, cardIndex)
        }
      }
    }
    /** 移除组件时触发 */
    const remove = (n) => {
      props.changeFunc && props.changeFunc('remove', n)
    }
    /** 向上移动组件触发 */
    const moveup = (n) => {
      props.changeFunc && props.changeFunc('moveup', n)
    }
    /** 向下移动组件触发 */
    const movedown = (n) => {
      props.changeFunc && props.changeFunc('movedown', n)
    }

    provide('setSelected', setSelected)
    provide('remove', remove)
    provide('moveup', moveup)
    provide('movedown', movedown)

    return {
      panelHeight,
      cardStyle,
      itemStype,
      labelPosition,
      labelWidth,
      size,
      flex,
      useTemplate,
      ...toRefs(drag),
      formModel,
      checkMove,
      onDragAdd,
      onDragUpdate
    }
  }
}
</script>

<style lang="scss">
.widget-form-container {
  height: 100%;

  .form-widget-list {
    height: 100%;
    padding: 3px;

    &.flex {
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-content: flex-start;
    }
    /** 拖动组件时ghost占满 */
    li {
      flex: 1;
    }
  }

  .form-empty {
    position: absolute;
    text-align: center;
    height: 20px !important;
    min-height: 20px !important;
    font-size: 20px;
    top: 50%;
    width: 100%;
    margin-top: -10px;
    color: #ccc;
  }

  .el-scrollbar {
    :deep(.el-scrollbar__wrap), :deep(.el-scrollbar__view) {
      overflow-x: hidden;
    }
  }

  .ghost{
    content: '';
    font-size: 0;
    height: 3px;
    box-sizing: border-box;
    background: #409eff;
    border: 2px solid #409eff;
    outline-width: 0;
    padding: 0;
    overflow: hidden;
  }
}

</style>
