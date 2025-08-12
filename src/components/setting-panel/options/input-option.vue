<template>
  <base-option :selected="selected" :field-config="fieldConfig" :form-config="formConfig">
    <template #default="{ hideOptions }">
      <el-form-item v-if="fieldConfig.defaultValue!==undefined && hideOptions('defaultValue')" label="默认值">
        <el-select v-model="fieldConfig.defaultValueType" placeholder="">
          <el-option label="自定义" :value="0" />
          <el-option label="公式编辑" :value="1" />
        </el-select>
      </el-form-item>
      <el-form-item v-if="fieldConfig.defaultValueType===0">
        <el-input
          v-model="fieldConfig.defaultValue"
          type="text"
          :maxlength="fieldConfig.maxlength"
          placeholder="请输入默认值"
        />
      </el-form-item>
      <el-form-item v-if="fieldConfig.defaultValueType===1">
        <el-button type="primary" icon="Edit" @click="dialogCode=true">编辑公式</el-button>
      </el-form-item>

      <el-form-item v-if="fieldConfig.append!==undefined && hideOptions('append')" label="后置内容">
        <el-input v-model="fieldConfig.append" placeholder="请输入后置显示文字" />
      </el-form-item>

      <el-form-item v-if="fieldConfig.maxlength!==undefined && fieldConfig.type!=='number' && hideOptions('maxlength')" label="长度限制">
        <el-input v-model="fieldConfig.maxlength" type="number" min="1" max="20" placeholder="最大字符长度" @blur="limitInput" />
      </el-form-item>

      <el-form-item v-if="fieldConfig.type==='number' && hideOptions('min')" label="最小值">
        <el-input-number
          v-model="fieldConfig.min"
          :min="0"
          :max="fieldConfig.max"
          controls-position="right"
        />
      </el-form-item>
      <el-form-item v-if="fieldConfig.type==='number' && hideOptions('max')" label="最大值">
        <el-input-number
          v-model="fieldConfig.max"
          :min="fieldConfig.min"
          controls-position="right"
        />
      </el-form-item>
      <el-form-item v-if="fieldConfig.showWordLimit!==undefined && hideOptions('showWordLimit')" label="显示字数">
        <el-switch v-model="fieldConfig.showWordLimit" />
      </el-form-item>
    </template>
  </base-option>
  <el-dialog
    v-model="dialogCode"
    title="公式编辑"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    destroy-on-close
  >
    <el-card shadow="never">
      <code-editor-formula ref="editorRef" v-model="formulaCode" />
    </el-card>

    <el-row :gutter="20" style="margin-top: 20px;height: 230px;">
      <el-col :span="7">
        <el-card shadow="never">
          <template #header>
            <div class="card-header">
              <span>当前表单字段与公共变量</span>
            </div>
          </template>
          <el-scrollbar height="170px">
            <ul style="color: #606266;line-height: 2;">
              <li v-for="(item,i) in formFields" :key="i" style="display: flex;justify-content: space-between;align-items: center;">
                <el-tooltip
                  class="box-item"
                  effect="light"
                  :content="item.value"
                  placement="right"
                >
                  <el-link underline="never" @click="handleInsertVar(item)">{{ item.label }}</el-link>
                </el-tooltip>
                <el-tag v-if="item.label.includes('DATA.')" type="primary" size="small">{{ item.type }}</el-tag>
                <el-tag v-else type="warning" size="small">{{ item.type }}</el-tag>
              </li>
            </ul>
          </el-scrollbar>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="never">
          <template #header>
            <div class="card-header">
              <span>函数列表</span>
            </div>
          </template>
          <el-scrollbar height="170px">
            <el-collapse v-model="activeName" accordion>
              <el-collapse-item title="逻辑函数" name="1">
                <ul>
                  <li><el-link underline="never">IF</el-link></li>
                  <li><el-link underline="never">AND</el-link></li>
                  <li><el-link underline="never">OR</el-link></li>
                  <li><el-link underline="never">NOT</el-link></li>
                  <li><el-link underline="never">XOR</el-link></li>
                </ul>
              </el-collapse-item>
              <el-collapse-item title="比较函数" name="2">
                <ul>
                  <li><el-link underline="never">EQ</el-link></li>
                  <li><el-link underline="never">NE</el-link></li>
                  <li><el-link underline="never">GT</el-link></li>
                  <li><el-link underline="never">GE</el-link></li>
                  <li><el-link underline="never">LT</el-link></li>
                  <li><el-link underline="never">LE</el-link></li>
                </ul>
              </el-collapse-item>
              <el-collapse-item title="数学函数" name="3">
                <ul>
                  <li><el-link underline="never">ADD</el-link></li>
                  <li><el-link underline="never">SUB</el-link></li>
                  <li><el-link underline="never">MUL</el-link></li>
                  <li><el-link underline="never">DIV</el-link></li>
                  <li><el-link underline="never">MOD</el-link></li>
                  <li><el-link underline="never">POW</el-link></li>
                </ul>
              </el-collapse-item>
              <el-collapse-item title="循环函数" name="4">
                <ul>
                  <li><el-link underline="never">SUM</el-link></li>
                  <li><el-link underline="never">PRODUCT</el-link></li>
                  <li><el-link underline="never">COUNT</el-link></li>
                  <li><el-link underline="never">AVERAGE</el-link></li>
                  <li><el-link underline="never">MIN</el-link></li>
                  <li><el-link underline="never">MAX</el-link></li>
                </ul>
              </el-collapse-item>
              <el-collapse-item title="日期函数" name="5">
                <ul>
                  <li><el-link underline="never">DATE</el-link></li>
                  <li><el-link underline="never">DATEDIFF</el-link></li>
                  <li><el-link underline="never">DAY</el-link></li>
                  <li><el-link underline="never">MONTH</el-link></li>
                  <li><el-link underline="never">YEAR</el-link></li>
                </ul>
              </el-collapse-item>
              <el-collapse-item title="文本函数" name="6">
                <ul>
                  <li><el-link underline="never">CONCAT</el-link></li>
                  <li><el-link underline="never">LEN</el-link></li>
                  <li><el-link underline="never">LEFT</el-link></li>
                  <li><el-link underline="never">RIGHT</el-link></li>
                </ul>
              </el-collapse-item>
              <el-collapse-item title="数组函数" name="7">
                <ul>
                  <li><el-link underline="never">MAP</el-link></li>
                  <li><el-link underline="never">FILTER</el-link></li>
                  <li><el-link underline="never">REDUCE</el-link></li>
                  <li><el-link underline="never">ARRAY</el-link></li>
                </ul>
              </el-collapse-item>
            </el-collapse>
          </el-scrollbar>
        </el-card>
      </el-col>
      <el-col :span="11">
        <el-card shadow="never" style="color: #606266;line-height: 2;">
          <ul style="list-style: disc;padding-left: 20px;">
            <li>请从左侧面板选择字段名和函数，或输入函数</li>
            <li>支持50+常用Excel函数，支持多层嵌套函数调用</li>
            <li>配合自定义组件使用，支持公共变量</li>
            <li>简单公式计算：SUM({基本工资}, {加班工资})</li>
          </ul>
          <div style="display: flex;flex-wrap: wrap;">
            <el-link v-if="showFastCodeLinks.includes(0)" type="primary" underline="never" style="padding-left: 20px;" @click="onFastCode(0)">[请假组件-退餐统计]</el-link>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <template #footer>
      <span class="dialog-footer">
        <el-button type="primary" @click="handleSave">确定</el-button>
        <el-button @click="dialogCode=false">关闭</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, defineProps, toRefs, computed, watch } from 'vue'
