<template>
  <div class="widget-panel-container">
    <el-card shadow="never">
      <el-scrollbar :style="{height: panelHeight}">
        <el-tabs v-model="leftTabs" stretch>
          <el-tab-pane name="basic">
            <template #label>
              <el-icon class="m-icon"><i-ep-set-up /></el-icon>
              <span>组件库</span>
            </template>
            <el-collapse v-model="activeNames">
              <el-collapse-item name="1" title="基础字段">
                <draggable
                  tag="ul"
                  :list="basicFieldsFilter"
                  item-key="type"
                  :group="{name: 'people', pull: 'clone', put: false}"
                  :clone="handleFieldWidgetClone"
                  :sort="false"
                >
                  <template #item="{ element: el }">
                    <li class="field-widget-item" :title="el.name" @dblclick="addContainer(el)">
                      <svg-icon :name="el.icon" />
                      <span>{{ el.name }}</span>
                    </li>
                  </template>
                </draggable>
              </el-collapse-item>
              <el-collapse-item v-if="complexFieldsFilter.length>0" name="2" title="高级字段">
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
                      <svg-icon :name="el.icon" />
                      <span>{{ el.name }}</span>
                    </li>
                  </template>
                </draggable>
              </el-collapse-item>
            </el-collapse>
          </el-tab-pane>
          <el-tab-pane v-if="customShow" name="custom">
            <template #label>
              <el-icon class="m-icon"><i-ep-guide /></el-icon>
              <span>表单模板</span>
            </template>
          </el-tab-pane>
        </el-tabs>
      </el-scrollbar>
    </el-card>
  </div>
</template>

<script>
import { ref, computed } from 'vue'
import _ from 'lodash'
import draggable from '@/../lib/vuedraggable/dist/vuedraggable.umd.js'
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
    /** 隐藏组件列表 */
    hideFields: {
      type: Array,
      default: null
    },
    /** 显示表单模板 */
    customShow: {
      type: Boolean,
      default: true
    }
  },
  setup(props) {
    const leftTabs = ref('basic')
    const activeNames = ref(['1', '2', '3'])

    const panelHeight = computed(() => {
      return props.height + 'px'
    })

    const basicFieldsFilter = basicFields.filter(m => {
      if (props.hideFields) {
        return !props.hideFields.includes(m.type)
      }
      return true
    })
    const complexFieldsFilter = complexFields.filter(m => {
      if (props.hideFields) {
        return !props.hideFields.includes(m.type)
      }
      return true
    })

    const generateId = () => {
      return Math.floor(Math.random() * 100000 + Math.random() * 20000 + Math.random() * 5000)
    }

    /** 开始移动组件时触发，创建唯一ID */
    const handleFieldWidgetClone = (origin) => {
      const newWidget = _.cloneDeep(origin)
      newWidget.id = newWidget.type.replace(/-/g, '') + generateId()
      if (origin.type === 'grid') {
        console.log('grid :>> ')
      } else {
        newWidget.options.name = newWidget.id
        newWidget.options.label = newWidget.options.label || newWidget.name || newWidget.type.toLowerCase()
      }
      console.log('id :>> ', newWidget.id)
      return newWidget
    }

    const addContainer = (env) => {
      console.log('addContainer :>> ', env)
    }

    return {
      leftTabs,
      activeNames,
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
.widget-panel-container {
  height: 100%;

  .field-widget-item {
    display: block;
    height: 28px;
    line-height: 28px;
    width: 48%;
    float: left;
    margin: 1%;
    cursor: move;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
    background: #F1F2F3;
    border: 1px solid #F4F6FC;

    &:hover {
      background: #F4F6FC;
      outline: 1px solid var(--ep-color-primary);
    }
  }

  .ep-collapse-item__content {
    padding-bottom: 6px;
  }

}
</style>
