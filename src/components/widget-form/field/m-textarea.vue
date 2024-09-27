<template>
  <van-field
    v-if="h5"
    ref="fieldRef"
    v-model="fieldModel"
    type="textarea"
    :name="item.options && item.options.name"
    :label="item.options && item.options.label"
    :disabled="item.options && item.options.disabled"
    :readonly="detail || designer || item.options && item.options.readonly"
    :placeholder="detail ? '' : item.options && item.options.placeholder"
    :maxlength="item.options && item.options.maxlength || null"
    :rows="detail ? 1 : item.options && item.options.rows"
    :show-word-limit="item.options && !detail && item.options.showWordLimit"
    :autosize="autosize"
    :required="item.options && !detail && item.options.required"
    :rules="rules"
    :border="!detail"
    :input-align="item.options.inputAlign==='undefined'?undefined:item.options.inputAlign"
    autocomplete="off"
    @focus="handleFocusEvent"
    @blur="handleBlurEvent"
  >
    <template v-if="detail" #input>
      <div style="width: 100%;">
        <div ref="wrapperRef" class="textarea-detail__wrapper" @click.stop="toggle">
          <textarea
            id="van-field"
            ref="inputRef"
            v-model="fieldModel"
            :name="item.options && item.options.name"
            class="van-field__control van-field__control--left"
            :class="[{'van-multi-ellipsis--l3': !expanded}]"
            placeholder=""
            autocomplete="off"
            readonly=""
          />
        </div>
        <div v-if="ellipsis && !item.options.hideTips" class="tips">
          <div v-if="!expanded" class="expanded" @click.stop="expanded=true">{{ item.options.expandTips || '显示全文 >' }}</div>
          <div v-if="expanded" class="noexpanded" @click.stop="expanded=false">{{ item.options.retractTips || '收起 >' }}</div>
        </div>
      </div>
    </template>
  </van-field>
  <widget-form-item
    v-else
    :designer="designer"
    :rules="detail? []:rules"
    :prop="item.options.name"
    :label="item.options.label"
    :selected="selected"
    :index="index"
    :card-index="cardIndex"
  >
    <el-input
      ref="fieldRef"
      v-model="fieldModel"
      type="textarea"
      :disabled="item.options && item.options.disabled"
      :readonly="designer || item.options && item.options.readonly"
      :placeholder="item.options && item.options.placeholder"
      :maxlength="item.options && item.options.maxlength"
      :rows="item.options && item.options.rows"
      :show-word-limit="item.options && item.options.showWordLimit || true"
      :autosize="autosize"
      @focus="handleFocusEvent"
      @blur="handleBlurEvent"
    />
  </widget-form-item>
</template>

<script>
import { ref, computed, watch, nextTick, onMounted } from 'vue'
import { raf, doubleRaf } from '@vant/use'
import props from './props'
import field from './field'

export default {
  name: 'MTextarea',
  props,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const fieldRef = ref(null)

    const wrapperRef = ref(null)
    const inputRef = ref(null)
    const expanded = ref(props.item.options.expanded || false)
    const ellipsis = ref(false) // 内容超出显示

    const adjustTextareaSize = () => {
      const input = inputRef.value
      if (input) {
        input.style.height = 'auto'
        const height = input.scrollHeight
        if (height) {
          input.style.height = `${height}px`

          if (!props.item.options.expanded) { // 展开收起开关
            const maxHeight = height > 75 ? 75 : height
            if (wrapperRef.value) {
              wrapperRef.value.style.height = `${maxHeight}px`
            }
            ellipsis.value = maxHeight === 75
          }
        }
      }
    }

    watch(
      () => [props.modelValue, props.detail],
      () => {
        nextTick(adjustTextareaSize)
      }
    )

    watch(expanded, (value, oldValue) => {
      if (oldValue === null) {
        return
      }
      if (!ellipsis.value) {
        return
      }

      // Use raf: flick when opened in safari
      // Use nextTick: closing animation failed when set `user-select: none`
      const tick = value ? nextTick : raf

      tick(() => {
        if (!inputRef.value || !wrapperRef.value) {
          return
        }

        const { scrollHeight } = inputRef.value
        if (scrollHeight) {
          const contentHeight = `${scrollHeight}px`
          const minHeight = scrollHeight > 75 ? '75px' : contentHeight
          wrapperRef.value.style.height = value ? minHeight : contentHeight

          // use double raf to ensure animation can start
          doubleRaf(() => {
            if (wrapperRef.value) {
              wrapperRef.value.style.height = value ? contentHeight : minHeight
            }
          })
        }
      })
    })

    const toggle = () => {
      if (!ellipsis.value) {
        return
      }
      if (expanded.value) {
        expanded.value = false
      } else {
        expanded.value = true
      }
    }

    const autosize = computed(() => {
      if (props.h5) {
        return props.item.options.autosize
      }
      if (props.item.options.autosize) {
        return { minRows: props.item.options.rows, maxRows: 7 }
      }
      return false
    })

    onMounted(() => {
      nextTick(adjustTextareaSize)
    })

    return {
      fieldRef,
      wrapperRef,
      inputRef,
      expanded,
      ellipsis,
      toggle,
      autosize,
      ...field(props, emit)
    }
  }
}
</script>
