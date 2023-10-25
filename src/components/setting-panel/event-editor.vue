<template>
  <el-form-item class="ep-eventItem" :label="eventName">
    <el-button type="info" link @click="handlerShow">
      <el-icon class="m-icon"><Edit /></el-icon>
      <span>编写代码</span>
    </el-button>
  </el-form-item>

  <el-dialog
    v-model="dialogCode"
    title="组件事件处理"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    destroy-on-close
  >
    <el-alert type="info" :closable="false" :title="eventHeader" />
    <code-editor v-model="eventCode" mode="javascript" />
    <el-alert type="info" :closable="false" title="}" />
    <template #footer>
      <span class="dialog-footer">
        <el-button type="primary" @click="handleSave">确定</el-button>
        <el-button type="primary" @click="dialogCode=false">关闭</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script>
import { computed, ref, watch } from 'vue'

export default {
  props: {
    name: {
      type: String,
      default: ''
    },
    eventName: {
      type: String,
      default: null
    },
    eventParams: {
      type: Array,
      default: null
    },
    modelValue: {
      type: String,
      default: ''
    }
  },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const dialogCode = ref(false)
    const eventCode = ref('')

    watch(() => props.modelValue, (value) => {
      eventCode.value = value
    }, { immediate: true })

    const eventHeader = computed(() => {
      let parms = ''
      if (props.eventParams) {
        parms = props.eventParams.join(', ')
      }
      return `${props.name}.${props.eventName}(${parms}) {`
    })

    const handlerShow = () => {
      dialogCode.value = true
    }

    const handleSave = () => {
      emit('update:modelValue', eventCode.value)
      dialogCode.value = false
    }

    return {
      dialogCode,
      eventCode,
      eventHeader,
      handlerShow,
      handleSave
    }
  }
}
</script>

<style lang="scss">
.ep-eventItem {
  margin-bottom: 0;

  .el-form-item__label {
    flex: 1;
    justify-content: flex-end;
    padding-right: 100px;
  }
  .el-form-item__content {
    justify-content: flex-end;
    padding-right: 30px;
  }
}
</style>
