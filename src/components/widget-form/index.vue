<template>
  <div class="ep-widget-form-container">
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
            class="form-widget-list flex"
            tag="transition-group"
            item-key="id"
            v-bind="dragOptions"
            :component-data="componentData"
            :list="list"
            :move="checkMove"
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
                  :last-index="list.length-1"
                  :selected="selected.id===widget.id"
                  :designer="true"
                >
                  <draggable
                    class="form-widget-list flex"
                    tag="transition-group"
                    item-key="id"
                    v-bind="dragOptions"
                    :component-data="componentData"
                    :list="components"
                    :move="checkMove"
                    @start="dragging = true"
                    @end="dragging = false"
                    @add="(evt) => onDragAdd2(evt, components)"
                    @update="onDragUpdate"
                  >
                    <template #item="{ element: colWidget, index: colIndex }">
                      <div style="width: 100%;">
                        <component
                          :is="`m-${colWidget.type}`"
                          v-model="formModel[colWidget.options.name]"
                          :form-data="formModel"
                          :item="colWidget"
                          :index="index"
                          :card-index="colIndex"
                          :last-index="components.length-1"
                          :selected="selected.id===colWidget.id"
                          :designer="true"
                        />
                      </div>
                    </template>
                  </draggable>
                </component>
              </div>
              <div v-else :style="itemStype(widget.options.width)">
                <component
                  :is="`m-${widget.type}`"
                  v-model="formModel[widget.options.name]"
                  :form-data="formModel"
                  :item="widget"
                  :index="index"
                  :last-index="list.length-1"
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
import draggable from '@marshallswain/vuedraggable'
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
      return {
        width: width + '%'
      }
    }

    const labelWidth = computed(() => props.formConfig && props.formConfig.labelWidth || '100px')
    const size = computed(() => props.formConfig && props.formConfig.size || 'default')
    const labelPosition = computed(() => props.formConfig && props.formConfig.labelPosition || 'left')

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
      props.changeFunc && props.changeFunc('selected', evt.newIndex)
    }
    const onDragAdd2 = (evt, subList) => {
      console.log('evt :>> ', evt, subList)
      const newIndex = evt.newIndex
      if (subList[newIndex]) {
        // props.changeFunc && props.changeFunc('selected', evt.newIndex)
      }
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
    const setSelected = (index, cardIndex) => {
      props.changeFunc && props.changeFunc('selected', index, cardIndex)
    }
    /** 移除组件时触发 */
    const remove = (index, cardIndex) => {
      props.changeFunc && props.changeFunc('remove', index, cardIndex)
    }
    /** 向上移动组件触发 */
    const moveup = (index, cardIndex) => {
      props.changeFunc && props.changeFunc('moveup', index, cardIndex)
    }
    /** 向下移动组件触发 */
    const movedown = (index, cardIndex) => {
      props.changeFunc && props.changeFunc('movedown', index, cardIndex)
    }

    provide('setSelected', setSelected)
    provide('remove', remove)
    provide('moveup', moveup)
    provide('movedown', movedown)

    return {
      panelHeight,
      cardStyle,
      itemStype,
      labelWidth,
      labelPosition,
      size,
      ...toRefs(drag),
      formModel,
      checkMove,
      onDragAdd,
      onDragAdd2,
      onDragUpdate
    }
  }
}
</script>

<style lang="scss">
.ep-widget-form-container {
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
