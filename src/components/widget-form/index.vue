<template>
  <div class="widget-form-container">
    <el-card shadow="never" :style="cardStyle">
      <el-scrollbar :style="{height: panelHeight}">
        <el-form
          ref="widgetFormRef"
          :model="formModel"
          :style="{height: panelHeight}"
          :validate-on-rule-change="false"
          :hide-required-asterisk="false"
          :label-position="labelPosition"
          :label-width="labelWidth"
          size="default"
          :disabled="false"
        >
          <draggable
            class="form-widget-list"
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
              <div class="transition-group-el">
                <component
                  :is="`m-${widget.type}`"
                  v-model="formModel[widget.options.name]"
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
import { ref, reactive, toRefs, computed, provide, watch } from 'vue'
import draggable from '@/../lib/vuedraggable/dist/vuedraggable.umd.js'
import fields from './field/index'

export default {
  components: { draggable, ...fields },
  props: {
    height: {
      type: Number,
      default: 0
    },
    maxWidth: {
      type: [String, Number],
      default: 0
    },
    list: {
      type: Array,
      default: null
    },
    formConfig: {
      type: Object,
      default: null
    },
    changeFunc: {
      type: Function,
      default: null
    },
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
      if (props.maxWidth) {
        return { maxWidth: props.maxWidth, borderRadius: '20px' }
      }
      return {}
    })

    const labelPosition = computed(() => props.formConfig && props.formConfig.labelPosition || 'right')
    const labelWidth = computed(() => props.formConfig && props.formConfig.labelWidth || '100px')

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

    const widgetFormRef = ref(null)

    /** 表单数据对象 */
    const formModel = ref({})
    /** 获取表单数据 */
    const getFormModel = () => {
      return new Promise((resolve, reject) => {
        widgetFormRef.value.validate((valid, fields) => {
          if (valid) {
            resolve(formModel.value)
          } else {
            reject(fields)
          }
        })
      })
    }

    const handleChange = val => {
      console.log('val :>> ', val)
    }

    watch(props.list, handleChange)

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
    const setSelected = (n) => {
      if (props.list[n] !== props.selected) {
        props.changeFunc && props.changeFunc('selected', n)
      }
    }
    /** 移除组件时触发 */
    const remove = (n) => {
      props.changeFunc && props.changeFunc('remove', n)
    }

    provide('setSelected', setSelected)
    provide('remove', remove)

    return {
      panelHeight,
      cardStyle,
      labelPosition,
      labelWidth,
      ...toRefs(drag),
      widgetFormRef,
      formModel,
      getFormModel,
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
    background: var(--ep-color-primary);
    border: 2px solid var(--ep-color-primary);
    outline-width: 0;
    padding: 0;
    overflow: hidden;
  }
}

</style>
