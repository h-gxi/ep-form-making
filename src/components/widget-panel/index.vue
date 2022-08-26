<template>
  <div class="widget-panel-container">
    <el-card shadow="never">
      <el-scrollbar :style="{height: panelHeight}">
        <el-tabs v-model="leftTabs" stretch>
          <el-tab-pane name="basic">
            <template #label>
              <el-icon><i-ep-set-up /></el-icon>
              <span>组件库</span>
            </template>
            <el-collapse v-model="activeNames">
              <el-collapse-item name="1" title="基础字段">
                <draggable
                  tag="ul"
                  :list="basicFields"
                  item-key="type"
                  :group="{name: 'dragGroup', pull: 'clone', put: false}"
                  :move="checkFieldMove"
                  :clone="handleFieldWidgetClone"
                  ghost-class="ghost"
                  :sort="false"
                >
                  <template #item="{ element: el }">
                    <li class="field-widget-item" :title="el.name" @dblclick="addContainer(el)">
                      <svg-icon :name="el.icon" />
                      <span>{{ el.name }}</span>
                    </li>
                  </template>
                </draggable>
              </el-collapse-item>
              <el-collapse-item name="2" title="布局字段">
                <draggable tag="ul" :list="layoutComponents" item-key="type" :group="{name: 'dragGroup', pull: 'clone', put: false}">
                  <template #item="{ element: el }">
                    <li class="field-widget-item" :title="el.name" @dblclick="addContainer(el)">
                      <svg-icon :name="el.icon" />
                      <span>{{ el.name }}</span>
                    </li>
                  </template>
                </draggable>
              </el-collapse-item>
            </el-collapse>
          </el-tab-pane>
          <el-tab-pane name="custom">
            <template #label>
              <el-icon><i-ep-guide /></el-icon>
              <span>表单模板</span>
            </template>
          </el-tab-pane>
        </el-tabs>
      </el-scrollbar>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import draggable from 'vuedraggable'
import { basicFields, layoutComponents } from '~/config/widgetsConfig'

const props = defineProps({
  layoutType: {
    type: String,
    required: true
  },
  scrollerHeight: {
    type: Number,
    default: 0
  }
})

const panelHeight = computed(() => {
  return props.scrollerHeight + 'px'
})

const leftTabs = ref('basic')
const activeNames = ref(['1', '2', '3'])

const checkFieldMove = (evt: any) => {
  console.log('checkFieldMove :>> ', evt)
  return true
}

const handleFieldWidgetClone = (origin: any) => {
  console.log('handleFieldWidgetClone :>> ', origin)
  return origin
}

const addContainer = (env: object) => {
  console.log('env :>> ', env)
}

</script>

<style lang="scss">
.widget-panel-container {
  height: 100%;

  .field-widget-item {
    display: block;
    height: 28px;
    line-height: 28px;
    width: 48%;
    float: left;
    margin: 1%;
    cursor: move;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
    background: #F1F2F3;
    border: 1px solid #F4F6FC;

    &:hover {
      background: #F4F6FC;
      outline: 1px solid var(--ep-color-primary);
    }
  }

  .ep-collapse-item__content {
    padding-bottom: 6px;
  }
}

</style>
