<template>
  <el-container ref="designerMain" class="designer-container" :class="[layoutType+'-layout']">
    <el-aside width="250px">
      <widget-panel :scroller-height="scrollerHeight-40" />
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
        <widget-form :max-width="maxWidth" :scroller-height="scrollerHeight-112" />
      </el-main>
    </el-container>
    <el-aside>
      <setting-panel :layout-type="layoutType" :scroller-height="scrollerHeight-40" />
    </el-aside>
  </el-container>
</template>

<script setup>
import { ref, reactive, computed, nextTick, onMounted, toRefs } from 'vue'
import { addWindowResizeHandler } from '~/utils/util'

const designerMain = ref(null)
const scrollerHeight = ref(0)

const setScrollerHeight = () => {
  scrollerHeight.value = designerMain.value.$el.offsetHeight
}

onMounted(() => {
  setScrollerHeight()
})

addWindowResizeHandler(() => {
  nextTick(() => {
    setScrollerHeight()
  })
})

const layoutType = ref('PC')

/** 切换平台类型 */
const changeLayoutType = (newType) => {
  layoutType.value = newType
}

const maxWidth = computed(() => {
  if (layoutType.value === 'Pad') {
    return '820px'
  }
  if (layoutType.value === 'H5') {
    return '390px'
  }
  return 0
})

</script>

<style lang="scss">
.designer-container {
  height: 100%;
  padding: 10px;

  .ep-card {
    margin: auto;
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
