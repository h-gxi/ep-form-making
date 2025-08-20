<template>
  <div class="ep-widget-panel-container">
    <el-card shadow="never">
      <el-scrollbar :style="{height: panelHeight}">
        <el-tabs v-model="leftTabs" stretch>
          <el-tab-pane name="basic">
            <template #label>
              <span>基础组件</span>
            </template>

            <div class="component-description-list">
              <div class="component-description-list-content">
                <div class="component-description-list-content-header">
                  <span class="title">常用</span>
                </div>
                <draggable
                  tag="div"
                  class="widget-panel-fields"
                  :list="basicFieldsFilter"
                  item-key="type"
                  :group="{name: 'people', pull: 'clone', put: false}"
                  :clone="handleFieldWidgetClone"
                  :sort="false"
                >
                  <template #item="{ element: el }">
                    <div class="widget-panel-fields-item" :title="el.name" @dblclick="addContainer(el)">
                      <div class="brief-snippet-inner">
                        <m-icon :name="el.icon" />
                        <div class="title">{{ el.name }}</div>
                      </div>
                    </div>
                  </template>
                </draggable>
              </div>
              <div class="component-description-list-content">
                <div class="component-description-list-content-header">
                  <span class="title">高级</span>
                </div>
                <draggable
                  tag="div"
                  class="widget-panel-fields"
                  :list="complexFieldsFilter"
                  item-key="type"
                  :group="{name: 'people', pull: 'clone', put: false}"
                  :clone="handleFieldWidgetClone"
                  :sort="false"
                >
                  <template #item="{ element: el }">
                    <div class="widget-panel-fields-item" :title="el.name" @dblclick="addContainer(el)">
                      <div class="brief-snippet-inner">
                        <m-icon :name="el.icon" />
                        <div class="title">{{ el.name }}</div>
                      </div>
                    </div>
                  </template>
                </draggable>
              </div>
            </div>

            <!-- <draggable
              tag="ul"
              :list="basicFieldsFilter"
              item-key="type"
              :group="{name: 'people', pull: 'clone', put: false}"
              :clone="handleFieldWidgetClone"
              :sort="false"
            >
              <template #item="{ element: el }">
                <li class="field-widget-item" :title="el.name" @dblclick="addContainer(el)">
                  <m-icon :name="el.icon" />
                  <span>{{ el.name }}</span>
                </li>
              </template>
            </draggable> -->

            <!-- <draggable
              tag="ul"
              :list="complexFieldsFilter"
              item-key="type"
              :group="{name: 'people', pull: 'clone', put: false}"
              :clone="handleFieldWidgetClone"
              :sort="false"
            >
              <template #item="{ element: el }">
                <li class="field-widget-item" :title="el.name" @dblclick="addContainer(el)">
                  <m-icon :name="el.icon" />
                  <span>{{ el.name }}</span>
                </li>
              </template>
            </draggable> -->
            <!-- <el-collapse v-model="activeNames">
              <el-collapse-item name="1" title="基础组件" />
              <el-collapse-item v-if="complexFieldsFilter.length>0" name="2" title="高级组件">
                <draggable
                  tag="ul"
                  :list="complexFieldsFilter"
                  item-key="type"
                  :group="{name: 'people', pull: 'clone', put: false}"
                  :clone="handleFieldWidgetClone"
                  :sort="false"
                >
                  <template #item="{ element: el }">
                    <li class="field-widget-item" :title="el.name" @dblclick="addContainer(el)">
                      <m-icon :name="el.icon" />
                      <span>{{ el.name }}</span>
                    </li>
                  </template>
                </draggable>
              </el-collapse-item>
            </el-collapse> -->
          </el-tab-pane>
        </el-tabs>
      </el-scrollbar>
    </el-card>
  </div>
</template>

<script>
import { ref, computed, getCurrentInstance } from 'vue'
import _, { clone } from 'lodash'
import draggable from '@marshallswain/vuedraggable'
import { basicFields, complexFields } from '@/config/widgetsConfig'

