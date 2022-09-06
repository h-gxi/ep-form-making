<template>
  <div class="widget-form-container">
    <el-card shadow="never" :style="cardStyle">
      <el-scrollbar :style="{height: panelHeight}">
        <el-form
          :style="{height: panelHeight}"
          :validate-on-rule-change="false"
          :label-position="labelPosition"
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
                  :widget="widget"
                  :index="index"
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
import { reactive, toRefs, computed, defineAsyncComponent } from 'vue'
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

    const labelPosition = computed(() => props.formConfig && props.formConfig.labelPosition || 'left')

    const drag = reactive({
      dragging: false,
      componentData: {
        tag: 'ul',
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
      return defineAsyncComponent(() => import(`../widget/${widget.type}-widget.vue`))
    }

    const checkMove = (evt) => {
      console.log('checkMove :>> ', evt)
      return true
      // return checkWidgetMove(evt)
    }

    const onDragEnd = (evt) => {
      console.log('onDragEnd :>> ', evt)
    }

    const onDragAdd = (evt) => {
      console.log('onDragAdd :>> ', evt.newIndex)
      console.log('onDragAdd :>> ', props.list)

      // emit('update:modelValue', widgetList)
      // const newIndex = evt.newIndex
      // if (widgetList[newIndex]) {
      //   console.log('onDragAdd :>> ', widgetList)
      //   // props.setSelected(props.widgetList[newIndex])
      // }

      // props.designer.emitHistoryChange()
    }

    const onDragUpdate = () => { /* 在VueDraggable内拖拽组件发生位置变化时会触发update，未发生组件位置变化不会触发！！ */
      console.log('onDragUpdate')
      // this.designer.emitHistoryChange()
    }

    return {
      panelHeight,
      cardStyle,
      labelPosition,
      getWidgetName,
      ...toRefs(drag),
      checkMove,
      onDragEnd,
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
}

</style>
