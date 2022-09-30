<template>
  <el-container ref="designerMain" class="designer-container" :class="[layoutType+'-layout']">
    <el-aside width="250px">
      <widget-panel :height="panelHeight" :hide-fields="hideFields" />
    </el-aside>
    <el-container>
      <el-header height="52px">
        <el-card shadow="never">
          <el-row justify="space-between">
            <div class="left-toolbar">
              <el-button-group>
                <el-button :type="layoutType === 'PC' ? 'info': ''" @click="changeLayoutType('PC')">
                  <el-icon class="m-icon"><i-ep-monitor /></el-icon>
                  <span>PC</span>
                </el-button>
                <el-button :type="layoutType === 'Pad' ? 'info': ''" @click="changeLayoutType('Pad')">
                  <el-icon class="m-icon"><i-ep-cellphone /></el-icon>
                  <span>Pad</span>
                </el-button>
                <el-button :type="layoutType === 'H5' ? 'info': ''" @click="changeLayoutType('H5')">
                  <el-icon class="m-icon"><i-ep-iphone /></el-icon>
                  <span>H5</span>
                </el-button>
              </el-button-group>
            </div>
            <div class="right-toolbar">
              <el-button type="primary" link size="default" @click="exportJson">
                <span>生成JSON</span>
              </el-button>
              <el-button type="primary" link size="default" @click="preview">
                <el-icon class="m-icon"><i-ep-view /></el-icon>
                <span>预览</span>
              </el-button>
              <el-button type="primary" link size="default" @click="clear">
                <el-icon class="m-icon"><i-ep-delete /></el-icon>
                <span>清空</span>
              </el-button>
            </div>
          </el-row>
        </el-card>
      </el-header>
      <el-main>
        <widget-form
          ref="designerRef"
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
</template>

<script setup>
import { ref, reactive, computed, nextTick, onMounted } from 'vue'
import { addWindowResizeHandler, getPanelHeight } from '~/utils/util'
import { defaultFormConfig } from '~/config/formConfig'

const props = defineProps({
  /** 隐藏组件列表 */
  hideFields: {
    type: Array,
    default: () => []
  }
})

const designerRef = ref(null)

const designerMain = ref(null)
const designerHeight = ref(0)

const state = reactive({
  widgetList: [],
  formConfig: { ...defaultFormConfig },
  selected: {}
})

const panelHeight = computed(() => designerHeight.value - 40)
const formHeight = computed(() => designerHeight.value - 112)

onMounted(() => {
  designerHeight.value = getPanelHeight(designerMain.value.$el)
})

addWindowResizeHandler(() => {
  nextTick(() => {
    designerHeight.value = getPanelHeight(designerMain.value.$el)
  })
})

/** 平台类型 */
const layoutType = ref('PC')

const changeLayoutType = (newType) => {
  layoutType.value = newType
}

const onChangeWidgetList = (type, index) => {
  if (type === 'push' || type === 'selected') {
    state.selected = state.widgetList[index]
  }
  if (type === 'remove') {
    state.widgetList.splice(index, 1)
    state.selected = state.widgetList[state.widgetList.length - 1] || {}
  }
  console.log(type, index)
  console.log('state :>> ', state)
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
const preview = () => {
  designerRef.value.getFormModel().then(formData => {
    const formDataJson = JSON.stringify(formData, null, '  ')
    const formDataRawJson = JSON.stringify(formData)
    console.log('formDataJson :>> ', formDataJson)
    console.log('formDataRawJson :>> ', formDataRawJson)
  }).catch(error => {
    console.log('error :>> ', error)
  })
}

/** 清空 */
const clear = () => {
  state.widgetList.splice(0)
  state.selected = {}
  designerRef.value.clearFormModel()
}

</script>

<style lang="scss">
.designer-container {
  height: 100%;
  padding: 10px;

  .ep-card {
    margin: auto;
    height: 100%;

    .ep-card__header, .ep-card__body {
      padding: 10px;
    }
    .card-header {
      display: flex;
    }
  }

  .ep-header {
    padding: 0 10px;
  }

  .ep-button.is-link {
    padding: 8px 0;
  }

  .ep-button [class*=ep-icon] + span {
    margin-left: 0;
  }

  .ep-main {
    padding: 10px;
  }
}
</style>
