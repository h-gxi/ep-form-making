<template>
  <el-config-provider :locale="locale">
    <el-container v-show="show" ref="designerMain" class="ep-designer-container" :class="[layoutType+'-layout']">
      <el-aside width="250px">
        <widget-panel
          v-model:widget-list="state.widgetList"
          v-model:selected="state.selected"
          :height="panelHeight"
          :hide-fields="hideFields"
          :custom-show="globalConfig.customShow"
          :form-config="state.formConfig"
          :form-templates="getFormTemplates"
          @change="changeFormTemplates"
        />
      </el-aside>
      <el-container>
        <el-header height="52px">
          <el-card shadow="never">
            <el-row justify="space-between">
              <div class="left-toolbar">
                <el-button-group>
                  <el-button :type="layoutType === 'PC' ? 'info': ''" @click="changeLayoutType('PC')">
                    <el-icon class="m-icon"><Monitor /></el-icon>
                    <span>PC</span>
                  </el-button>
                  <el-button :type="layoutType === 'Pad' ? 'info': ''" @click="changeLayoutType('Pad')">
                    <el-icon class="m-icon"><Cellphone /></el-icon>
                    <span>Pad</span>
                  </el-button>
                  <el-tooltip
                    class="box-item"
                    effect="light"
                    content="H5移动端UI组件预览中查看"
                    placement="bottom-start"
                  >
                    <el-button :type="layoutType === 'H5' ? 'info': ''" @click="changeLayoutType('H5')">
                      <el-icon class="m-icon"><Iphone /></el-icon>
                      <span>H5</span>
                    </el-button>
                  </el-tooltip>
                </el-button-group>
              </div>
              <div class="right-toolbar">
                <el-button
                  v-if="globalConfig.exportJsonButtonShow"
                  type="primary"
                  link
                  size="default"
                  @click="exportJson"
                >
                  <span>导出JSON</span>
                </el-button>
                <el-button
                  v-if="globalConfig.previewButtonShow"
                  type="primary"
                  link
                  size="default"
                  :disabled="isEmptyData"
                  @click="dialogPreview = true"
                >
                  <el-icon class="m-icon"><View /></el-icon>
                  <span>预览</span>
                </el-button>
                <el-button
                  v-if="globalConfig.clearButtonShow"
                  type="primary"
                  link
                  size="default"
                  :disabled="isEmptyData"
                  @click="clear"
                >
                  <el-icon class="m-icon"><Delete /></el-icon>
                  <span>清空</span>
                </el-button>
              </div>
            </el-row>
          </el-card>
        </el-header>
        <el-main>
          <widget-form
            :selected="state.selected"
            :list="state.widgetList"
            :form-config="state.formConfig"
            :layout-type="layoutType"
            :height="formHeight"
            :change-func="onChangeWidgetList"
          />
        </el-main>
      </el-container>
      <el-aside width="350px">
        <setting-panel
          :form-config="state.formConfig"
          :selected="state.selected"
          :layout-type="layoutType"
          :height="panelHeight"
          :name-readonly="globalConfig.nameReadonly"
          :used-condition-ids="usedConditionIds"
          :correlation-options="correlationOptions"
        />
      </el-aside>
    </el-container>
    <el-dialog
      v-model="dialogJSON"
      title="导出JSON"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      destroy-on-close
    >
      <code-editor v-model="jsonContent" mode="json" />
      <template #footer>
        <span class="dialog-footer">
          <el-button type="primary" @click="handleCopyJSON">复制JSON</el-button>
          <el-button type="primary" @click="dialogJSON=false">关闭</el-button>
        </span>
      </template>
    </el-dialog>
    <el-dialog
      v-model="dialogPreview"
      :title="dialogTitle"
      :width="isH5 ? '375px':'50%'"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :class="isH5 ? 'ep-dialog-H5':'ep-dialog-PC'"
      destroy-on-close
    >
      <el-scrollbar>
        <render-form ref="previewRef" :json-object="state" :h5="isH5" :form-data="initFormData" @change="renderChange">
        <!-- 已选关联审批列表 -->
        <!-- <template #correlation="{ item, remove }">
            {{ item }}
            <el-button @click="remove">删除</el-button>
          </template> -->
        <!-- 选择关联审批：options组件配置 {selectType} 可选范围，默认false全部; {selectRange} 可选审批;
            callback([...items]) 选中项改变后回调函数；
            save 移动端调用保存关闭 -->
        <!-- <template #correlationDialog="{ options: optionItems, list, callback, save }">
            options：{{ optionItems }}
            <el-table
              :data="[{id:'1',name:'小明的请假', time:'2023-6-13'},{id:'2',name:'小红的请假', time:'2023-6-13'}]"
              style="width: 100%"
              @selection-change="callback"
            >
              <el-table-column type="selection" width="55" />
              <el-table-column property="id" label="id" width="120" />
              <el-table-column property="name" label="name" />
              <el-table-column property="time" label="time" />
            </el-table>
            <van-button
              v-show="isH5"
              type="primary"
              style="margin-top: 10px;margin-left: 2%;margin-right: 2%;width: 96%;"
              block
              @click="save"
            >
              确定
            </van-button>
          </template> -->
        </render-form>
        <!-- <detail-form :widget-list="state.widgetList" :form-data="detailFormData" :h5="isH5" label-width="80px">
          <template #correlation="{ item }">
            {{ item }}
          </template>
        </detail-form> -->
      </el-scrollbar>
      <template #footer>
        <span class="dialog-footer">
          <el-switch v-model="isH5" inactive-text="H5" style="margin-right: 20px;" />
          <el-button @click="resetPreview">重置</el-button>
          <el-button type="primary" @click="submitPreview">提交</el-button>
        </span>
      </template>
    </el-dialog>
  </el-config-provider>
