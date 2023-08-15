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
              <el-collapse-item v-if="complexFieldsFilter.length>0" name="2" title="定制组件">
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

            <template v-for="(ft, idx) in formTemplates" :key="idx">
              <el-card :bord-style="{ padding: '0' }" shadow="hover" class="ft-card">
                <el-popover placement="right" trigger="hover" width="600px">
                  <template #reference>
                    <img :src="ft.img" style="width: 200px">
                  </template>
                  <img :src="ft.img" style="width: 570px">
                </el-popover>
                <div class="bottom clear-fix">
                  <span class="ft-title">#{{ idx+1 }} {{ ft.title }}</span>
                  <el-button type="primary" link class="right-button" @click="loadFormTemplate(ft.json)">
                    点击使用模板
                  </el-button>
                </div>
              </el-card>
            </template>
          </el-tab-pane>
        </el-tabs>
      </el-scrollbar>
    </el-card>
  </div>
</template>

<script>
import { ref, computed, getCurrentInstance } from 'vue'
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
    },
    /** 表单模板数据 */
    formTemplates: {
      type: Array,
      default: () => []
    },
    /** 载入表单模板后事件 */
    change: {
      type: Function,
      default: null
    }
  },
  emits: ['change', 'update:widgetList', 'update:selected'],
  setup(props, { emit }) {
    const { proxy } = getCurrentInstance()

    const leftTabs = ref('basic')
    const activeNames = ref(['1', '2', '3'])

    const panelHeight = computed(() => {
      return props.height + 'px'
    })

    const useTemplate = computed(() => props.formConfig && props.formConfig.useTemplate || 0)

    const onlyCardName = (name) => {
      return props.widgetList.some(v => v.type === 'card' && v.options.name === name)
    }

    const basicFieldsFilter = computed(() => basicFields.filter(m => {
      if (props.hideFields) {
        return !props.hideFields.includes(m.type)
      }
      return true
    }))

    const complexFieldsFilter = computed(() => complexFields.filter(m => {
      if (props.hideFields) {
        // 过滤自定义组件
        if (m.type === 'card') {
          return !props.hideFields.includes(m.options.name)
        }
        return !props.hideFields.includes(m.type)
      }
      return true
    }))

    const generateId = () => {
      return Math.floor(Math.random() * 100000 + Math.random() * 20000 + Math.random() * 5000)
    }

    /** 开始移动组件时触发，创建唯一ID */
    const handleFieldWidgetClone = (origin) => {
      if (useTemplate.value) {
        proxy.$message.error('使用模板时无法添加组件.')
        return
      }
      if (onlyCardName(origin.options.name)) {
        proxy.$message.error(`不能重复添加${origin.name}.`)
        return
      }

      const newWidget = _.cloneDeep(origin)
      newWidget.id = newWidget.type.replace(/-/g, '') + generateId()
      if (newWidget.type === 'card') { // 自定义组件
        newWidget.components.forEach(item => {
          item.id = item.type.replace(/-/g, '') + generateId()
          item.options.isReadonly = true // 自定义组件禁止修改
          item.options.label = item.options.label || item.name || item.type.toLowerCase()
        })
      } else {
        if (origin.type === 'grid') {
          console.log('grid :>> ')
        } else {
          if (!newWidget.options.name) {
            newWidget.options.name = newWidget.id
          }
          newWidget.options.label = newWidget.options.label || newWidget.name || newWidget.type.toLowerCase()
        }
      }
      return newWidget
    }

    const addContainer = (origin) => {
      const newWidget = handleFieldWidgetClone(origin)
      if (newWidget) {
        console.log('newWidget :>> ', newWidget)
        const list = props.widgetList.filter(x => x.id)
        list.push(newWidget)
        emit('update:widgetList', list)
        emit('update:selected', list[list.length - 1])
      }
    }

    /** 使用模板 */
    const loadFormTemplate = (json) => {
      console.log('json :>> ', json)
      proxy.$message.confirm(
        '是否载入当前模板？加载后会覆盖设计器中表单组件.',
        '提示',
        {
          confirmButtonText: '确认',
          cancelButtonText: '取消',
          type: 'warning'
        }
      ).then(() => {
        if (typeof json === 'string') {
          emit('change', JSON.parse(json))
        } else {
          emit('change', json)
        }

        proxy.$message.success('表单模板加载成功.')
      }).catch((error) => {
        if (error !== 'cancel') {
          console.log('error :>> ', error)
          proxy.$message.error('表单模板加载失败.')
        }
      })
    }

    return {
      leftTabs,
      activeNames,
      panelHeight,
      basicFieldsFilter,
      complexFieldsFilter,
      handleFieldWidgetClone,
      addContainer,
      loadFormTemplate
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
      outline: 1px solid #409eff;
    }
  }

  .el-collapse-item__content {
    padding-bottom: 6px;
  }

  .right-button {
    margin-left: 5px;
  }

  .ft-card {
    margin-bottom: 5px !important;
  }

}
</style>