export default {
  components: {
    draggable
  },
  props: {
    height: {
      type: Number,
      default: 0
    },
    designer: {
      type: Object,
      default: null
    },
    /** 自定义显示组件，默认全部显示 */
    fields: {
      type: Array,
      default: null
    },
    /** 表单配置 */
    formConfig: {
      type: Object,
      default: null
    },
    /** 表单组件列表 */
    widgetList: {
      type: Array,
      default: () => []
    },
    /** 当前选中组件 */
    selected: {
      type: Object,
      default: () => {}
    }
  },
  emits: ['update:widgetList', 'update:selected'],
  setup(props, { emit }) {
    const { proxy } = getCurrentInstance()

    const leftTabs = ref('basic')

    const panelHeight = computed(() => {
      return props.height + 'px'
    })

    const onlyCardName = (origin) => {
      if (origin.type !== 'card') {
        return false
      }
      return props.widgetList.some(v => v.type === 'card')
    }

    const basicFieldsFilter = computed(() => basicFields.filter(m => {
      if (props.fields) {
        return props.fields.includes(m.type)
      }
      return true
    }))

    const complexFieldsFilter = computed(() => complexFields.filter(m => {
      if (props.fields) {
        // 过滤请假组件
        if (m.type === 'card' && m.options && m.options.name === 'leave') {
          return props.fields.includes(m.options.name)
        }
        return props.fields.includes(m.type)
      }
      return true
    }))

    const generateId = () => {
      return Math.floor(Math.random() * 100000 + Math.random() * 20000 + Math.random() * 5000)
    }

    /** 开始移动组件时触发，创建唯一ID */
    const handleFieldWidgetClone = (origin) => {
      if (onlyCardName(origin)) {
        proxy.$message.error(`不能重复添加自定义组件.`)
        return
      }

      const newWidget = _.cloneDeep(origin)
      newWidget.id = newWidget.type.replace(/-/g, '') + generateId()
      if (newWidget.type === 'card') { // 自定义组件
        if (!newWidget.options.name) {
          newWidget.options.name = newWidget.id
        }
        newWidget.components.forEach(item => {
          item.id = item.type.replace(/-/g, '') + generateId()
          item.options.label = item.options.label || item.name || item.type.toLowerCase()
          if (!item.options.name) {
            item.options.name = item.id
          }
        })
      } else {
        if (origin.type === 'grid') {
          console.log('grid :>> ')
        } else {
          if (!newWidget.options.name) {
            newWidget.options.name = newWidget.id
          }
          newWidget.options.label = newWidget.options.label || newWidget.name || newWidget.type.toLowerCase()
          newWidget.options.detailLabel = newWidget.options.label
        }
      }
      return newWidget
    }

    const addContainer = (origin) => {
      const newWidget = handleFieldWidgetClone(origin)
      if (newWidget) {
        // console.log('newWidget :>> ', newWidget)
        console.log('props.selected :>> ', props.selected)
        const list = props.widgetList.filter(x => x.id)
        if (props.selected && props.selected.type === 'card') {
          const cardIndex = list.findIndex(x => x.id === props.selected.id)
          if (cardIndex !== -1) {
            list[cardIndex].components.push(newWidget)
          } else {
            proxy.$message.error(`未找到对应的自定义组件，请刷新页面重试。`)
            return
          }
        } else {
          list.push(newWidget)
        }

        emit('update:widgetList', list)
        emit('update:selected', list[list.length - 1])
      }
    }

    return {
      leftTabs,
      panelHeight,
      basicFieldsFilter,
      complexFieldsFilter,
      handleFieldWidgetClone,
      addContainer
    }
  }
}
</script>

<style lang="scss">
.ep-widget-panel-container {
  height: 100%;

  .component-description-list {
    padding: 0;
    &-content {
      padding-bottom: 24px;
      &-header {
        align-items: center;
        display: flex;
        justify-content: flex-start;
        .title {
          color: rgba(0, 0, 0, .6);
          font-family: PingFang SC, Hiragino Sans GB, Microsoft YaHei, Helvetica, Arial, sans-serif;
          font-size: 12px;
          font-weight: 700;
          line-height: 20px;
          padding-left: 8px;
        }
      }
      .widget-panel-fields {
        display: flex;
        flex-flow: row wrap;
        &-item {
          background: #fff;
          border: 1px solid #e5e6e8;
          border-radius: 6px;
          cursor: grab;
          margin: 8px 0 0 8px;
          position: relative;
          &:hover {
            border-color: #0089ff;
          }
          &:hover .title {
            color: #0089ff;
          }
          &:hover svg {
            fill: #0089ff;
          }
        }
      }

      .brief-snippet-inner {
        align-items: center;
        display: flex;
        height: 36px;
        padding: 0 8px;
        width: 117px;

        &>svg {
        height: 100%;
        margin-right: 8px;
        width: 14px;
        }
        .title {
          color: #171a1d;
          font-size: 12px;
          letter-spacing: 0;
          line-height: 18px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
      }
      .field-widget-item {
        display: flex;
        align-items: center;
        height: 28px;
        line-height: 28px;
        width: 48%;
        float: left;
        margin: 1%;
        padding: 0 10px;
        cursor: move;
        white-space: nowrap;
        text-overflow: ellipsis;
        overflow: hidden;
        background: #F1F2F3;
        border: 1px solid #F4F6FC;
        .svg-icon {
          margin-right: 8px;
          font-size: 14px;
        }

        &:hover {
          background: #F4F6FC;
          outline: 1px solid #409eff;
        }
      }
    }
  }

}
</style>