</template>

<script>
import _ from 'lodash'
import { ref, reactive, computed, onMounted, onUnmounted, watch, nextTick, getCurrentInstance, provide } from 'vue'
import { defaultFormConfig } from '@/config/formConfig'
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
import en from 'element-plus/dist/locale/en.mjs'

export default {
  props: {
    /** 显示开关项 */
    options: {
      type: Object,
      default: null
    },
    /** 隐藏组件列表 */
    hideFields: {
      type: Array,
      default: () => []
    },
    /** 配置双向绑定 */
    modelValue: {
      type: Object,
      default: null
    },
    /** 容器高度，可由外部指定维护 */
    height: {
      type: Number,
      default: null
    },
    /** 是否显示容器 */
    show: {
      type: Boolean,
      default: true
    },
    /** 已使用流程条件项ids
     * 配合流程设计器使用，已作为流程判断条件不能删除 */
    usedConditionIds: {
      type: Array,
      default: null
    },
    /** 必选项字段
     * 可作为流程设计器条件使用
     */
    conditions: {
      type: Array,
      default: () => []
    },
    /** 多语言 */
    language: {
      type: String,
      default: 'zh-cn'
    },
    /** 表单模板数据 */
    formTemplates: {
      type: Array,
      default: null
    },
    /** 关联审批应用列表 { label, options: [{label, value}]} */
    correlationOptions: {
      type: Array,
      default: null
    }
  },
  emits: ['update:modelValue', 'update:conditions'],
  setup(props, { emit }) {
    const { proxy } = getCurrentInstance()

    const globalConfig = {
      customShow: true, // 显示表单模板
      nameReadonly: false, // 禁止修改组件名称
      clearButtonShow: true, // 显示清空按钮
      previewButtonShow: true, // 显示预览按钮
      exportJsonButtonShow: true // 显示导出JSON按钮
    }
    _.merge(globalConfig, props.options)
    console.log('globalConfig :>> ', globalConfig)

    const designerMain = ref(null)
    const designerHeight = ref(0)

    const state = reactive({
      widgetList: [],
      formConfig: { ...defaultFormConfig },
      selected: {}
    })

    const initFormData = ref({})
    const detailFormData = ref({})

    provide('nameReadonly', globalConfig.nameReadonly)
    provide('usedConditionIds', props.usedConditionIds)
    provide('correlationOptions', props.correlationOptions)

    // setTimeout(() => {
    //   initFormData.value = {
    //     BTime: '2023-02-08 00:00:00',
    //     ETime: '2023-02-08 16:03:15',
    //     Type: '2',
    //     leaveDays: '1',
    //     remark: '123'
    //   }
    // }, 7000)

    const renderChange = (val) => {
      console.log('renderChange :>> ', val)
    }

    const locale = computed(() => (props.language === 'zh-cn' ? zhCn : en))

    // init
    watch(() => props.modelValue, (val) => {
      if (val) {
        _.assign(state, props.modelValue)
      }
    }, { deep: true })

    /** 更新绑定值 */
    watch(state, () => {
      const { widgetList, formConfig } = state
      if (props.modelValue) {
        // console.log('1111 :>> ', state)
        if (JSON.stringify(props.modelValue) !== JSON.stringify(state)) {
          emit('update:modelValue', { widgetList, formConfig })
        }
      }
      if (props.conditions) {
        const widgetTypes = ['input', 'textarea', 'number', 'radio', 'checkbox', 'select']
        const conditions = widgetList.filter(m => widgetTypes.includes(m.type) && m.options && m.options.required)
        // 处理自定义组件
        const cards = widgetList.filter(m => m.type === 'card')
        cards.forEach(e => {
          const items = e.components.filter(m => widgetTypes.includes(m.type) && m.options && m.options.required)
          conditions.push(...items)
        })
        emit('update:conditions', conditions)
      }
    })

    const panelHeight = computed(() => designerHeight.value - 40)
    const formHeight = computed(() => designerHeight.value - 112)

    const setDesignerHeight = () => {
      if (designerMain.value && designerMain.value.$el) {
        designerHeight.value = designerMain.value.$el.offsetHeight
      }
    }

    const isShow = computed(() => props.show)

    watch(isShow, (val) => {
      if (val) {
        nextTick(() => { setDesignerHeight() })
      }
    })

    const isEmptyData = computed(() => state.widgetList.length === 0)

    /** 平台类型 */
    const layoutType = ref('PC')

    const changeLayoutType = (newType) => {
      layoutType.value = newType
    }

    const onChangeWidgetList = (type, index, cardIndex) => {
      if (cardIndex > -1) {
        if (type === 'selected') {
          const { components } = state.widgetList[cardIndex]
          if (components) {
            state.selected = components[index]
          }
        }
      } else {
        if (type === 'push' || type === 'selected') {
          if (state.widgetList[index]) {
            state.selected = state.widgetList[index]
          }
        }
        if (type === 'remove') {
          if (state.formConfig.useTemplate) {
            proxy.$message.error('使用模板时禁止修改表单组件.')
            return false
          }
          const field = state.widgetList[index]
          if (props.usedConditionIds && props.usedConditionIds.includes(field.id)) {
            proxy.$message.error('该组件已作为流程判断条件，无法删除.')
            return false
          }
          if (props.usedConditionIds && field.type === 'card') {
            if (field.components.some(m => props.usedConditionIds.includes(m.id))) {
              proxy.$message.error('该组件已作为流程判断条件，无法删除.')
              return false
            }
          }
          state.widgetList.splice(index, 1)
          state.selected = state.widgetList[state.widgetList.length - 1] || {}
        }
        if (type === 'moveup') {
          if (index === 0) {
            proxy.$message.warning('已经移动到最上面.')
            return false
          }
          state.widgetList.splice(index, 1, ...state.widgetList.splice(index - 1, 1, state.widgetList[index]))
        }
        if (type === 'movedown') {
          if (index === state.widgetList.length - 1) {
            proxy.$message.warning('已经移动到最下面.')
            return false
          }
          state.widgetList.splice(index, 1, ...state.widgetList.splice(index + 1, 1, state.widgetList[index]))
        }
      }

      // console.log('state :>> ', state)
    }

    /** 导出JSON */
    const dialogJSON = ref(false)
    const jsonContent = ref('')
    const jsonRawContent = ref('')
    const exportJson = () => {
      const { widgetList, formConfig } = state
      jsonContent.value = JSON.stringify({ widgetList, formConfig }, null, '  ')
      jsonRawContent.value = JSON.stringify({ widgetList, formConfig })
      dialogJSON.value = true
    }
    /** 复制JSON */
    const handleCopyJSON = () => {
      console.log(jsonRawContent.value)
    }

    /** 预览 */
    const previewRef = ref(null)
    const dialogPreview = ref(false)
    const isH5 = ref(false)
    const dialogTitle = computed(() => isH5.value ? '预览 (H5 Vant3 UI组件)' : '预览 (PC Element Plus UI组件)')

    /** 预览提交 */
    const submitPreview = () => {
      previewRef.value.getFormModel().then(formData => {
        const formDataJson = JSON.stringify(formData, null, '  ')
        const formDataRawJson = JSON.stringify(formData)
        console.log('formDataJson :>> ', formDataJson)
        console.log('formDataRawJson :>> ', formDataRawJson)
        proxy.$message.success('请在控制台中查看提交数据.')
        // detailFormData.value = formData
      }).catch(error => {
        console.log('error :>> ', error)
      })
    }

    /** 预览重置 */
    const resetPreview = () => {
      previewRef.value.clearFormModel()
    }

    /** 清空 */
    const clear = () => {
      proxy.$message.confirm('清空后无法恢复，是否清空当前表单？',
        '提示', {
          confirmButtonText: '确认',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
        if (props.usedConditionIds && state.widgetList.length > 0) {
          if (props.usedConditionIds.some((id) => state.widgetList.find(m => m.id === id))) {
            proxy.$message.error('尚有组件已作为流程判断条件，无法删除.')
            return false
          }
          const cards = state.widgetList.filter(m => m.type === 'card')
          if (cards.length > 0 && cards.some(s => s.components.some(m => props.usedConditionIds.includes(m.id)))) {
            proxy.$message.error('尚有组件已作为流程判断条件，无法删除.')
            return false
          }
        }
        // 恢复全局设置
        _.assign(state, {
          widgetList: [],
          formConfig: { ...defaultFormConfig },
          selected: {}
        })
        proxy.$message.success('已清空.')
      }).catch((error) => {
        if (error !== 'cancel') {
          console.log('error :>> ', error)
        }
      })
    }

    /** 模板数据 */
    const localFormTemplates = ref([])
    const getFormTemplates = computed(() => {
      if (props.formTemplates) {
        return props.formTemplates
      }
      return localFormTemplates.value
    })

    /** 载入模板后触发事件 */
    const changeFormTemplates = (data) => {
      console.log('data :>> ', data)
      const { widgetList, formConfig } = data
      _.merge(state, { widgetList, formConfig })
      state.selected = {}
    }

    onMounted(async() => {
      if (props.height) {
        designerHeight.value = props.height
      } else {
        setDesignerHeight()
      }

      window.onresize = () => {
        setDesignerHeight()
      }

      // 初始化模板数据
      const response = await fetch(new URL('../../assets/leave.json', import.meta.url).href)
      const json = await response.json()
      localFormTemplates.value = [{
        title: '请假表单',
        img: new URL('../../assets/leave.jpg', import.meta.url).href,
        json
      }]
    })

    /** 测试详情组件，附件照片列表显示 */
    // watch(() => dialogPreview.value, (val) => {
    //   if (val) {
    //     const widget = state.widgetList[0]
    //     console.log('widget :>> ', widget)
    //     const obj = {
    //       [widget.options.name]: [
    //         { 'uid': 1688456067861, 'name': '微信图片_20230530154347.jpg', 'type': 'image/jpeg', 'size': 10014928, 'id': '3a0c31ff-d696-dd47-d22a-f0efcb6d52fa', 'url': 'blob:http://localhost:3000/6209216b-6b09-4e58-8825-e74acb163f5b', 'status': 'success' }
    //       ]
    //     }
    //     console.log('obj :>> ', obj)
    //     detailFormData.value = obj
    //   }
    // })

    onUnmounted(() => {
      window.onresize = null
    })

    return {
      globalConfig,
      designerMain,
      designerHeight,
      state,
      initFormData,
      detailFormData,
      locale,
      panelHeight,
      formHeight,
      layoutType,
      isEmptyData,
      changeLayoutType,
      onChangeWidgetList,
      dialogJSON,
      jsonContent,
      jsonRawContent,
      exportJson,
      handleCopyJSON,
      previewRef,
      dialogPreview,
      isH5,
      dialogTitle,
      submitPreview,
      resetPreview,
      clear,
      getFormTemplates,
      changeFormTemplates,
      renderChange
    }
  }
}
</script>

