<template>
  <div v-if="h5"></div>
  <widget-form-item v-else :designer="designer" :widget-list="widgetList" :item="item" :index="index">
    <el-scrollbar>
      <div class="ep-subform-table">
        <div v-for="(item, i) in item.options.formItems" :key="i" class="ep-subform-table-box" style="width: 180px">
          <div class="ep-subform-table-cell header">
            <div class="cell">Data</div>
          </div>
          <div class="ep-subform-table-cell">
            <div class="cell">内容1</div>
          </div>
          <div class="ep-subform-table-cell">
            <div class="cell">内容2</div>
          </div>
        </div>
      </div>
    </el-scrollbar>
  </widget-form-item>
</template>

<script>
import { reactive, toRefs } from 'vue'
import draggable from '@marshallswain/vuedraggable'
import props from './props'
import field from './field'

export default {
  name: 'MSubform',
  components: { draggable },
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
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
    const { dragging, componentData, dragOptions } = toRefs(drag)

    return {
      ...field(props, emit),
      dragging,
      componentData,
      dragOptions
    }
  }
}
</script>

<style lang="less" scoped>
.ep-subform-table {
  display: flex;
  width: fit-content;
  border-left: 1px solid #ebeef5;
  border-top: 1px solid #ebeef5;
  min-width: 100%;

  .ep-subform-table-box {
    display: flex;
    flex-direction: column;
    width: fit-content;

    .ep-subform-table-cell {
      display: flex;
      border-right: 1px solid #ebeef5;
      border-bottom: 1px solid #ebeef5;

      &.header {
        background-color: #f5f7fa;
      }

      .cell {
        box-sizing: border-box;
        padding: 8px 12px;
        line-height: 23px;
        text-overflow: ellipsis;
        white-space: nowrap;
        overflow: hidden;
        overflow-wrap: break-word;
      }
    }
  }
}
</style>
