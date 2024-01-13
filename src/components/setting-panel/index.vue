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
              <el-form-item label="组件名称" prop="name">
                <el-tooltip effect="light" :content="nameTipMsg" placement="bottom">
                  <el-input v-model="fieldConfig.name" :disabled="isNameReadonly || fieldConfig.isReadonly" />
                </el-tooltip>
              </el-form-item>
              <el-form-item v-if="settingConfig.flex" label="组件宽度">
                <el-slider
                  v-model="fieldConfig.width"
                  :style="{padding: '0 5px'}"
                  :step="2"
                  :marks="{50: ''}"
                />
              </el-form-item>
              <el-form-item v-if="fieldConfig.label!==undefined" label="标签名称">
                <el-input v-model="fieldConfig.label" />
              </el-form-item>
              <el-form-item v-if="selected.type==='date'" label="时间类型">
                <el-select v-model="fieldConfig.type">
                  <el-option label="日期(date)" value="date" />
                  <el-option label="日期时间(datetime)" value="datetime" />
                </el-select>
              </el-form-item>
              <el-form-item v-if="fieldConfig.format!==undefined" label="时间格式">
                <el-input v-model="fieldConfig.format" :placeholder="formatPlaceholder" />
              </el-form-item>
              <el-form-item v-if="selected.type==='input'" label="输入类型">
                <el-select v-model="fieldConfig.type" :disabled="isUseTemplate" @change="inputTypeChange">
                  <el-option label="文本(text)" value="text" />
                  <el-option label="数字(number)" value="number" />
                </el-select>
              </el-form-item>
              <el-form-item v-if="defaultValueEdit" label="默认值">
                <el-input-number
                  v-if="selected.type==='number'"
                  v-model="fieldConfig.defaultValue"
                  :min="fieldConfig.min"
                  :max="fieldConfig.max"
                  :precision="fieldConfig.precision"
                  controls-position="right"
                />
                <el-select
                  v-else-if="selected.type==='select' && fieldConfig.source!=='dynamic'"
                  v-model="fieldConfig.defaultValue"
                  value-key="value"
                  placeholder="请选择默认值"
                >
                  <el-option
                    v-for="(r, i) in fieldConfig.optionItems"
                    :key="i"
                    :label="r.label"
                    :value="r.value"
                  />
                </el-select>
                <el-radio-group
                  v-else-if="selected.type==='radio'"
                  v-model="fieldConfig.defaultValue"
                  class="radioGroup"
                >
                  <el-radio
                    v-for="(r, i) in fieldConfig.optionItems"
                    :key="i"
                    :label="r.value"
                    :disabled="r.disabled"
                  >
                    {{ r.label }}
                  </el-radio>
                </el-radio-group>
                <el-checkbox-group
                  v-else-if="selected.type==='checkbox'"
                  v-model="fieldConfig.defaultValue"
                >
                  <el-checkbox
                    v-for="(r, i) in fieldConfig.optionItems"
                    :key="i"
                    :label="r.value"
                    :disabled="r.disabled"
                    :style="{width: '100%'}"
                  >
                    {{ r.label }}
                  </el-checkbox>
                </el-checkbox-group>
                <el-time-picker
                  v-else-if="selected.type==='time'"
                  v-model="fieldConfig.defaultValue"
                  :format="fieldConfig.format || 'HH:mm:ss'"
                  :value-format="fieldConfig.format || 'HH:mm:ss'"
                />
                <el-date-picker
                  v-else-if="selected.type==='date'"
                  v-model="fieldConfig.defaultValue"
                  :type="fieldConfig.type || 'datetime'"
                  :format="format"
                  :value-format="format"
                />
                <el-input-number
                  v-else-if="selected.type==='input' && fieldConfig.type==='number'"
                  v-model="inputNumberValue"
                  :min="fieldConfig.min"
                  :max="fieldConfig.max"
                />
                <el-input
                  v-else-if="selected.type==='input' && fieldConfig.type==='text'"
                  v-model="fieldConfig.defaultValue"
                  type="text"
                  :maxlength="fieldConfig.maxlength"
                />
                <el-input v-else v-model="fieldConfig.defaultValue" />
              </el-form-item>
              <el-form-item v-if="fieldConfig.placeholder!==undefined && fieldConfig.type!=='number'" label="占位提示">
                <el-input v-model="fieldConfig.placeholder" />
              </el-form-item>
              <el-form-item v-if="fieldConfig.append!==undefined" label="后置内容">
                <el-input v-model="fieldConfig.append" placeholder="请输入后置显示文字" />
              </el-form-item>
              <el-form-item v-if="fieldConfig.maxlength!==undefined && fieldConfig.type!=='number'" label="长度限制">
                <el-input v-model="fieldConfig.maxlength" placeholder="最大字符长度">
                  <template #append>个字符</template>
                </el-input>
              </el-form-item>
              <el-form-item v-if="selected.type==='textarea'" label="行数高度">
                <el-input-number
                  v-model="fieldConfig.rows"
                  :min="2"
                  :max="9"
                  controls-position="right"
                />
              </el-form-item>
              <el-form-item v-if="selected.type==='number'" label="精度">
                <el-input-number
                  v-model="fieldConfig.precision"
                  :min="0"
                  :max="9"
                  controls-position="right"
                />
              </el-form-item>
              <el-form-item v-if="selected.type==='number'" label="步长">
                <el-input-number
                  v-model="fieldConfig.step"
                  :min="0"
                  :max="999999999"
                  :precision="fieldConfig.precision"
                  controls-position="right"
                />
              </el-form-item>
              <el-form-item v-if="selected.type==='number' || fieldConfig.type==='number'" label="最小值">
                <el-input-number
                  v-model="fieldConfig.min"
                  :min="0"
                  :max="fieldConfig.max"
                  controls-position="right"
                />
              </el-form-item>
              <el-form-item v-if="selected.type==='number' || fieldConfig.type==='number'" label="最大值">
                <el-input-number
                  v-model="fieldConfig.max"
                  :min="fieldConfig.min"
                  :max="999999999"
                  controls-position="right"
                />
              </el-form-item>

              <el-form-item v-if="fieldConfig.source!==undefined" label="数据来源">
                <el-radio-group v-model="fieldConfig.source">
                  <el-radio-button label="dynamic">动态数据</el-radio-button>
                  <el-radio-button label="static">静态数据</el-radio-button>
                </el-radio-group>
              </el-form-item>

              <option-items
                v-if="fieldConfig.optionItems!==undefined && fieldConfig.source!=='dynamic'"
                :type="selected.type"
                :option-items="fieldConfig.optionItems"
              />

              <el-form-item v-if="fieldConfig.source==='dynamic'" label="接口地址">
                <el-input v-model="fieldConfig.action" placeholder="获取数据api接口" :disabled="isUseTemplate" />
              </el-form-item>

              <el-form-item v-if="selected.type==='fileupload'" label="按钮名称">
                <el-input v-model="fieldConfig.btn" placeholder="上传按钮显示名称" />
              </el-form-item>
              <el-form-item v-if="selected.type==='fileupload'" label="上传地址">
                <el-input v-model="fieldConfig.action" placeholder="上传文件api接口" :disabled="isUseTemplate" />
              </el-form-item>
              <el-form-item v-if="selected.type==='fileupload'" label="访问图片">
                <el-input v-model="fieldConfig.actionBlob" placeholder="图片服务器地址" :disabled="isUseTemplate" />
              </el-form-item>
              <el-form-item v-if="selected.type==='fileupload'" label="最大上传数量">
                <el-input-number
                  v-model="fieldConfig.limit"
                  :min="1"
                  :max="20"
                  controls-position="right"
                />
              </el-form-item>
              <el-form-item v-if="selected.type==='fileupload'" label="大小限制(MB)">
                <el-input-number
                  v-model="fieldConfig.fileMaxSize"
                  :min="1"
                  :max="20"
                  controls-position="right"
                />
              </el-form-item>
              <el-form-item v-if="selected.type==='fileupload'" label="上传提示内容">
                <el-input v-model="fieldConfig.tip" placeholder="" style="font-size: 13px;" />
              </el-form-item>

              <el-form-item v-if="selected.type==='fileupload'" label="文件列表类型">
                <el-select v-model="fieldConfig.listType" placeholder="">
                  <el-option label="text" value="text" />
                  <el-option label="picture" value="picture" />
                  <el-option label="picture-card" value="picture-card" />
                </el-select>
              </el-form-item>

              <el-form-item v-if="selected.type==='fileupload'" label="上传文件类型">
                <el-select
                  v-model="fieldConfig.fileTypes"
                  multiple
                  collapse-tags
                  collapse-tags-tooltip
                  :max-collapse-tags="2"
                  placeholder="image/*"
                >
                  <el-option label=".jpg" value="jpg" />
                  <el-option label=".jpeg" value="jpeg" />
                  <el-option label=".png" value="png" />
                  <el-option label=".doc" value="doc" />
                  <el-option label=".docx" value="docx" />
                  <el-option label=".xls" value="xls" />
                  <el-option label=".xlsx" value="xlsx" />
                  <el-option label=".zip" value="zip" />
                </el-select>
              </el-form-item>

              <el-form-item v-if="selected.type==='fileupload'" label="图片压缩">
                <el-tooltip effect="light" content="提高性能，推荐使用" placement="right">
                  <el-switch v-model="fieldConfig.reduce" />
                </el-tooltip>
              </el-form-item>
              <el-form-item v-if="selected.type==='fileupload'" label="控制限制">
                <el-switch v-model="fieldConfig.camera" />
                <span class="label-switch" :class="{'color-g9': !fieldConfig.camera}">(成员仅可在手机端拍照上传)</span>
              </el-form-item>

              <el-form-item v-if="selected.type==='correlation'" label="配置可选范围">
                <div style="display: block;">
                  <el-switch v-model="fieldConfig.selectType" @change="fieldConfig.selectRange=[]" />
                  <span v-show="!fieldConfig.selectType" class="label-switch color-g9">(可关联全部审批单，并随着应用的新增/停用变化)</span>
                </div>
              </el-form-item>

              <el-form-item
                v-if="selected.type==='correlation'"
                v-show="fieldConfig.selectType"
                label="选择审批"
                required
              >
                <el-select
                  v-model="fieldConfig.selectRange"
                  multiple
                  collapse-tags-tooltip
                  :max-collapse-tags="1"
                >
                  <el-option-group
                    v-for="group in correlationOptions"
                    :key="group.label"
                    :label="group.label"
                  >
                    <el-option
                      v-for="item in group.options"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    />
                  </el-option-group>
                </el-select>
              </el-form-item>

              <el-form-item v-if="selected.type==='correlation'" label="最多关联数量">
                <el-input-number
                  v-model="fieldConfig.limit"
                  :min="1"
                  :max="20"
                  controls-position="right"
                />
              </el-form-item>
              <el-form-item v-if="selected.type==='correlation'" label="提示内容">
                <el-input v-model="fieldConfig.tip" placeholder="" style="font-size: 13px;" />
              </el-form-item>

              <el-form-item v-if="selected.type==='number'" label="按钮位置">
                <el-radio-group v-model="fieldConfig.controlsPosition">
                  <el-radio-button label="">default</el-radio-button>
                  <el-tooltip effect="light" content="H5表单中不生效" placement="bottom-start">
                    <el-radio-button label="right">right</el-radio-button>
                  </el-tooltip>
                </el-radio-group>
              </el-form-item>
              <el-form-item v-if="selected.type==='number'" label="圆角风格">
                <el-tooltip effect="light" content="仅H5表单中生效" placement="right">
                  <el-switch v-model="fieldConfig.themeRound" />
                </el-tooltip>
              </el-form-item>

              <el-form-item v-if="fieldConfig.showWordLimit!==undefined" label="显示字数">
                <el-switch v-model="fieldConfig.showWordLimit" />
              </el-form-item>

              <el-form-item v-if="fieldConfig.horizontal!==undefined" label="水平排列">
                <el-switch v-model="fieldConfig.horizontal" />
              </el-form-item>

              <el-form-item v-if="selected.type==='cascader'" label="展开方式">
                <el-radio-group v-model="fieldConfig.expandTrigger">
                  <el-radio-button label="click">click</el-radio-button>
                  <el-radio-button label="hover">hover</el-radio-button>
                </el-radio-group>
              </el-form-item>

              <el-form-item v-if="selected.type==='text'" label="文字大小">
                <el-input v-model="fieldConfig.size" placeholder="14px" />
              </el-form-item>
              <el-form-item v-if="selected.type==='text'" label="文字颜色">
                <el-input v-model="fieldConfig.color" placeholder="#303133" />
              </el-form-item>
              <el-form-item v-if="selected.type==='text'" label="左边距">
                <el-input v-model="fieldConfig.left" placeholder="5px" />
              </el-form-item>
              <el-form-item v-if="selected.type==='text'" label="右边距">
                <el-input v-model="fieldConfig.right" placeholder="5px" />
              </el-form-item>
              <el-form-item v-if="selected.type==='text'" label="上边距">
                <el-input v-model="fieldConfig.top" placeholder="5px" />
              </el-form-item>
              <el-form-item v-if="selected.type==='text'" label="下边距">
                <el-input v-model="fieldConfig.bottom" placeholder="18px" />
              </el-form-item>

              <el-form-item v-if="fieldConfig.styleButton!==undefined" label="按钮样式">
                <el-tooltip effect="light" content="H5表单中不生效" placement="right">
                  <el-switch v-model="fieldConfig.styleButton" />
                </el-tooltip>
              </el-form-item>
              <el-form-item v-if="fieldConfig.autowidth!==undefined" label="拉伸宽度">
                <el-tooltip effect="light" content="H5表单中自动拉伸" placement="right">
                  <el-switch v-model="fieldConfig.autowidth" />
                </el-tooltip>
              </el-form-item>

              <el-form-item v-if="fieldConfig.editable!==undefined" label="允许输入">
                <el-tooltip effect="light" content="H5表单中不生效" placement="right">
                  <el-switch v-model="fieldConfig.editable" />
                </el-tooltip>
              </el-form-item>

              <el-form-item v-if="fieldConfig.clearable!==undefined" label="一键清空">
                <el-tooltip effect="light" content="H5表单中不生效" placement="right">
                  <el-switch v-model="fieldConfig.clearable" />
                </el-tooltip>
              </el-form-item>

              <el-form-item v-if="fieldConfig.hidden!==undefined" label="可隐藏">
                <el-switch v-model="fieldConfig.hidden" />
              </el-form-item>
              <el-form-item v-if="fieldConfig.readonly!==undefined" label="只读">
                <el-switch v-model="fieldConfig.readonly" />
              </el-form-item>
              <el-form-item v-if="fieldConfig.disabled!==undefined" label="禁用">
                <el-switch v-model="fieldConfig.disabled" />
              </el-form-item>

              <el-form-item v-if="fieldConfig.required!==undefined" label="必填字段">
                <el-switch v-model="fieldConfig.required" :disabled="requiredEdit || isDisabled" />
                <span v-if="isDisabled" class="label-switch color-g9">(勾选后可作为流程条件)</span>
              </el-form-item>
              <el-form-item v-if="fieldConfig.required!==undefined" label="校验提示">
                <el-input v-model="fieldConfig.requiredMessage" :disabled="!fieldConfig.required" />
              </el-form-item>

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
          <el-tab-pane name="form">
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
                  <el-radio-button label="large">large</el-radio-button>
                  <el-radio-button label="default">default</el-radio-button>
                  <el-radio-button label="small">small</el-radio-button>
                </el-radio-group>
              </el-form-item>
              <el-form-item label="标签宽度">
                <el-input-number v-model="settingConfig.labelWidth" :min="50" :max="150" />
              </el-form-item>
              <el-form-item label="标签位置">
                <el-radio-group v-model="settingConfig.labelPosition" label="标签位置">
                  <el-radio-button label="left">left</el-radio-button>
                  <el-radio-button label="right">right</el-radio-button>
                  <el-radio-button label="top">top</el-radio-button>
                </el-radio-group>
              </el-form-item>
              <el-form-item label="内容对齐">
                <el-radio-group v-model="settingConfig.inputPosition" label="内容对齐">
                  <el-radio-button label="left">left</el-radio-button>
                  <el-radio-button label="center">center</el-radio-button>
                  <el-radio-button label="right">right</el-radio-button>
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
import { ref, computed, watch, getCurrentInstance } from 'vue'
import EventEditor from './event-editor.vue'
import OptionItems from './option-items.vue'

