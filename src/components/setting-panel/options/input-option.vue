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
      <code-editor-formula v-model="formulaCode" />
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
              <li v-for="item in formFields" :key="item.key">
                <el-link underline="never">{{ item.key }}</el-link>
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
            <li>配合自定义组件内使用，支持公共变量设定</li>
            <li>简单公式计算：SUM({基本工资}, {加班工资})</li>
          </ul>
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
import { ref, defineProps, toRefs, computed } from 'vue'
import baseOption from './base-option.vue'
import propsDefinition from './props'
const props = defineProps(propsDefinition)
const { selected, fieldConfig, formConfig } = toRefs(props)
const dialogCode = ref(false)
const formulaCode = ref(`SUM(
      MAP(
        // 生成日期范围
        ARRAY({日期差}({请假开始日期}, {请假结束日期}) + 1, 
              (_, i) => new Date(
                {请假开始日期}.getFullYear(),
                {请假开始日期}.getMonth(),
                {请假开始日期}.getDate() + i
              )),
        
        // 每天计算三餐
        date => SUM(
          // 早餐
          IF(
            {在请假期间}({创建日期}(date, {早餐时段}[0])),
            {早餐价格}, 
            0
          ),
          
          // 午餐
          IF(
            {在请假期间}({创建日期}(date, {午餐时段}[0])),
            {午餐价格}, 
            0
          ),
          
          // 晚餐
          IF(
            {在请假期间}({创建日期}(date, {晚餐时段}[0])),
            {晚餐价格}, 
            0
          )
        )
      )
    )`)

const activeName = ref('0')

// 生成表单内字段和全局变量列表
const formFields = ref([
  { key: 'DATA.请假类型', value: 'Type' },
  { key: 'DATA.开始时间', value: 'BTime' },
  { key: 'DATA.结束时间', value: 'ETime' },
  { key: 'DATA.请假时长', value: 'leaveDays' },
  { key: '早餐时段', value: [7, 9] },
  { key: '午餐时段', value: [11, 13] },
  { key: '晚餐时段', value: [17, 19] },
  { key: '早餐价格', value: 5.00 },
  { key: '午餐价格', value: 10.00 },
  { key: '晚餐价格', value: 15.00 },
  { key: '创建日期', value: (date, hours) => {
    const d = new Date(date)
    d.setHours(hours, 0, 0, 0)
    return d
  } },
  { key: '日期差', value: (date1, date2) => {
    return Math.ceil(Math.abs(date2 - date1) / (1000 * 60 * 60 * 24))
  } },
  { key: '在请假期间', value: (time) => {
    return time >= this.publicVars['请假开始日期'] &&
             time <= this.publicVars['请假结束日期']
  } }
])

// 保存编辑公式
const handleSave = () => {
  fieldConfig.value.defaultValue = ''
  fieldConfig.value.defaultValueFunc = formulaCode.value
  dialogCode.value = false
}

const limitInput = () => {
  if (fieldConfig.value.maxlength > 20) {
    fieldConfig.value.maxlength = '20'
  }
  if (fieldConfig.value.maxlength < 1) {
    fieldConfig.value.maxlength = '1'
  }
}
</script>
