<template>
  <el-divider>选项</el-divider>
  <template v-if="type==='cascader'">
    <el-link class="link-option" :underline="false" @click="dialogOption=true">
      <el-icon class="m-icon"><i-ep-circle-plus /></el-icon>
      <span>选项设置</span>
    </el-link>
  </template>
  <template v-else>
    <draggable
      tag="ul"
      :list="options"
      item-key="id"
      v-bind="{group:'optionsGroup', ghostClass: 'ghost', handle: '.drag-option'}"
    >
      <template #item="{ element: option, index: idx }">
        <el-row justify="space-around" align="middle">
          <el-col :span="3" class="drag-option">
            <el-icon class="m-icon"><i-ep-operation /></el-icon>
          </el-col>
          <el-col :span="8">
            <el-input v-model="option.label" />
          </el-col>
          <el-col :span="1" />
          <el-col :span="8">
            <el-input v-model="option.value" />
          </el-col>
          <el-col :span="1" />
          <el-col :span="3">
            <el-button type="danger" circle plain size="small" @click="deleteOption(option, idx)">
              <el-icon class="m-icon"><i-ep-minus /></el-icon>
            </el-button>
          </el-col>
        </el-row>
      </template>
    </draggable>
    <el-link class="link-option" :underline="false" @click="addOption">
      <el-icon class="m-icon"><i-ep-circle-plus /></el-icon>
      <span>添加选项</span>
    </el-link>
  </template>

  <el-dialog
    v-model="dialogOption"
    title="导入选项"
    :before-close="handleClose"
  >
    <span>111</span>
    <template #footer>
      <span class="dialog-footer">
        <el-button
          type="primary"
          @click="dialogOption = false"
        >保存</el-button>
      </span>
    </template>
  </el-dialog>

  <el-divider />
</template>

<script>
import draggable from '@/../lib/vuedraggable/dist/vuedraggable.umd.js'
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
  setup(props) {
    const options = computed(() => props.optionItems || [])
    const addOption = () => {
      const label = `${props.type} ${options.value.length + 1}`
      options.value.push({ label, value: options.value.length + 1 })
    }
    const deleteOption = (e, i) => {
      options.value.splice(i, 1)
    }
    const dialogOption = ref(false)
    const handleClose = () => {
      dialogOption.value = false
    }

    return { options, addOption, deleteOption, dialogOption, handleClose }
  }
}
</script>

<style lang="scss">
  .drag-option {
    color: #777;
    font-size:22px;
    cursor: move;
  }
  .link-option {
    padding: 5px 0 0 10px;
  }
</style>
