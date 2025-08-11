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
        <el-scrollbar height="260px">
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
                    style="margin-left: 20px"
                    type="primary"
                    link
                    @click="edit(node, data)"
                  >
                    编辑
                  </el-button>
                  <el-button
                    style="margin-left: 10px"
                    type="danger"
                    link
                    :disabled="data.deleted"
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
          <el-scrollbar max-height="350px">
            <div style="color: #909090;">
              {{ selectedValue }}
            </div>
          </el-scrollbar>
        </template>
      </el-card>
    </template>
  </base-option>
  <el-dialog
    v-model="dialogCode"
    title="公共变量设置"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    destroy-on-close
  >
    <div style="display: flex; align-items: center; margin-bottom: 10px;">
      <span>变量名称</span>
      <el-input v-model="variableName" size="default" style="width: 240px;margin-left: 10px;" />
    </div>

    <code-editor v-model="variableCode" mode="javascript" :user-worker="false" />

    <template #footer>
      <span class="dialog-footer">
        <el-button type="primary" @click="handleSave">确定</el-button>
        <el-button @click="dialogCode=false">关闭</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, defineProps, toRefs, computed, getCurrentInstance } from 'vue'
import baseOption from './base-option.vue'
import propsDefinition from './props'
const props = defineProps(propsDefinition)
const { selected, fieldConfig, formConfig } = toRefs(props)
const { proxy } = getCurrentInstance()

const dialogCode = ref(false)
const variableCode = ref('')
const variableName = ref('')

const initVars = ['早餐时段', '午餐时段', '晚餐时段', '早餐价格', '午餐价格', '晚餐价格', '是否为工作日', '应退早餐', '应退午餐', '应退晚餐']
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
      type: type,
      deleted: initVars.includes(key) // 是否为内置变量，内置变量不允许删除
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
const edit = (node, data) => {
  console.log('edit', node, data)
}
const addVars = () => {
  variableName.value = '新建变量'
  variableCode.value = '这里输入变量的值，可以是字符串、数字、数组、对象，甚至是函数'
  dialogCode.value = true
}

function isFunctionString(str) {
  try {
    new Function(str) // 尝试创建函数
    return true
  } catch (e) {
    return false
  }
}

function isArrowFunction(str) {
  // 正则表达式解释：
  // ^                  字符串开始
  // \s*                可选的空白字符（如空格）
  // (                  参数部分开始
  // \(([^)]*)\)        括号内的内容，捕获参数，但不包括括号本身，允许括号内为空
  // |                  或
  // ([a-zA-Z_$][\w$]*) 单个参数，以字母、下划线或美元符号开头，后面可以跟任意数量的字母、数字、下划线或美元符号
  // )?                 参数部分可选
  // \s*                可选的空白字符（如空格）
  // =>                 箭头符号
  // \s*                可选的空白字符（如空格）
  // (?:{[^}]*})        花括号内的内容，非捕获组，表示函数体，但不包括花括号本身，允许函数体为空
  // $                  字符串结束
  const arrowFunctionRegex = /^(\s*\(\s*([^)]*)\s*\)\s*=>|([a-zA-Z_$][\w$]*)\s*=>)\s*(?:{[^}]*})/
  return arrowFunctionRegex.test(str)
}

// eslint-disable-next-line no-eval
const createArrowFunction = (str) => eval(`(${str})`)

const handleSave = () => {
  // 判断变量名称是否为空
  if (!variableName.value || variableName.value.trim() === '') {
    proxy.$message.error('变量名称不能为空.')
    return
  }
  // 判断变量名称是否重复
  if (selected.value.publicVars && selected.value.publicVars[variableName.value.trim()]) {
    proxy.$message.error('变量名称已存在，请更换一个.')
    return
  }
  if (isArrowFunction(variableCode.value.trim())) {
    // eslint-disable-next-line no-eval
    selected.value.publicVars[variableName.value.trim()] = eval(`(${variableCode.value.trim()})`)
  } else
  if (isFunctionString(variableCode.value.trim())) {
    selected.value.publicVars[variableName.value.trim()] = new Function(variableCode.value)
  } else {
    try {
      // 尝试将变量代码解析为 JSON 对象
      selected.value.publicVars[variableName.value.trim()] = JSON.parse(variableCode.value)
    } catch (e) {
      // 如果解析失败，则将其作为字符串处理
      selected.value.publicVars[variableName.value.trim()] = variableCode.value
    }
  }
  console.log('variableCode.value :>> ', variableCode.value)
  console.log('selected.value.publicVars :>> ', selected.value.publicVars)
  dialogCode.value = false
}
</script>
