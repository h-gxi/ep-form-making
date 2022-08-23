<template>
  <el-container class="designer-container">
    <el-aside width="250px">
      <el-card shadow="never">
        <el-tabs v-model="leftTabs" stretch>
          <el-tab-pane label="组件库" name="basic">组件库</el-tab-pane>
          <el-tab-pane label="自定义模板" name="custom">自定义模板</el-tab-pane>
        </el-tabs>
      </el-card>
    </el-aside>
    <el-container>
      <el-header height="52px">
        <el-card shadow="never">
          <el-row justify="space-between">
            <div class="left-toolbar">
              <el-button-group>
                <el-button :type="layoutType === 'PC' ? 'info': ''" @click="changeLayoutType('PC')">
                  PC
                </el-button>
                <el-button :type="layoutType === 'Pad' ? 'info': ''" @click="changeLayoutType('Pad')">
                  Pad
                </el-button>
                <el-button :type="layoutType === 'H5' ? 'info': ''" @click="changeLayoutType('H5')">
                  H5
                </el-button>
              </el-button-group>
            </div>
            <div class="right-toolbar">
              <el-button type="primary" link size="default">
                生成JSON
              </el-button>
              <el-button type="primary" link size="default">
                <svg-icon name="el-view"></svg-icon>预览
              </el-button>
              <el-button type="primary" link size="default">
                <svg-icon name="el-delete"></svg-icon>清空
              </el-button>
            </div>
          </el-row>
        </el-card>
      </el-header>
      <el-main>
        <widget-form :layout-type="layoutType"></widget-form>
      </el-main>
    </el-container>
    <el-aside>
      <el-card shadow="never">
        <el-tabs v-model="rightTabs" stretch>
          <el-tab-pane label="组件属性" name="field">组件属性</el-tab-pane>
          <el-tab-pane label="表单属性" name="form">表单属性</el-tab-pane>
        </el-tabs>
      </el-card>
    </el-aside>
  </el-container>
</template>

<script setup lang="ts">
  import { ref, nextTick, onMounted } from 'vue'

  const leftTabs = ref('basic')
  const rightTabs = ref('field')

  const layoutType = ref('PC')

  const changeLayoutType = (newType:string)=> {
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

  .ep-main {
    padding: 10px;
  }
}
</style>