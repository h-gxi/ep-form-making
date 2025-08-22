<template>
  <div class="ep-setting-panel-container">
    <el-card shadow="never">
      <el-scrollbar :style="{height: panelHeight}">
        <el-tabs v-model="rightTabs" stretch>
          <el-tab-pane name="field" label="属性">
            <el-form
              v-if="selected.id"
              :model="fieldConfig"
              label-width="80px"
              label-position="left"
              size="small"
              @change="handleChange"
            >
              <component
                :is="`${selected.type}-option`"
                :selected="selected"
                :widget-list="widgetList"
                :field-config="fieldConfig"
                :form-config="formConfig"
              />
            </el-form>
          </el-tab-pane>
          <el-tab-pane name="advanced" label="高级">
            <el-form
              v-if="fieldEvents!==undefined"
              :model="fieldEvents"
              label-width="80px"
              label-position="left"
              size="small"
            >
              <event-editor
                v-if="fieldEvents.onChange!==undefined"
                v-model="fieldEvents.onChange"
                :name="fieldConfig.name"
                event-name="onChange"
                :event-params="['value', 'formData']"
              />
              <event-editor
                v-if="fieldEvents.onFocus!==undefined"
                v-model="fieldEvents.onFocus"
                :name="fieldConfig.name"
                event-name="onFocus"
                :event-params="['event']"
              />
              <event-editor
                v-if="fieldEvents.onBlur!==undefined"
                v-model="fieldEvents.onBlur"
                :name="fieldConfig.name"
                event-name="onBlur"
                :event-params="['event']"
              />
              <event-editor
                v-if="fieldEvents.onValidate!==undefined"
                v-model="fieldEvents.onValidate"
                :name="fieldConfig.name"
                event-name="onValidate"
                :event-params="['value', 'formData', 'callback']"
              />
            </el-form>
          </el-tab-pane>
          <el-tab-pane name="layout" label="布局">
            <el-form
              v-if="selected.id"
              :model="fieldConfig"
              style="padding: 10px;"
              label-width="90px"
              label-position="left"
              size="small"
            >
              <el-form-item label="组件宽度">
                <el-slider
                  v-model="fieldConfig.width"
                  :style="{padding: '0 5px'}"
                  :step="2"
                  :marks="{50: ''}"
                />
              </el-form-item>
              <el-form-item v-if="selected.type!=='card'" label="H5标签位置">
                <el-select v-model="fieldConfig.labelPosition" placeholder="继承">
                  <el-option label="继承" value />
                  <el-option label="左侧对齐" value="left" />
                  <el-option label="右侧对齐" value="right" />
                  <el-option label="顶部对齐" value="top" />
                </el-select>
              </el-form-item>
              <el-form-item v-if="selected.type!=='card'" label="H5输入框位置">
                <el-select v-model="fieldConfig.inputAlign" placeholder="继承">
                  <el-option label="继承" value />
                  <el-option label="左侧对齐" value="left" />
                  <el-option label="右侧对齐" value="right" />
                </el-select>
              </el-form-item>
            </el-form>
          </el-tab-pane>
          <el-tab-pane v-if="globalConfig.formConfigShow" name="form" label="全局">
            <el-form
              :model="settingConfig"
              style="padding: 10px;"
              label-width="80px"
              label-position="left"
              size="small"
            >
              <el-form-item label="组件尺寸">
                <el-radio-group v-model="settingConfig.size">
                  <el-radio-button label="large" value="large">large</el-radio-button>
                  <el-radio-button label="default" value="default">default</el-radio-button>
                  <el-radio-button label="small" value="small">small</el-radio-button>
                </el-radio-group>
              </el-form-item>
              <el-form-item label="标签宽度">
                <el-input-number v-model="settingConfig.labelWidth" :min="60" :max="300" />
              </el-form-item>
              <el-form-item label="标签位置">
                <el-radio-group v-model="settingConfig.labelPosition">
                  <el-radio-button label="left" value="left">left</el-radio-button>
                  <el-radio-button label="right" value="right">right</el-radio-button>
                  <el-radio-button label="top" value="top">top</el-radio-button>
                </el-radio-group>
              </el-form-item>
            </el-form>
            <el-table :data="tableData" class="custom-border">
              <el-table-column prop="name" label="字段" />
              <el-table-column label="显示" width="60" :align="'center'">
                <template #default="scope">
                  <el-radio-group v-model="scope.row.permission" size="large" @change="changePermission">
                    <el-radio :value="0" />
                  </el-radio-group>
                </template>
              </el-table-column>
              <el-table-column label="只读" width="60" :align="'center'">
                <template #default="scope">
                  <el-radio-group v-model="scope.row.permission" size="large" @change="changePermission">
                    <el-radio :value="1" />
                  </el-radio-group>
                </template>
              </el-table-column>
              <el-table-column label="隐藏" width="60" :align="'center'">
                <template #default="scope">
                  <el-radio-group v-model="scope.row.permission" size="large" @change="changePermission">
                    <el-radio :value="2" />
                  </el-radio-group>
                </template>
              </el-table-column>
            </el-table>
          </el-tab-pane>
        </el-tabs>
      </el-scrollbar>
    </el-card>
  </div>
