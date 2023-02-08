<template>
  <el-config-provider namespace="ep" :locale="locale">
    <div class="render-form-container">
      <van-form
        v-if="h5"
        ref="widgetFormRef"
        :label-width="labelWidth"
        :label-align="labelPosition"
        :input-align="inputPosition"
      >
        <van-cell-group inset>
          <template
            v-for="(widget,index) in jsonObject.widgetList"
            :key="index"
          >
            <component
              :is="`m-${widget.type}`"
              v-model="formModel[widget.options.name]"
              :form-data="formModel"
              :item="widget"
              :index="index"
              :h5="h5"
            />
          </template>
        </van-cell-group>
      </van-form>
      <el-form
        v-else
        ref="widgetFormRef"
        class="form-widget-list"
        :class="[{flex}]"
        :model="formModel"
        :validate-on-rule-change="false"
        :hide-required-asterisk="false"
        :label-position="labelPosition"
        :label-width="labelWidth"
        :size="size"
      >
        <div
          v-for="(widget,index) in jsonObject.widgetList"
          :key="index"
          :style="itemStype(widget.options.width)"
        >
          <component
            :is="`m-${widget.type}`"
            v-model="formModel[widget.options.name]"
            :form-data="formModel"
            :item="widget"
            :index="index"
          />
        </div>
      </el-form>
    </div>
  </el-config-provider>
</template>

<script>
import { ref, computed, provide } from 'vue'
import fields from '../widget-form/field/index'
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
import en from 'element-plus/dist/locale/en.mjs'

export default {
  name: 'RenderForm',
  components: { ...fields },
  props: {
    /** 是否渲染H5 UI组件 */
    h5: {
      type: Boolean,
      default: false
    },
    /** Json表单配置 */
    jsonObject: {
      type: Object,
      required: true
    },
    /** 表单数据 */
    formData: {
      type: Object,
      default: null
    },
    /** 多语言 */
    language: {
      type: String,
      default: 'zh-cn'
    }
  },
  setup(props) {
    console.log('jsonObject :>> ', props.jsonObject)

    const itemStype = (width) => {
      if (!props.jsonObject.formConfig.flex) {
        return { width: '100%' }
      }
      return {
        width: width + '%',
        paddingLeft: props.jsonObject.formConfig.paddingLeft + 'px',
        paddingRight: props.jsonObject.formConfig.paddingRight + 'px'
      }
    }

    const locale = computed(() => (props.language === 'zh-cn' ? zhCn : en))

    const labelPosition = computed(() => {
      const positon = props.jsonObject.formConfig && props.jsonObject.formConfig.labelPosition || 'left'
      if (props.h5 && positon === 'top') {
        return 'left' // h5表单中顶部对齐方式替换成左对齐
      }
      return positon
    })

    const inputPosition = computed(() => {
      if (props.h5) {
        return props.jsonObject.formConfig && props.jsonObject.formConfig.inputPosition || 'right'
      }
      return 'left'
    })
    const labelWidth = computed(() => props.jsonObject.formConfig && props.jsonObject.formConfig.labelWidth || '100px')
    const size = computed(() => props.jsonObject.formConfig && props.jsonObject.formConfig.size || 'default')
    const flex = computed(() => props.jsonObject.formConfig && props.jsonObject.formConfig.flex || false)

    const widgetFormRef = ref(null)

    /** 表单数据对象 */
    const formModel = ref(props.formData || {})

    /** 获取表单数据 */
    const getFormModel = () => {
      return new Promise((resolve, reject) => {
        widgetFormRef.value.validate().then(() => {
          resolve(formModel.value)
        }).catch((error) => {
          reject(error)
        })
      })
    }
    /** 清空表单数据 */
    const clearFormModel = () => {
      if (props.h5) {
        formModel.value = {} // vant不会重置绑定数据
        widgetFormRef.value.resetValidation()
      } else {
        widgetFormRef.value.resetFields()
      }
    }

    return {
      itemStype,
      locale,
      labelPosition,
      inputPosition,
      labelWidth,
      size,
      flex,
      widgetFormRef,
      formModel,
      getFormModel,
      clearFormModel
    }
  }
}
</script>

<style lang="scss">
.render-form-container {
  height: 100%;

  .form-widget-list {
    height: 100%;
    padding: 3px;

    &.flex {
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-content: flex-start;
    }
  }
}

</style>
