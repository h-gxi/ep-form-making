<template>
  <el-divider>选项</el-divider>
  <template v-if="type==='cascader'">
    <el-link class="ep-link-option" :underline="false" @click="dialogOption=true">
      <el-icon class="m-icon"><CirclePlus /></el-icon>
      <span>选项设置</span>
    </el-link>
  </template>
  <template v-else>
    <draggable
      tag="ul"
      :list="options"
      item-key="id"
      v-bind="{group:'optionsGroup', ghostClass: 'ghost', handle: '.ep-drag-option'}"
    >
      <template #item="{ element: option, index: idx }">
        <el-row justify="space-around" align="middle">
          <el-col :span="3" class="ep-drag-option">
            <el-icon class="m-icon"><Operation /></el-icon>
          </el-col>
          <el-col :span="16">
            <el-input v-model="option.label" />
          </el-col>
          <el-col :span="1" />
          <!-- <el-col :span="8">
            <el-input v-model="option.value" />
          </el-col>
          <el-col :span="1" /> -->
          <el-col :span="3">
            <el-button type="danger" circle plain size="small" @click="deleteOption(option, idx)">
              <el-icon class="m-icon"><Minus /></el-icon>
            </el-button>
          </el-col>
        </el-row>
      </template>
    </draggable>
    <el-link class="ep-link-option" :underline="false" @click="addOption">
      <el-icon class="m-icon"><CirclePlus /></el-icon>
      <span>添加选项</span>
    </el-link>
  </template>

  <div style="margin-bottom: 10px;" />

  <el-dialog
    v-model="dialogOption"
    title="导入选项"
    :before-close="handleClose"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    destroy-on-close
  >
    <code-editor v-model="optionsJSON" mode="json" />
    <template #footer>
      <span class="dialog-footer">
        <el-button type="primary" @click="handleSave">保存</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script>
import draggable from '@marshallswain/vuedraggable'
import { ref, computed } from 'vue'

export default {
  components: { draggable },
  props: {
    type: {
      type: String,
      default: ''
    },
    optionItems: {
      type: Array,
      default: null
    }
  },
  emits: ['update:optionItems'],
  setup(props, { emit }) {
    const options = computed(() => props.optionItems || [])
    const optionsJSON = ref(JSON.stringify(props.optionItems || [], null, '  '))

    const addOption = () => {
      const last = options.value[options.value.length - 1]
      if (last) {
        if (last.value) {
          const label = `${props.type} ${Number(last.value) + 1}`
          options.value.push({ label, value: Number(last.value) + 1 })
        }
      } else {
        const label = `${props.type} ${options.value.length + 1}`
        options.value.push({ label, value: options.value.length + 1 })
      }
    }
    const deleteOption = (e, i) => {
      options.value.splice(i, 1)
    }
    const dialogOption = ref(false)

    const handleClose = () => {
      optionsJSON.value = JSON.stringify(props.optionItems || [], null, '  ')
      dialogOption.value = false
    }

    const handleSave = () => {
      dialogOption.value = false
      emit('update:optionItems', JSON.parse(optionsJSON.value))
    }

    return {
      options,
      optionsJSON,
      addOption,
      deleteOption,
      dialogOption,
      handleClose,
      handleSave
    }
  }
}
</script>

<style lang="scss">
  .ep-drag-option {
    color: #777;
    font-size:22px;
    cursor: move;
  }
  .ep-link-option {
    padding: 10px 0 0 10px !important
  }
</style>
