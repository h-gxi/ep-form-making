<template>
  <el-divider>选项</el-divider>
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
  <el-divider />
</template>

<script>
import draggable from '@/../lib/vuedraggable/dist/vuedraggable.umd.js'
import { computed } from 'vue'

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
    return { options, addOption, deleteOption }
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