<style lang="scss">
.ep-designer-container {
  height: 100%;
  padding: 10px;
  color: #303133;
  background-color: #f2f3f5;

  .el-card {
    margin: auto;
    height: 100%;

    .el-card__header, .el-card__body {
      padding: 10px;
    }
    .card-header {
      display: flex;
    }
  }

  .el-header {
    padding: 0 10px;
  }

  .el-button.is-link {
    padding: 8px 0;
  }

  .el-button [class*=ep-icon] + span {
    margin-left: 0;
  }

  .el-main {
    padding: 10px;
  }

}

.ep-dialog-H5 {
  height: 650px;
  display: flex;
  flex-direction: column;

  .el-dialog__body {
    flex: 1;
    padding-left: 0;
    padding-right: 0;
    overflow: hidden;

    .van-cell-group--inset {
      margin: 0 11px !important;
    }
    .van-cell {
      padding: 10px 11px !important;
      font-size: 14px !important;
      line-height: 24px !important;

      .van-upload__tip {
        font-size: 12px !important;
        margin-top: 7px !important;
      }

      .el-upload.el-upload--picture-card {
        width: 74px !important;
        height: 74px !important;
      }
      .van-correlation__tip {
        margin-top: 7px !important
      }
      .footer {
        padding-top: 10px !important
      }
    }
    .van-field__label {
      width: 6.2em !important;
      margin-right: 12px !important;
    }
    .van-field__label--required:before {
      margin-right: 2px !important
    }
    .van-cell__right-icon {
      margin-left: 4px !important;
    }
    .van-cell__left-icon, .van-cell__right-icon {
      height: 24px !important;
      font-size: 16px !important;
      line-height: 24px !important;
    }
    .van-field__right-icon {
      top: -25px !important;
    }
    .van-icon {
      font: 16px/1 vant-icon;
    }
    .van-cell:after {
      right: 16px !important;
      left: 16px !important;
      border-bottom: 1px solid var(--van-cell-border-color);
      transform: scaleY(.5);
    }
    .van-button--small {
      height: 32px !important;
      padding: 0 8px !important;
      font-size: 12px !important;
    }
    .van-field__word-limit {
      margin-top: 4px !important;
      font-size: 12px !important;
      line-height: 16px !important;
    }
    .van-picker-column {
      font-size: 16px !important;
    }
    .van-picker-column__item {
      padding: 0 4px;
    }
  }
}

.ep-dialog-PC {
  height: 650px;
  display: flex;
  flex-direction: column;

  .el-dialog__body {
    flex: 1;
    overflow: hidden;
  }
}
</style>
