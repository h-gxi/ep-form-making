<template>
  <div class="ep-setting-panel-container">
    <el-card shadow="never">
      <el-scrollbar :style="{height: panelHeight}">
        <el-tabs v-model="rightTabs" stretch>
          <el-tab-pane name="field">
            <template #label>
              <el-icon class="m-icon"><Link /></el-icon>
              <span>组件属性</span>
            </template>
            <el-form
              v-if="selected.id"
              :model="fieldConfig"
              :rules="rules"
              :disabled="isFormReadonly"
              style="padding: 10px;"
              label-width="100px"
              label-position="right"
              @change="handleChange"
            >
              <component
                :is="`${selected.type}-option`"
                :selected="selected"
                :field-config="fieldConfig"
                :form-config="formConfig"
              >
                <option-items
                  v-if="fieldConfig.optionItems!==undefined && fieldConfig.source!=='dynamic'"
                  :type="selected.type"
                  :option-items="fieldConfig.optionItems"
                />
              </component>
              <template v-if="fieldEvents!==undefined">
                <el-divider>事件属性</el-divider>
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
              </template>
            </el-form>
          </el-tab-pane>
          <el-tab-pane v-if="globalConfig.formConfigShow" name="form">
            <template #label>
              <el-icon class="m-icon"><Setting /></el-icon>
              <span>表单属性</span>
            </template>
            <el-form
              :model="settingConfig"
              style="padding: 10px;"
              label-width="90px"
              label-position="right"
            >
              <el-form-item label="组件尺寸">
                <el-radio-group v-model="settingConfig.size" label="组件尺寸">
                  <el-radio-button label="large" value="large">large</el-radio-button>
                  <el-radio-button label="default" value="default">default</el-radio-button>
                  <el-radio-button label="small" value="small">small</el-radio-button>
                </el-radio-group>
              </el-form-item>
              <el-form-item label="标签宽度">
                <el-input-number v-model="settingConfig.labelWidth" :min="50" :max="150" />
              </el-form-item>
              <el-form-item label="标签位置">
                <el-radio-group v-model="settingConfig.labelPosition" label="标签位置">
                  <el-radio-button label="left" value="left">left</el-radio-button>
                  <el-radio-button label="right" value="right">right</el-radio-button>
                  <el-radio-button label="top" value="top">top</el-radio-button>
                </el-radio-group>
              </el-form-item>
              <el-form-item label="内容对齐">
                <el-radio-group v-model="settingConfig.inputPosition" label="内容对齐">
                  <el-radio-button label="left" value="left">left</el-radio-button>
                  <el-radio-button label="center" value="center">center</el-radio-button>
                  <el-radio-button label="right" value="right">right</el-radio-button>
                </el-radio-group>
              </el-form-item>
              <el-divider />
              <el-form-item label="flex布局">
                <el-tooltip effect="light" content="H5表单中不生效" placement="right">
                  <el-switch v-model="settingConfig.flex" />
                </el-tooltip>
              </el-form-item>
              <el-form-item label="左间距">
                <el-input-number
                  v-model="settingConfig.paddingLeft"
                  :disabled="!settingConfig.flex"
                  :min="0"
                  :max="20"
                />
              </el-form-item>
              <el-form-item label="右间距">
                <el-input-number
                  v-model="settingConfig.paddingRight"
                  :disabled="!settingConfig.flex"
                  :min="0"
                  :max="20"
                />
              </el-form-item>
            </el-form>
          </el-tab-pane>
        </el-tabs>
      </el-scrollbar>
    </el-card>
  </div>
</template>

<script>
import { ref, computed, watch, getCurrentInstance, inject } from 'vue'
import EventEditor from './event-editor.vue'
import OptionItems from './option-items.vue'
import options from './options/index'

export default {
  components: { EventEditor, OptionItems, ...options },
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
      default: null
    },
    /** 设计表单当前选中项 */
    selected: {
      type: Object,
      default: null
    }
  },
  setup(props) {
    const { proxy } = getCurrentInstance()

    const globalConfig = inject('globalConfig', {})

    const panelHeight = computed(() => {
      return props.height + 'px'
    })

    const rightTabs = ref('form')

    const fieldConfig = computed(() => props.selected.options || {})
    const fieldEvents = computed(() => props.selected.events)
    const settingConfig = ref(props.formConfig)

    const rules = {
      name: [{ required: true, message: '组件名称不能为空！' }]
    }

    const isFormReadonly = computed(() => !!props.formConfig.editable)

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

    return {
      globalConfig,
      panelHeight,
      rightTabs,
      fieldConfig,
      fieldEvents,
      settingConfig,
      rules,
      isFormReadonly,
      handleChange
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
}
</style>
