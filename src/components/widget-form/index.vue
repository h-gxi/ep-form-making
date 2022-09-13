<template>
  <div class="widget-form-container">
    <el-card shadow="never" :style="cardStyle">
      <el-scrollbar :style="{height: panelHeight}">
        <el-form
          :style="{height: panelHeight}"
          :validate-on-rule-change="false"
          :label-position="labelPosition"
          :label-width="labelWidth"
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
                  :is="getWidgetName(widget)"
                  :key="widget.id"
                  :item="widget"
                  :index="index"
                  :selected="modelValue.id===widget.id"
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
import { provide, reactive, toRefs, computed, defineAsyncComponent } from 'vue'
import draggable from '@/../lib/vuedraggable/dist/vuedraggable.umd.js'

export default {
  components: { draggable },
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
    modelValue: {
      type: Object,
      default: null
    }
  },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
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
        type: 'transition-group',
        name: computed(() => drag.dragging ? 'flip-list' : null)
      },
      dragOptions: {
        animation: 300,
        group: 'people',
        ghostClass: 'ghost',
        handle: '.drag-handler'
      }
    })

    const getWidgetName = (widget) => {
      // return defineAsyncComponent(() => import(`../widget/${widget.type}-widget.vue`))
      return defineAsyncComponent(() => import(`./field/m-${widget.type}.vue`))
    }

    const checkMove = (evt) => {
      console.log('checkMove :>> ', evt)
      return true
      // return checkWidgetMove(evt)
    }

    /** 拖拽组件进入表单时触发 */
    const onDragAdd = (evt) => {
      console.log('onDragAdd :>> ', evt.newIndex)
      emit('update:modelValue', props.list[evt.newIndex])
      props.changeFunc && props.changeFunc('push', props.list[evt.newIndex])
    }

    const onDragUpdate = () => { /* 在VueDraggable内拖拽组件发生位置变化时会触发update，未发生组件位置变化不会触发！！ */
      console.log('onDragUpdate')
      // this.designer.emitHistoryChange()
    }
    const setSelected = (n) => {
      emit('update:modelValue', props.list[n])
      props.changeFunc && props.changeFunc('selected', props.list[n])
    }

    provide('setSelected', setSelected)

    return {
      panelHeight,
      cardStyle,
      labelPosition,
      labelWidth,
      getWidgetName,
      ...toRefs(drag),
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

  .flip-list-move {
    transition: transform 0.5s;
  }

  .no-move {
    transition: transform 0s;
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
