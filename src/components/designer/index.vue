<template>
  <el-container class="designer-container">
    <el-aside width="250px">
      <widget-panel />
    </el-aside>
    <el-container>
      <el-header height="52px">
        <el-card shadow="never">
          <el-row justify="space-between">
            <div class="left-toolbar">
              <el-button-group>
                <el-button :type="layoutType === 'PC' ? 'info': ''" @click="changeLayoutType('PC')">
                  <el-icon><i-ep-monitor /></el-icon>
                  <span>PC</span>
                </el-button>
                <el-button :type="layoutType === 'Pad' ? 'info': ''" @click="changeLayoutType('Pad')">
                  <el-icon><i-ep-cellphone /></el-icon>
                  <span>Pad</span>
                </el-button>
                <el-button :type="layoutType === 'H5' ? 'info': ''" @click="changeLayoutType('H5')">
                  <el-icon><i-ep-iphone /></el-icon>
                  <span>H5</span>
                </el-button>
              </el-button-group>
            </div>
            <div class="right-toolbar">
              <el-button type="primary" link size="default">
                <span>生成JSON</span>
              </el-button>
              <el-button type="primary" link size="default">
                <el-icon><i-ep-view /></el-icon>
                <span>预览</span>
              </el-button>
              <el-button type="primary" link size="default">
                <el-icon><i-ep-delete /></el-icon>
                <span>清空</span>
              </el-button>
            </div>
          </el-row>
        </el-card>
      </el-header>
      <el-main>
        <widget-form :layout-type="layoutType" />
      </el-main>
    </el-container>
    <el-aside>
      <el-card shadow="never">
        <el-tabs v-model="rightTabs" stretch>
          <el-tab-pane name="field">
            <template #label>
              <el-icon><i-ep-link /></el-icon>
              <span>组件属性</span>
            </template>
            组件属性
          </el-tab-pane>
          <el-tab-pane name="form">
            <template #label>
              <el-icon><i-ep-setting /></el-icon>
              <span>表单属性</span>
            </template>
            表单属性
          </el-tab-pane>
        </el-tabs>
      </el-card>
    </el-aside>
  </el-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const rightTabs = ref('field')

const layoutType = ref('PC')

const changeLayoutType = (newType:string) => {
  layoutType.value = newType
}

</script>

<style lang="scss">
.designer-container {
  height: 100%;
  padding: 10px;

  .ep-card {
    height: 100%;

    .ep-card__header, .ep-card__body {
      padding: 10px;
    }
    .card-header {
      display: flex;
    }
  }

  .ep-header {
    padding: 0 10px;
  }

  .ep-button.is-link {
    padding: 8px 0;
  }

  .ep-button [class*=ep-icon] + span {
    margin-left: 0;
  }

  .ep-main {
    padding: 10px;
  }
}
</style>
