<template>
  <div class="ace-container">
    <div ref="editorform" class="ep-ace-editor" />
  </div>
</template>

<script>
import ace from 'ace-builds'
// import 'ace-builds/webpack-resolver' // 非webpack环境不需要引入
// import 'ace-builds/src-min-noconflict/theme-monokai' // 默认主题
import 'ace-builds/src-min-noconflict/theme-sqlserver' // 新设主题
import 'ace-builds/src-min-noconflict/mode-javascript' // 默认设置的语言模式
import 'ace-builds/src-min-noconflict/mode-json' //
import 'ace-builds/src-min-noconflict/mode-css' //
import 'ace-builds/src-min-noconflict/ext-language_tools'

import { onMounted, onBeforeUnmount, ref, computed } from 'vue'

export default {
  name: 'CodeEditor',
  props: {
    modelValue: {
      type: String,
      default: ''
    },
    readonly: {
      type: Boolean,
      default: false
    },
    /** 语言模式支持javascript、json、css */
    mode: {
      type: String,
      default: 'javascript'
    },
    /** 是否开启语法检查 */
    userWorker: {
      type: Boolean,
      default: true
    }
  },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    let editor = null
    const editorform = ref(null)
    const codeValue = computed(() => props.modelValue)

    const options = {
      maxLines: 20, // 最大行数，超过会自动出现滚动条
      minLines: 5, // 最小行数，还未到最大行数时，编辑器会自动伸缩大小
      fontSize: 12, // 编辑器内字体大小
      theme: 'ace/theme/sqlserver', // 默认设置的主题
      mode: 'ace/mode/javascript', // 默认设置的语言模式
      tabSize: 2, // 制表符设置为2个空格大小
      readOnly: props.readonly,
      highlightActiveLine: true,
      value: codeValue.value
    }

    onMounted(() => {
      ace.config.set('basePath', 'lib/ace/src-min-noconflict')
      editor = ace.edit(editorform.value, options)
      // 代码提示和自动补全
      editor.setOptions({
        enableSnippets: true,
        enableLiveAutocompletion: true,
        enableBasicAutocompletion: true
      })
      // 设置语言
      if (props.mode === 'json') {
        editor.getSession().setMode('ace/mode/json')
      }
      if (props.mode === 'css') {
        editor.getSession().setMode('ace/mode/css')
      }
      // 语法检查
      editor.getSession().setUseWrapMode(props.userWorker)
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
    return { editorform }
  }
}
</script>

<style lang="scss" scoped>
  .ep-ace-editor {
    min-height: 300px;
  }
</style>
