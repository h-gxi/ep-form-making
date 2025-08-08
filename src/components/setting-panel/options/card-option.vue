<template>
  <base-option :selected="selected" :field-config="fieldConfig" :form-config="formConfig">
    <template #default="">
      <el-card style="width: 300px" shadow="never">
        <template #header>
          <div style="display: flex;justify-content: space-between;">
            <span>公共变量</span>
            <el-button
              style="margin-left: 24px"
              type="primary"
              link
              @click="addVars"
            >
              添加
            </el-button>
          </div>
        </template>
        <el-scrollbar height="250px">
          <el-tree
            style="max-width: 300px"
            :data="treeData"
            empty-text="无数据"
            @node-click="handleNodeClick"
          >
            <template #default="{ node, data }">
              <div style="flex:1;display: flex;justify-content: space-between;">
                <span>{{ node.label }}</span>

                <div>
                  <span style="color: #a8abb2;">{{ data.type }}</span>
                  <el-button
                    style="margin-left: 24px"
                    type="danger"
                    link
                    @click="remove(node, data)"
                  >
                    移除
                  </el-button>
                </div>
              </div>
            </template>
          </el-tree>
        </el-scrollbar>
        <template #footer>
          <div style="color: #909090;">
            {{ selectedValue }}
          </div>
        </template>
      </el-card>
    </template>
  </base-option>
</template>

<script setup>
import { ref, defineProps, toRefs, computed } from 'vue'
import baseOption from './base-option.vue'
import propsDefinition from './props'
const props = defineProps(propsDefinition)
const { selected, fieldConfig, formConfig } = toRefs(props)

// Object对象类型转tree数据
function objToTree(obj) {
  return Object.entries(obj).map(([key, value]) => {
    let type = 'Object'
    if (typeof value === 'number') {
      type = 'Number'
    }
    if (typeof value === 'string') {
      type = 'String'
    }
    if (Array.isArray(value)) {
      type = 'Array'
    }
    if (typeof value === 'function') {
      type = 'Function'
    }
    return {
      label: key,
      value: value,
      type: type
    }
  })
}

const treeData = computed(() => {
  if (!selected.value.publicVars) return []
  return objToTree(selected.value.publicVars)
})

const selectedValue = ref('')
const handleNodeClick = (data) => {
  selectedValue.value = selected.value.publicVars[data.label]
}
const remove = (node, data) => {
  if (selected.value && selected.value.publicVars && data && data.label) {
    delete selected.value.publicVars[data.label]
  }
}
const addVars = () => {

}
</script>