</template>

<script>
import { ref, computed, watch, getCurrentInstance, inject } from 'vue'
import EventEditor from './event-editor.vue'
import options from './options/index'

export default {
  components: { EventEditor, ...options },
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
    /** 表单配置 */
    formConfig: {
      type: Object,
      default: () => {}
    },
    /** 设计表单当前选中项 */
    selected: {
      type: Object,
      default: null
    },
    /** Json表单 */
    widgetList: {
      type: Array,
      default: null
    }
  },
  emits: ['onPermission'],
  setup(props, { emit }) {
    const { proxy } = getCurrentInstance()

    const globalConfig = inject('globalConfig', {})

    const panelHeight = computed(() => {
      return props.height + 'px'
    })

    const rightTabs = ref('form')

    const fieldConfig = computed(() => props.selected.options || {})
    const fieldEvents = computed(() => props.selected.events)
    const settingConfig = computed(() => props.formConfig)

    const handleChange = () => {
      if (!fieldConfig.value.name) {
        fieldConfig.value.name = props.selected.id
        proxy.$message.error('组件名称不能为空')
      }
    }

    /** 自动切换属性面板 */
    watch(fieldConfig, (e) => {
      if (e.name) {
        rightTabs.value = 'field'
      } else {
        rightTabs.value = 'form'
      }
    })

    const tableData = computed(() => {
      const list = props.widgetList.filter((m) => m.options && m.type !== 'card')
      const cards = props.widgetList.filter((m) => m.type === 'card')
      cards.forEach((e) => {
        const items = e.components.filter((m) => m.options)
        list.push(...items)
      })

      return list.map((item) => {
        return {
          id: item.id || '',
          name: item.options.label || '',
          type: item.type,
          permission: 0
        }
      })
    })

    const changePermission = () => {
      const value = tableData.value.reduce((acc, item) => {
        acc[item.id] = item.permission
        return acc
      }, {})
      emit('onPermission', value)
    }

    return {
      globalConfig,
      panelHeight,
      rightTabs,
      fieldConfig,
      fieldEvents,
      settingConfig,
      tableData,
      handleChange,
      changePermission
    }
  }
}
</script>

<style lang="scss">
.ep-setting-panel-container {
  height: 100%;

  .drag-option {
    color: #777;
    font-size:22px;
    cursor: move;
  }

  .label-switch {
    font-size: 12px;
    margin-left: 10px;
  }
  .color-g9 {
    color: #999;
  }

  .radioGroup {
    display: inline-flex;
    font-size: 0;
    flex-direction: column;
    align-items: normal;
  }

  .el-form-item--small {
    margin: 12px 2px;
  }
  .el-form-item {
    display: flex;
    align-items: center;

    .el-input,.el-select {
      height: 28px !important;
    }
    .el-switch {
      height: 22px !important;
    }
    .el-select--small .el-select__wrapper {
      height: 28px;
    }
    .el-select--small .el-select__input {
      height: 22px;
    }
  }
  .ep-setting-panel-container__radio-group {
    flex: 1;
    .el-radio-button {
      flex: 1;
    }
    .el-radio-button__inner {
      width: 100%;
    }
  }

  .custom-border {
    width: 100%;
    border: 1px solid #dcdfe6;
    border-radius: 4px;
  }
}
</style>