import baseOption from './base-option.vue'
import propsDefinition from './props'
import { ExcelFields, FastCodes, strTofunc } from '../../widget-form/field/excelFormulaParser'

const props = defineProps(propsDefinition)
const { selected, fieldConfig, formConfig, widgetList } = toRefs(props)

const editorRef = ref(null)
const dialogCode = ref(false)
const formulaCode = ref('')
const activeName = ref('0')

function objToList(obj) {
  return Object.entries(obj).map(([key, value]) => {
    let type = 'Object'
    if (typeof value === 'number') {
      type = 'Number'
    }
    if (typeof value === 'string') {
      type = 'String'
    }
    if (typeof value === 'function') {
      type = 'Function'
    }
    if (Array.isArray(value)) {
      type = 'Array'
      try {
        value = JSON.stringify(value)
      } catch (e) {
      // 如果转换失败，保留原始值
      }
    }
    return {
      label: key,
      value: String(value),
      type: type
    }
  })
}

// 表单内字段和全局变量列表，必须使用自定义组件内表单和全局变量，并且排除自身文本框
const formFields = computed(() => {
  const arr = widgetList.value.filter(x => ExcelFields.includes(x.type) && x.id !== selected.value.id).map(x => {
    return {
      label: 'DATA.' + x.options.label,
      value: '表单组件',
      type: x.name
    }
  })
  const config = widgetList.value.find(x => x.type === 'card')
  if (config && Array.isArray(config.components)) {
    const names = config.components.filter(x => ExcelFields.includes(x.type) && x.id !== selected.value.id).map(x => {
      return {
        label: 'DATA.' + x.options.label,
        value: '表单组件',
        type: x.name
      }
    })
    arr.push(...names)
  }
  if (config && config.publicVars) {
    const copypublicVars = JSON.parse(JSON.stringify(config.publicVars))
    strTofunc(copypublicVars)
    arr.push(...objToList(copypublicVars))
  }

  return arr
})

// 保存编辑公式
const handleSave = () => {
  fieldConfig.value.defaultValue = ''
  fieldConfig.value.defaultValueFunc = formulaCode.value
  dialogCode.value = false
}

// 插入变量
const handleInsertVar = (item) => {
  if (item.type === 'Function') {
    // 使用正则表达式匹配括号内的参数列表
    const paramsMatch = item.value.match(/\(([^)]*)\)/)
    // 提取完整参数列表（包含括号）
    const paramsString = paramsMatch ? paramsMatch[0] : '()'
    editorRef.value.insertValue('{' + item.label + '}' + paramsString)
  } else {
    editorRef.value.insertValue('{' + item.label + '}')
  }
}

// 检查表单中自定义组件，显示对于的快速公式按钮
const showFastCodeLinks = computed(() => {
  const links = []
  if (widgetList.value.find(x => x.type === 'card' && x.options.name === 'leave')) {
    links.push(0)
  }
  return links
})

// 使用快速公式
const onFastCode = (n) => {
  editorRef.value.setValue(FastCodes[n])
}

watch(dialogCode, val => {
  if (val) {
    formulaCode.value = fieldConfig.value.defaultValueFunc || ''
  }
})

const limitInput = () => {
  if (fieldConfig.value.maxlength > 20) {
    fieldConfig.value.maxlength = '20'
  }
  if (fieldConfig.value.maxlength < 1) {
    fieldConfig.value.maxlength = '1'
  }
}
</script>
