<template>
  <div class="ace-container">
    <div ref="editorRef" class="ep-ace-editor" />
  </div>
</template>

<script>
import { onMounted, onBeforeUnmount, ref, computed, watch } from 'vue'
import ace from 'ace-builds'
import 'ace-builds/src-min-noconflict/mode-text'
import 'ace-builds/src-noconflict/theme-eclipse' // 导入主题
import 'ace-builds/src-noconflict/ext-language_tools' // 可选，代码提示等功能

export default {
  name: 'CodeEditorFormula',
  props: {
    modelValue: {
      type: String,
      default: ''
    }
  },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    let editor = null
    const editorRef = ref(null)
    const codeValue = computed(() => props.modelValue)

    const options = {
      mode: `ace/mode/text`, // 设置语法模式
      theme: 'ace/theme/eclipse', // 设置主题
      fontSize: 14, // 字体大小
      showPrintMargin: false, // 隐藏边线
      showGutter: false, // 不显示行号
      enableBasicAutocompletion: true, // 启用自动补全
      enableLiveAutocompletion: true, // 实时补全
      maxLines: 18, // 最大行数，超过会自动出现滚动条
      minLines: 18, // 最小行数，还未到最大行数时，编辑器会自动伸缩大小
      tabSize: 2, // 制表符设置为2个空格大小
      highlightActiveLine: true,
      value: codeValue.value
    }

    watch(codeValue, (val) => {
      if (editor && val !== editor.getValue()) {
        editor.setValue(val)
      }
    })

    onMounted(() => {
      ace.config.set(
        'basePath',
        'https://fastly.jsdelivr.net/npm/ace-builds@1.32.3/src-noconflict/'
      )
      editor = window.ace.edit(editorRef.value, options)

      // 数据更新
      editor.on('change', () => {
        if (emit) {
          emit('update:modelValue', editor.getValue())
        }
      })
    })
    onBeforeUnmount(() => {
      editor.destroy()
    })

    // 插入数据
    const insertValue = (text) => {
      const cursor = editor.getCursorPosition()
      editor.session.insert(cursor, String(text))
    }

    // 覆盖内容
    const setValue = (text) => {
      editor.session.setValue(String(text))
    }
    return { editorRef, insertValue, setValue }
  }
}
</script>