export default {
  components: { EventEditor, OptionItems },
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
    },
    /** 是否禁止修改组件名称 */
    nameReadonly: {
      type: Boolean,
      default: false
    },
    /** 已使用流程条件项ids，不能更改必填字段状态 */
    usedConditionIds: {
      type: Array,
      default: null
    },
    /** 关联审批应用列表 { label, options: [{label, value}]} */
    correlationOptions: {
      type: Array,
      default: null
    }
  },
  setup(props) {
    const { proxy } = getCurrentInstance()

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

    /** 是否显示默认值修改 */
    const defaultValueEdit = computed(() => {
      if (props.selected.type === 'fileupload') {
        return false
      }
      if (props.selected.type === 'correlation') {
        return false
      }
      if (fieldConfig.value.defaultValue === undefined) {
        return false
      }
      return true
    })

    /** 是否可修改必选字段 */
    const requiredEdit = computed(() => {
      if (isUseTemplate.value) {
        return true
      }
      if (fieldConfig.value.isReadonly) {
        return true
      }
      return false
    })

    const format = computed(() => {
      if (props.selected.options.format) {
        return props.selected.options.format
      }
      if (props.selected.options.type === 'datetime') {
        return 'YYYY-MM-DD HH:mm:ss'
      }
      return 'YYYY-MM-DD'
    })

    const formatPlaceholder = computed(() => {
      if (props.selected.type === 'time') {
        return 'HH:mm:ss'
      }
      if (props.selected.options.type === 'date') {
        return 'YYYY-MM-DD'
      }
      return 'YYYY-MM-DD HH:mm:ss'
    })

    const isFormReadonly = computed(() => !!props.formConfig.editable)

    const isNameReadonly = computed(() => {
      if (props.nameReadonly) {
        return true
      }
      return !!props.formConfig.useTemplate
    })

    /**
     * 使用模板时，组件部分属性禁止修改
     */
    const isUseTemplate = computed(() => !!props.formConfig.useTemplate)

    const nameTipMsg = computed(() => {
      if (props.nameReadonly) {
        return '已禁止修改组件名称'
      }
      if (isNameReadonly.value || fieldConfig.value.isReadonly) {
        return '使用模板或自定义组件时禁止修改'
      }
      return '组件名称必须唯一名称'
    })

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

    /** 禁用已使用流程条件项开关 */
    const isDisabled = computed(() => {
      if (props.usedConditionIds && props.usedConditionIds.includes(props.selected.id)) {
        return true
      }
      return false
    })

    /** input文本框类型切换 */
    const inputTypeChange = (val) => {
      if (val === 'number') {
        fieldConfig.value.defaultValue = '0'
        fieldConfig.value.placeholder = ''
      } else {
        fieldConfig.value.defaultValue = ''
      }
    }

    /** input number类型时值转String类型 */
    const inputNumberValue = computed({
      get() {
        return Number(fieldConfig.value.defaultValue)
      },
      set(val) {
        fieldConfig.value.defaultValue = String(val)
      }
    })

    return {
      panelHeight,
      rightTabs,
      fieldConfig,
      fieldEvents,
      settingConfig,
      defaultValueEdit,
      requiredEdit,
      rules,
      format,
      formatPlaceholder,
      isDisabled,
      inputNumberValue,
      isFormReadonly,
      isNameReadonly,
      isUseTemplate,
      nameTipMsg,
      handleChange,
      inputTypeChange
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
