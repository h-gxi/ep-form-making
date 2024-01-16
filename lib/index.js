import "ace-builds";
import "ace-builds/src-min-noconflict/ext-language_tools";
import { ref, computed, onMounted, onBeforeUnmount, openBlock, createElementBlock, createElementVNode, watch, resolveComponent, Fragment, createVNode, withCtx, createTextVNode, createBlock, mergeProps, toRefs, inject, unref, createCommentVNode, renderSlot, renderList, toDisplayString, normalizeClass, withDirectives, vShow, getCurrentInstance, normalizeStyle, resolveDynamicComponent, reactive, TransitionGroup, createSlots, provide, withModifiers, nextTick, onUnmounted, getCurrentScope, onScopeDispose, effectScope, shallowRef, Teleport, Transition, pushScopeId, popScopeId } from "vue";
import draggable from "@marshallswain/vuedraggable";
import { Toast, ImagePreview } from "vant";
import moment from "moment";
import _ from "lodash";
import axios from "axios";
import { ElMessageBox, ElMessage } from "element-plus";
const index_vue_vue_type_style_index_0_scoped_d53a3138_lang = "";
const _export_sfc = (sfc, props2) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props2) {
    target[key] = val;
  }
  return target;
};
const _sfc_main$C = {
  name: "CodeEditor",
  props: {
    modelValue: {
      type: String,
      default: ""
    },
    readonly: {
      type: Boolean,
      default: false
    },
    /** 语言模式支持javascript、json、css */
    mode: {
      type: String,
      default: "javascript"
    },
    /** 是否开启语法检查 */
    userWorker: {
      type: Boolean,
      default: true
    }
  },
  emits: ["update:modelValue"],
  setup(props2, { emit }) {
    let editor = null;
    const editorform = ref(null);
    const codeValue = computed(() => props2.modelValue);
    const options2 = {
      maxLines: 20,
      // 最大行数，超过会自动出现滚动条
      minLines: 5,
      // 最小行数，还未到最大行数时，编辑器会自动伸缩大小
      fontSize: 12,
      // 编辑器内字体大小
      theme: "ace/theme/sqlserver",
      // 默认设置的主题
      mode: "ace/mode/javascript",
      // 默认设置的语言模式
      tabSize: 2,
      // 制表符设置为2个空格大小
      readOnly: props2.readonly,
      highlightActiveLine: true,
      value: codeValue.value
    };
    onMounted(() => {
      window.ace.config.set("basePath", "lib/ace/src-min-noconflict");
      editor = window.ace.edit(editorform.value, options2);
      editor.setOptions({
        enableSnippets: true,
        enableLiveAutocompletion: true,
        enableBasicAutocompletion: true
      });
      editor.getSession().setUseWrapMode(props2.userWorker);
      editor.on("change", () => {
        if (emit) {
          emit("update:modelValue", editor.getValue());
        }
      });
    });
    onBeforeUnmount(() => {
      editor.destroy();
    });
    return { editorform };
  }
};
const _hoisted_1$f = { class: "ace-container" };
const _hoisted_2$e = {
  ref: "editorform",
  class: "ep-ace-editor"
};
function _sfc_render$n(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", _hoisted_1$f, [
    createElementVNode("div", _hoisted_2$e, null, 512)
  ]);
}
const CodeEditor = /* @__PURE__ */ _export_sfc(_sfc_main$C, [["render", _sfc_render$n], ["__scopeId", "data-v-d53a3138"]]);
const eventEditor_vue_vue_type_style_index_0_lang = "";
const _sfc_main$B = {
  props: {
    name: {
      type: String,
      default: ""
    },
    eventName: {
      type: String,
      default: null
    },
    eventParams: {
      type: Array,
      default: null
    },
    modelValue: {
      type: String,
      default: ""
    }
  },
  emits: ["update:modelValue"],
  setup(props2, { emit }) {
    const dialogCode = ref(false);
    const eventCode = ref("");
    watch(() => props2.modelValue, (value) => {
      eventCode.value = value;
    }, { immediate: true });
    const eventHeader = computed(() => {
      let parms = "";
      if (props2.eventParams) {
        parms = props2.eventParams.join(", ");
      }
      return `${props2.name}.${props2.eventName}(${parms}) {`;
    });
    const handlerShow = () => {
      dialogCode.value = true;
    };
    const handleSave = () => {
      emit("update:modelValue", eventCode.value);
      dialogCode.value = false;
    };
    return {
      dialogCode,
      eventCode,
      eventHeader,
      handlerShow,
      handleSave
    };
  }
};
const _hoisted_1$e = /* @__PURE__ */ createElementVNode("span", null, "编写代码", -1);
const _hoisted_2$d = { class: "dialog-footer" };
function _sfc_render$m(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_Edit = resolveComponent("Edit");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_alert = resolveComponent("el-alert");
  const _component_code_editor = resolveComponent("code-editor");
  const _component_el_dialog = resolveComponent("el-dialog");
  return openBlock(), createElementBlock(Fragment, null, [
    createVNode(_component_el_form_item, {
      class: "ep-eventItem",
      label: $props.eventName
    }, {
      default: withCtx(() => [
        createVNode(_component_el_button, {
          type: "info",
          link: "",
          onClick: $setup.handlerShow
        }, {
          default: withCtx(() => [
            createVNode(_component_el_icon, { class: "m-icon" }, {
              default: withCtx(() => [
                createVNode(_component_Edit)
              ]),
              _: 1
            }),
            _hoisted_1$e
          ]),
          _: 1
        }, 8, ["onClick"])
      ]),
      _: 1
    }, 8, ["label"]),
    createVNode(_component_el_dialog, {
      modelValue: $setup.dialogCode,
      "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.dialogCode = $event),
      title: "组件事件处理",
      "close-on-click-modal": false,
      "close-on-press-escape": false,
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("span", _hoisted_2$d, [
          createVNode(_component_el_button, {
            type: "primary",
            onClick: $setup.handleSave
          }, {
            default: withCtx(() => [
              createTextVNode("确定")
            ]),
            _: 1
          }, 8, ["onClick"]),
          createVNode(_component_el_button, {
            type: "primary",
            onClick: _cache[1] || (_cache[1] = ($event) => $setup.dialogCode = false)
          }, {
            default: withCtx(() => [
              createTextVNode("关闭")
            ]),
            _: 1
          })
        ])
      ]),
      default: withCtx(() => [
        createVNode(_component_el_alert, {
          type: "info",
          closable: false,
          title: $setup.eventHeader
        }, null, 8, ["title"]),
        createVNode(_component_code_editor, {
          modelValue: $setup.eventCode,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.eventCode = $event),
          mode: "javascript"
        }, null, 8, ["modelValue"]),
        createVNode(_component_el_alert, {
          type: "info",
          closable: false,
          title: "}"
        })
      ]),
      _: 1
    }, 8, ["modelValue"])
  ], 64);
}
const EventEditor = /* @__PURE__ */ _export_sfc(_sfc_main$B, [["render", _sfc_render$m]]);
const optionItems_vue_vue_type_style_index_0_lang = "";
const _sfc_main$A = {
  components: { draggable },
  props: {
    type: {
      type: String,
      default: ""
    },
    optionItems: {
      type: Array,
      default: null
    }
  },
  emits: ["update:optionItems"],
  setup(props2, { emit }) {
    const options2 = computed(() => props2.optionItems || []);
    const optionsJSON = ref(JSON.stringify(props2.optionItems || [], null, "  "));
    const addOption = () => {
      const last = options2.value[options2.value.length - 1];
      if (last) {
        if (last.value) {
          const label = `${props2.type} ${Number(last.value) + 1}`;
          options2.value.push({ label, value: Number(last.value) + 1 });
        }
      } else {
        const label = `${props2.type} ${options2.value.length + 1}`;
        options2.value.push({ label, value: options2.value.length + 1 });
      }
    };
    const deleteOption = (e, i) => {
      options2.value.splice(i, 1);
    };
    const dialogOption = ref(false);
    const handleClose = () => {
      optionsJSON.value = JSON.stringify(props2.optionItems || [], null, "  ");
      dialogOption.value = false;
    };
    const handleSave = () => {
      dialogOption.value = false;
      emit("update:optionItems", JSON.parse(optionsJSON.value));
    };
    return {
      options: options2,
      optionsJSON,
      addOption,
      deleteOption,
      dialogOption,
      handleClose,
      handleSave
    };
  }
};
const _hoisted_1$d = /* @__PURE__ */ createElementVNode("span", null, "选项设置", -1);
const _hoisted_2$c = /* @__PURE__ */ createElementVNode("span", null, "添加选项", -1);
const _hoisted_3$9 = { class: "dialog-footer" };
function _sfc_render$l(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_el_divider = resolveComponent("el-divider");
  const _component_CirclePlus = resolveComponent("CirclePlus");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_link = resolveComponent("el-link");
  const _component_Operation = resolveComponent("Operation");
  const _component_el_col = resolveComponent("el-col");
  const _component_el_input = resolveComponent("el-input");
  const _component_Minus = resolveComponent("Minus");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_row = resolveComponent("el-row");
  const _component_draggable = resolveComponent("draggable");
  const _component_code_editor = resolveComponent("code-editor");
  const _component_el_dialog = resolveComponent("el-dialog");
  return openBlock(), createElementBlock(Fragment, null, [
    createVNode(_component_el_divider, null, {
      default: withCtx(() => [
        createTextVNode("选项")
      ]),
      _: 1
    }),
    $props.type === "cascader" ? (openBlock(), createBlock(_component_el_link, {
      key: 0,
      class: "ep-link-option",
      underline: false,
      onClick: _cache[0] || (_cache[0] = ($event) => $setup.dialogOption = true)
    }, {
      default: withCtx(() => [
        createVNode(_component_el_icon, { class: "m-icon" }, {
          default: withCtx(() => [
            createVNode(_component_CirclePlus)
          ]),
          _: 1
        }),
        _hoisted_1$d
      ]),
      _: 1
    })) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
      createVNode(_component_draggable, mergeProps({
        tag: "ul",
        list: $setup.options,
        "item-key": "id"
      }, { group: "optionsGroup", ghostClass: "ghost", handle: ".ep-drag-option" }), {
        item: withCtx(({ element: option, index: idx }) => [
          createVNode(_component_el_row, {
            justify: "space-around",
            align: "middle"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_col, {
                span: 3,
                class: "ep-drag-option"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_icon, { class: "m-icon" }, {
                    default: withCtx(() => [
                      createVNode(_component_Operation)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              createVNode(_component_el_col, { span: 16 }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: option.label,
                    "onUpdate:modelValue": ($event) => option.label = $event
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                _: 2
              }, 1024),
              createVNode(_component_el_col, { span: 1 }),
              createVNode(_component_el_col, { span: 3 }, {
                default: withCtx(() => [
                  createVNode(_component_el_button, {
                    type: "danger",
                    circle: "",
                    plain: "",
                    size: "small",
                    onClick: ($event) => $setup.deleteOption(option, idx)
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_icon, { class: "m-icon" }, {
                        default: withCtx(() => [
                          createVNode(_component_Minus)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 2
                  }, 1032, ["onClick"])
                ]),
                _: 2
              }, 1024)
            ]),
            _: 2
          }, 1024)
        ]),
        _: 1
      }, 16, ["list"]),
      createVNode(_component_el_link, {
        class: "ep-link-option",
        underline: false,
        onClick: $setup.addOption
      }, {
        default: withCtx(() => [
          createVNode(_component_el_icon, { class: "m-icon" }, {
            default: withCtx(() => [
              createVNode(_component_CirclePlus)
            ]),
            _: 1
          }),
          _hoisted_2$c
        ]),
        _: 1
      }, 8, ["onClick"])
    ], 64)),
    createVNode(_component_el_dialog, {
      modelValue: $setup.dialogOption,
      "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.dialogOption = $event),
      title: "导入选项",
      "before-close": $setup.handleClose,
      "close-on-click-modal": false,
      "close-on-press-escape": false,
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("span", _hoisted_3$9, [
          createVNode(_component_el_button, {
            type: "primary",
            onClick: $setup.handleSave
          }, {
            default: withCtx(() => [
              createTextVNode("保存")
            ]),
            _: 1
          }, 8, ["onClick"])
        ])
      ]),
      default: withCtx(() => [
        createVNode(_component_code_editor, {
          modelValue: $setup.optionsJSON,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.optionsJSON = $event),
          mode: "json"
        }, null, 8, ["modelValue"])
      ]),
      _: 1
    }, 8, ["modelValue", "before-close"]),
    createVNode(_component_el_divider)
  ], 64);
}
const OptionItems = /* @__PURE__ */ _export_sfc(_sfc_main$A, [["render", _sfc_render$l]]);
const _hoisted_1$c = {
  key: 0,
  class: "label-switch color-g9"
};
const _sfc_main$z = {
  __name: "base-option",
  props: {
    id: {
      type: String,
      default: ""
    },
    fieldConfig: {
      type: Object,
      default: null
    },
    formConfig: {
      type: Object,
      default: null
    }
  },
  setup(__props) {
    const props2 = __props;
    const { fieldConfig, formConfig } = toRefs(props2);
    const nameReadonly = inject("nameReadonly", false);
    const usedConditionIds = inject("usedConditionIds", null);
    const isDisabled = computed(() => {
      if (usedConditionIds && usedConditionIds.includes(props2.id)) {
        return true;
      }
      return false;
    });
    const requiredEdit = computed(() => {
      if (formConfig.value.useTemplate) {
        return true;
      }
      if (fieldConfig.value.isReadonly) {
        return true;
      }
      return false;
    });
    return (_ctx, _cache) => {
      const _component_el_input = resolveComponent("el-input");
      const _component_el_tooltip = resolveComponent("el-tooltip");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_slider = resolveComponent("el-slider");
      const _component_el_switch = resolveComponent("el-switch");
      return openBlock(), createElementBlock(Fragment, null, [
        !unref(formConfig).useTemplate && !unref(fieldConfig).isReadonly ? (openBlock(), createBlock(_component_el_form_item, {
          key: 0,
          label: "组件名称",
          prop: "name"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tooltip, {
              effect: "light",
              content: "组件名称必须唯一名称",
              placement: "bottom"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: unref(fieldConfig).name,
                  "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(fieldConfig).name = $event),
                  disabled: unref(nameReadonly)
                }, null, 8, ["modelValue", "disabled"])
              ]),
              _: 1
            })
          ]),
          _: 1
        })) : createCommentVNode("", true),
        unref(formConfig).flex ? (openBlock(), createBlock(_component_el_form_item, {
          key: 1,
          label: "组件宽度"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_slider, {
              modelValue: unref(fieldConfig).width,
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(fieldConfig).width = $event),
              style: { padding: "0 5px" },
              step: 2,
              marks: { 50: "" }
            }, null, 8, ["modelValue"])
          ]),
          _: 1
        })) : createCommentVNode("", true),
        unref(fieldConfig).label !== void 0 ? (openBlock(), createBlock(_component_el_form_item, {
          key: 2,
          label: "标签名称"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_input, {
              modelValue: unref(fieldConfig).label,
              "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(fieldConfig).label = $event)
            }, null, 8, ["modelValue"])
          ]),
          _: 1
        })) : createCommentVNode("", true),
        unref(fieldConfig).placeholder !== void 0 && unref(fieldConfig).type !== "number" ? (openBlock(), createBlock(_component_el_form_item, {
          key: 3,
          label: "占位提示"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_input, {
              modelValue: unref(fieldConfig).placeholder,
              "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(fieldConfig).placeholder = $event)
            }, null, 8, ["modelValue"])
          ]),
          _: 1
        })) : createCommentVNode("", true),
        renderSlot(_ctx.$slots, "default"),
        unref(fieldConfig).readonly !== void 0 ? (openBlock(), createBlock(_component_el_form_item, {
          key: 4,
          label: "只读"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_switch, {
              modelValue: unref(fieldConfig).readonly,
              "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => unref(fieldConfig).readonly = $event)
            }, null, 8, ["modelValue"])
          ]),
          _: 1
        })) : createCommentVNode("", true),
        unref(fieldConfig).disabled !== void 0 ? (openBlock(), createBlock(_component_el_form_item, {
          key: 5,
          label: "禁用"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_switch, {
              modelValue: unref(fieldConfig).disabled,
              "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => unref(fieldConfig).disabled = $event)
            }, null, 8, ["modelValue"])
          ]),
          _: 1
        })) : createCommentVNode("", true),
        unref(fieldConfig).clearable !== void 0 ? (openBlock(), createBlock(_component_el_form_item, {
          key: 6,
          label: "一键清空"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tooltip, {
              effect: "light",
              content: "H5表单中不生效",
              placement: "right"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_switch, {
                  modelValue: unref(fieldConfig).clearable,
                  "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => unref(fieldConfig).clearable = $event)
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            })
          ]),
          _: 1
        })) : createCommentVNode("", true),
        unref(fieldConfig).required !== void 0 ? (openBlock(), createBlock(_component_el_form_item, {
          key: 7,
          label: "必填字段"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_switch, {
              modelValue: unref(fieldConfig).required,
              "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => unref(fieldConfig).required = $event),
              disabled: requiredEdit.value || isDisabled.value
            }, null, 8, ["modelValue", "disabled"]),
            isDisabled.value ? (openBlock(), createElementBlock("span", _hoisted_1$c, "(勾选后可作为流程条件)")) : createCommentVNode("", true)
          ]),
          _: 1
        })) : createCommentVNode("", true),
        unref(fieldConfig).required !== void 0 ? (openBlock(), createBlock(_component_el_form_item, {
          key: 8,
          label: "校验提示"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_input, {
              modelValue: unref(fieldConfig).requiredMessage,
              "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => unref(fieldConfig).requiredMessage = $event),
              disabled: !unref(fieldConfig).required
            }, null, 8, ["modelValue", "disabled"])
          ]),
          _: 1
        })) : createCommentVNode("", true)
      ], 64);
    };
  }
};
const _sfc_main$y = {
  __name: "input-option",
  props: {
    id: {
      type: String,
      default: ""
    },
    fieldConfig: {
      type: Object,
      default: null
    },
    formConfig: {
      type: Object,
      default: null
    }
  },
  setup(__props) {
    const props2 = __props;
    const { fieldConfig, formConfig } = toRefs(props2);
    const inputTypeChange = (val) => {
      if (val === "number") {
        fieldConfig.value.defaultValue = "0";
        fieldConfig.value.placeholder = "";
      } else {
        fieldConfig.value.defaultValue = "";
      }
    };
    const inputNumberValue = computed({
      get() {
        return Number(fieldConfig.value.defaultValue);
      },
      set(val) {
        fieldConfig.value.defaultValue = String(val);
      }
    });
    const defaultValueEdit = computed(() => {
      if (fieldConfig.value.defaultValue === void 0) {
        return false;
      }
      return true;
    });
    return (_ctx, _cache) => {
      const _component_el_option = resolveComponent("el-option");
      const _component_el_select = resolveComponent("el-select");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_input_number = resolveComponent("el-input-number");
      const _component_el_input = resolveComponent("el-input");
      return openBlock(), createBlock(_sfc_main$z, {
        id: __props.id,
        "field-config": unref(fieldConfig),
        "form-config": unref(formConfig)
      }, {
        default: withCtx(() => [
          !unref(formConfig).useTemplate ? (openBlock(), createBlock(_component_el_form_item, {
            key: 0,
            label: "输入类型"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_select, {
                modelValue: unref(fieldConfig).type,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(fieldConfig).type = $event),
                onChange: inputTypeChange
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_option, {
                    label: "文本(text)",
                    value: "text"
                  }),
                  createVNode(_component_el_option, {
                    label: "数字(number)",
                    value: "number"
                  })
                ]),
                _: 1
              }, 8, ["modelValue"])
            ]),
            _: 1
          })) : createCommentVNode("", true),
          defaultValueEdit.value ? (openBlock(), createBlock(_component_el_form_item, {
            key: 1,
            label: "默认值"
          }, {
            default: withCtx(() => [
              unref(fieldConfig).type === "number" ? (openBlock(), createBlock(_component_el_input_number, {
                key: 0,
                modelValue: inputNumberValue.value,
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => inputNumberValue.value = $event),
                min: unref(fieldConfig).min,
                max: unref(fieldConfig).max
              }, null, 8, ["modelValue", "min", "max"])) : unref(fieldConfig).type === "text" ? (openBlock(), createBlock(_component_el_input, {
                key: 1,
                modelValue: unref(fieldConfig).defaultValue,
                "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(fieldConfig).defaultValue = $event),
                type: "text",
                maxlength: unref(fieldConfig).maxlength
              }, null, 8, ["modelValue", "maxlength"])) : (openBlock(), createBlock(_component_el_input, {
                key: 2,
                modelValue: unref(fieldConfig).defaultValue,
                "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(fieldConfig).defaultValue = $event)
              }, null, 8, ["modelValue"]))
            ]),
            _: 1
          })) : createCommentVNode("", true),
          unref(fieldConfig).append !== void 0 ? (openBlock(), createBlock(_component_el_form_item, {
            key: 2,
            label: "后置内容"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_input, {
                modelValue: unref(fieldConfig).append,
                "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => unref(fieldConfig).append = $event),
                placeholder: "请输入后置显示文字"
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          })) : createCommentVNode("", true),
          unref(fieldConfig).maxlength !== void 0 && unref(fieldConfig).type !== "number" ? (openBlock(), createBlock(_component_el_form_item, {
            key: 3,
            label: "长度限制"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_input, {
                modelValue: unref(fieldConfig).maxlength,
                "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => unref(fieldConfig).maxlength = $event),
                placeholder: "最大字符长度"
              }, {
                append: withCtx(() => [
                  createTextVNode("个字符")
                ]),
                _: 1
              }, 8, ["modelValue"])
            ]),
            _: 1
          })) : createCommentVNode("", true),
          unref(fieldConfig).type === "number" ? (openBlock(), createBlock(_component_el_form_item, {
            key: 4,
            label: "最小值"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_input_number, {
                modelValue: unref(fieldConfig).min,
                "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => unref(fieldConfig).min = $event),
                min: 0,
                max: unref(fieldConfig).max,
                "controls-position": "right"
              }, null, 8, ["modelValue", "max"])
            ]),
            _: 1
          })) : createCommentVNode("", true),
          unref(fieldConfig).type === "number" ? (openBlock(), createBlock(_component_el_form_item, {
            key: 5,
            label: "最大值"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_input_number, {
                modelValue: unref(fieldConfig).max,
                "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => unref(fieldConfig).max = $event),
                min: unref(fieldConfig).min,
                max: 999999999,
                "controls-position": "right"
              }, null, 8, ["modelValue", "min"])
            ]),
            _: 1
          })) : createCommentVNode("", true)
        ]),
        _: 1
      }, 8, ["id", "field-config", "form-config"]);
    };
  }
};
const _sfc_main$x = {
  __name: "textarea-option",
  props: {
    id: {
      type: String,
      default: ""
    },
    fieldConfig: {
      type: Object,
      default: null
    },
    formConfig: {
      type: Object,
      default: null
    }
  },
  setup(__props) {
    const props2 = __props;
    const { fieldConfig, formConfig } = toRefs(props2);
    const defaultValueEdit = computed(() => {
      if (fieldConfig.value.defaultValue === void 0) {
        return false;
      }
      return true;
    });
    return (_ctx, _cache) => {
      const _component_el_input = resolveComponent("el-input");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_input_number = resolveComponent("el-input-number");
      const _component_el_switch = resolveComponent("el-switch");
      return openBlock(), createBlock(_sfc_main$z, {
        id: __props.id,
        "field-config": unref(fieldConfig),
        "form-config": unref(formConfig)
      }, {
        default: withCtx(() => [
          defaultValueEdit.value ? (openBlock(), createBlock(_component_el_form_item, {
            key: 0,
            label: "默认值"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_input, {
                modelValue: unref(fieldConfig).defaultValue,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(fieldConfig).defaultValue = $event)
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          })) : createCommentVNode("", true),
          unref(fieldConfig).maxlength !== void 0 && unref(fieldConfig).type !== "number" ? (openBlock(), createBlock(_component_el_form_item, {
            key: 1,
            label: "长度限制"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_input, {
                modelValue: unref(fieldConfig).maxlength,
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(fieldConfig).maxlength = $event),
                placeholder: "最大字符长度"
              }, {
                append: withCtx(() => [
                  createTextVNode("个字符")
                ]),
                _: 1
              }, 8, ["modelValue"])
            ]),
            _: 1
          })) : createCommentVNode("", true),
          createVNode(_component_el_form_item, { label: "行数高度" }, {
            default: withCtx(() => [
              createVNode(_component_el_input_number, {
                modelValue: unref(fieldConfig).rows,
                "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(fieldConfig).rows = $event),
                min: 2,
                max: 9,
                "controls-position": "right"
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }),
          unref(fieldConfig).showWordLimit !== void 0 ? (openBlock(), createBlock(_component_el_form_item, {
            key: 2,
            label: "显示字数"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_switch, {
                modelValue: unref(fieldConfig).showWordLimit,
                "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(fieldConfig).showWordLimit = $event)
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          })) : createCommentVNode("", true)
        ]),
        _: 1
      }, 8, ["id", "field-config", "form-config"]);
    };
  }
};
const _sfc_main$w = {
  __name: "number-option",
  props: {
    id: {
      type: String,
      default: ""
    },
    fieldConfig: {
      type: Object,
      default: null
    },
    formConfig: {
      type: Object,
      default: null
    }
  },
  setup(__props) {
    const props2 = __props;
    const { fieldConfig, formConfig } = toRefs(props2);
    const defaultValueEdit = computed(() => {
      if (fieldConfig.value.defaultValue === void 0) {
        return false;
      }
      return true;
    });
    return (_ctx, _cache) => {
      const _component_el_input_number = resolveComponent("el-input-number");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_radio_button = resolveComponent("el-radio-button");
      const _component_el_tooltip = resolveComponent("el-tooltip");
      const _component_el_radio_group = resolveComponent("el-radio-group");
      const _component_el_switch = resolveComponent("el-switch");
      return openBlock(), createBlock(_sfc_main$z, {
        id: __props.id,
        "field-config": unref(fieldConfig),
        "form-config": unref(formConfig)
      }, {
        default: withCtx(() => [
          defaultValueEdit.value ? (openBlock(), createBlock(_component_el_form_item, {
            key: 0,
            label: "默认值"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_input_number, {
                modelValue: unref(fieldConfig).defaultValue,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(fieldConfig).defaultValue = $event),
                min: unref(fieldConfig).min,
                max: unref(fieldConfig).max,
                precision: unref(fieldConfig).precision,
                "controls-position": "right"
              }, null, 8, ["modelValue", "min", "max", "precision"])
            ]),
            _: 1
          })) : createCommentVNode("", true),
          createVNode(_component_el_form_item, { label: "精度" }, {
            default: withCtx(() => [
              createVNode(_component_el_input_number, {
                modelValue: unref(fieldConfig).precision,
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(fieldConfig).precision = $event),
                min: 0,
                max: 9,
                "controls-position": "right"
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }),
          createVNode(_component_el_form_item, { label: "步长" }, {
            default: withCtx(() => [
              createVNode(_component_el_input_number, {
                modelValue: unref(fieldConfig).step,
                "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(fieldConfig).step = $event),
                min: 0,
                max: 999999999,
                precision: unref(fieldConfig).precision,
                "controls-position": "right"
              }, null, 8, ["modelValue", "precision"])
            ]),
            _: 1
          }),
          createVNode(_component_el_form_item, { label: "最小值" }, {
            default: withCtx(() => [
              createVNode(_component_el_input_number, {
                modelValue: unref(fieldConfig).min,
                "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(fieldConfig).min = $event),
                min: 0,
                max: unref(fieldConfig).max,
                "controls-position": "right"
              }, null, 8, ["modelValue", "max"])
            ]),
            _: 1
          }),
          createVNode(_component_el_form_item, { label: "最大值" }, {
            default: withCtx(() => [
              createVNode(_component_el_input_number, {
                modelValue: unref(fieldConfig).max,
                "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => unref(fieldConfig).max = $event),
                min: unref(fieldConfig).min,
                max: 999999999,
                "controls-position": "right"
              }, null, 8, ["modelValue", "min"])
            ]),
            _: 1
          }),
          createVNode(_component_el_form_item, { label: "按钮位置" }, {
            default: withCtx(() => [
              createVNode(_component_el_radio_group, {
                modelValue: unref(fieldConfig).controlsPosition,
                "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => unref(fieldConfig).controlsPosition = $event)
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_radio_button, { label: "" }, {
                    default: withCtx(() => [
                      createTextVNode("default")
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_tooltip, {
                    effect: "light",
                    content: "H5表单中不生效",
                    placement: "bottom-start"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_radio_button, { label: "right" }, {
                        default: withCtx(() => [
                          createTextVNode("right")
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["modelValue"])
            ]),
            _: 1
          }),
          createVNode(_component_el_form_item, { label: "圆角风格" }, {
            default: withCtx(() => [
              createVNode(_component_el_tooltip, {
                effect: "light",
                content: "仅H5表单中生效",
                placement: "right"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_switch, {
                    modelValue: unref(fieldConfig).themeRound,
                    "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => unref(fieldConfig).themeRound = $event)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["id", "field-config", "form-config"]);
    };
  }
};
const _sfc_main$v = {
  __name: "radio-option",
  props: {
    id: {
      type: String,
      default: ""
    },
    fieldConfig: {
      type: Object,
      default: null
    },
    formConfig: {
      type: Object,
      default: null
    }
  },
  setup(__props) {
    const props2 = __props;
    const { fieldConfig, formConfig } = toRefs(props2);
    const defaultValueEdit = computed(() => {
      if (fieldConfig.value.defaultValue === void 0) {
        return false;
      }
      return true;
    });
    return (_ctx, _cache) => {
      const _component_el_radio = resolveComponent("el-radio");
      const _component_el_radio_group = resolveComponent("el-radio-group");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_switch = resolveComponent("el-switch");
      const _component_el_tooltip = resolveComponent("el-tooltip");
      return openBlock(), createBlock(_sfc_main$z, {
        id: __props.id,
        "field-config": unref(fieldConfig),
        "form-config": unref(formConfig)
      }, {
        default: withCtx(() => [
          defaultValueEdit.value ? (openBlock(), createBlock(_component_el_form_item, {
            key: 0,
            label: "默认值"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_radio_group, {
                modelValue: unref(fieldConfig).defaultValue,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(fieldConfig).defaultValue = $event),
                class: "radioGroup"
              }, {
                default: withCtx(() => [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(fieldConfig).optionItems, (r, i) => {
                    return openBlock(), createBlock(_component_el_radio, {
                      key: i,
                      label: r.value,
                      disabled: r.disabled
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(r.label), 1)
                      ]),
                      _: 2
                    }, 1032, ["label", "disabled"]);
                  }), 128))
                ]),
                _: 1
              }, 8, ["modelValue"])
            ]),
            _: 1
          })) : createCommentVNode("", true),
          renderSlot(_ctx.$slots, "default"),
          unref(fieldConfig).horizontal !== void 0 ? (openBlock(), createBlock(_component_el_form_item, {
            key: 1,
            label: "水平排列"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_switch, {
                modelValue: unref(fieldConfig).horizontal,
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(fieldConfig).horizontal = $event)
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          })) : createCommentVNode("", true),
          unref(fieldConfig).styleButton !== void 0 ? (openBlock(), createBlock(_component_el_form_item, {
            key: 2,
            label: "按钮样式"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_tooltip, {
                effect: "light",
                content: "H5表单中不生效",
                placement: "right"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_switch, {
                    modelValue: unref(fieldConfig).styleButton,
                    "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(fieldConfig).styleButton = $event)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })
            ]),
            _: 1
          })) : createCommentVNode("", true)
        ]),
        _: 3
      }, 8, ["id", "field-config", "form-config"]);
    };
  }
};
const _sfc_main$u = {
  __name: "checkbox-option",
  props: {
    id: {
      type: String,
      default: ""
    },
    fieldConfig: {
      type: Object,
      default: null
    },
    formConfig: {
      type: Object,
      default: null
    }
  },
  setup(__props) {
    const props2 = __props;
    const { fieldConfig, formConfig } = toRefs(props2);
    const defaultValueEdit = computed(() => {
      if (fieldConfig.value.defaultValue === void 0) {
        return false;
      }
      return true;
    });
    return (_ctx, _cache) => {
      const _component_el_checkbox = resolveComponent("el-checkbox");
      const _component_el_checkbox_group = resolveComponent("el-checkbox-group");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_switch = resolveComponent("el-switch");
      const _component_el_tooltip = resolveComponent("el-tooltip");
      return openBlock(), createBlock(_sfc_main$z, {
        id: __props.id,
        "field-config": unref(fieldConfig),
        "form-config": unref(formConfig)
      }, {
        default: withCtx(() => [
          defaultValueEdit.value ? (openBlock(), createBlock(_component_el_form_item, {
            key: 0,
            label: "默认值"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_checkbox_group, {
                modelValue: unref(fieldConfig).defaultValue,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(fieldConfig).defaultValue = $event)
              }, {
                default: withCtx(() => [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(fieldConfig).optionItems, (r, i) => {
                    return openBlock(), createBlock(_component_el_checkbox, {
                      key: i,
                      label: r.value,
                      disabled: r.disabled,
                      style: { width: "100%" }
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(r.label), 1)
                      ]),
                      _: 2
                    }, 1032, ["label", "disabled"]);
                  }), 128))
                ]),
                _: 1
              }, 8, ["modelValue"])
            ]),
            _: 1
          })) : createCommentVNode("", true),
          renderSlot(_ctx.$slots, "default"),
          unref(fieldConfig).horizontal !== void 0 ? (openBlock(), createBlock(_component_el_form_item, {
            key: 1,
            label: "水平排列"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_switch, {
                modelValue: unref(fieldConfig).horizontal,
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(fieldConfig).horizontal = $event)
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          })) : createCommentVNode("", true),
          unref(fieldConfig).styleButton !== void 0 ? (openBlock(), createBlock(_component_el_form_item, {
            key: 2,
            label: "按钮样式"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_tooltip, {
                effect: "light",
                content: "H5表单中不生效",
                placement: "right"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_switch, {
                    modelValue: unref(fieldConfig).styleButton,
                    "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(fieldConfig).styleButton = $event)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })
            ]),
            _: 1
          })) : createCommentVNode("", true)
        ]),
        _: 3
      }, 8, ["id", "field-config", "form-config"]);
    };
  }
};
const _sfc_main$t = {
  __name: "select-option",
  props: {
    id: {
      type: String,
      default: ""
    },
    fieldConfig: {
      type: Object,
      default: null
    },
    formConfig: {
      type: Object,
      default: null
    }
  },
  setup(__props) {
    const props2 = __props;
    const { fieldConfig, formConfig } = toRefs(props2);
    const defaultValueEdit = computed(() => {
      if (fieldConfig.value.defaultValue === void 0) {
        return false;
      }
      return true;
    });
    return (_ctx, _cache) => {
      const _component_el_option = resolveComponent("el-option");
      const _component_el_select = resolveComponent("el-select");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_radio_button = resolveComponent("el-radio-button");
      const _component_el_radio_group = resolveComponent("el-radio-group");
      return openBlock(), createBlock(_sfc_main$z, {
        id: __props.id,
        "field-config": unref(fieldConfig),
        "form-config": unref(formConfig)
      }, {
        default: withCtx(() => [
          defaultValueEdit.value ? (openBlock(), createBlock(_component_el_form_item, {
            key: 0,
            label: "默认值"
          }, {
            default: withCtx(() => [
              unref(fieldConfig).source !== "dynamic" ? (openBlock(), createBlock(_component_el_select, {
                key: 0,
                modelValue: unref(fieldConfig).defaultValue,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(fieldConfig).defaultValue = $event),
                "value-key": "value",
                placeholder: "请选择默认值"
              }, {
                default: withCtx(() => [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(fieldConfig).optionItems, (r, i) => {
                    return openBlock(), createBlock(_component_el_option, {
                      key: i,
                      label: r.label,
                      value: r.value
                    }, null, 8, ["label", "value"]);
                  }), 128))
                ]),
                _: 1
              }, 8, ["modelValue"])) : (openBlock(), createBlock(_component_el_input, {
                key: 1,
                modelValue: unref(fieldConfig).defaultValue,
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(fieldConfig).defaultValue = $event)
              }, null, 8, ["modelValue"]))
            ]),
            _: 1
          })) : createCommentVNode("", true),
          unref(fieldConfig).source !== void 0 ? (openBlock(), createBlock(_component_el_form_item, {
            key: 1,
            label: "数据来源"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_radio_group, {
                modelValue: unref(fieldConfig).source,
                "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(fieldConfig).source = $event)
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_radio_button, { label: "dynamic" }, {
                    default: withCtx(() => [
                      createTextVNode("动态数据")
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_radio_button, { label: "static" }, {
                    default: withCtx(() => [
                      createTextVNode("静态数据")
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["modelValue"])
            ]),
            _: 1
          })) : createCommentVNode("", true),
          renderSlot(_ctx.$slots, "default")
        ]),
        _: 3
      }, 8, ["id", "field-config", "form-config"]);
    };
  }
};
const _sfc_main$s = {
  __name: "time-option",
  props: {
    id: {
      type: String,
      default: ""
    },
    fieldConfig: {
      type: Object,
      default: null
    },
    formConfig: {
      type: Object,
      default: null
    }
  },
  setup(__props) {
    const props2 = __props;
    const { fieldConfig, formConfig } = toRefs(props2);
    const defaultValueEdit = computed(() => {
      if (fieldConfig.value.defaultValue === void 0) {
        return false;
      }
      return true;
    });
    return (_ctx, _cache) => {
      const _component_el_time_picker = resolveComponent("el-time-picker");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_switch = resolveComponent("el-switch");
      const _component_el_tooltip = resolveComponent("el-tooltip");
      return openBlock(), createBlock(_sfc_main$z, {
        id: __props.id,
        "field-config": unref(fieldConfig),
        "form-config": unref(formConfig)
      }, {
        default: withCtx(() => [
          defaultValueEdit.value ? (openBlock(), createBlock(_component_el_form_item, {
            key: 0,
            label: "默认值"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_time_picker, {
                modelValue: unref(fieldConfig).defaultValue,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(fieldConfig).defaultValue = $event),
                format: unref(fieldConfig).format || "HH:mm:ss",
                "value-format": unref(fieldConfig).format || "HH:mm:ss"
              }, null, 8, ["modelValue", "format", "value-format"])
            ]),
            _: 1
          })) : createCommentVNode("", true),
          unref(fieldConfig).format !== void 0 ? (openBlock(), createBlock(_component_el_form_item, {
            key: 1,
            label: "时间格式"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_input, {
                modelValue: unref(fieldConfig).format,
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(fieldConfig).format = $event),
                placeholder: "HH:mm:ss"
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          })) : createCommentVNode("", true),
          unref(fieldConfig).autowidth !== void 0 ? (openBlock(), createBlock(_component_el_form_item, {
            key: 2,
            label: "拉伸宽度"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_tooltip, {
                effect: "light",
                content: "H5表单中自动拉伸",
                placement: "right"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_switch, {
                    modelValue: unref(fieldConfig).autowidth,
                    "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(fieldConfig).autowidth = $event)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })
            ]),
            _: 1
          })) : createCommentVNode("", true),
          unref(fieldConfig).editable !== void 0 ? (openBlock(), createBlock(_component_el_form_item, {
            key: 3,
            label: "允许输入"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_tooltip, {
                effect: "light",
                content: "H5表单中不生效",
                placement: "right"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_switch, {
                    modelValue: unref(fieldConfig).editable,
                    "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(fieldConfig).editable = $event)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })
            ]),
            _: 1
          })) : createCommentVNode("", true)
        ]),
        _: 1
      }, 8, ["id", "field-config", "form-config"]);
    };
  }
};
const _sfc_main$r = {
  __name: "date-option",
  props: {
    id: {
      type: String,
      default: ""
    },
    fieldConfig: {
      type: Object,
      default: null
    },
    formConfig: {
      type: Object,
      default: null
    }
  },
  setup(__props) {
    const props2 = __props;
    const { fieldConfig, formConfig } = toRefs(props2);
    const defaultValueEdit = computed(() => {
      if (fieldConfig.value.defaultValue === void 0) {
        return false;
      }
      return true;
    });
    const format = computed(() => {
      if (fieldConfig.value.format) {
        return fieldConfig.value.format;
      }
      if (fieldConfig.value.type === "datetime") {
        return "YYYY-MM-DD HH:mm:ss";
      }
      return "YYYY-MM-DD";
    });
    const formatPlaceholder = computed(() => {
      if (fieldConfig.value.type === "date") {
        return "YYYY-MM-DD";
      }
      return "YYYY-MM-DD HH:mm:ss";
    });
    return (_ctx, _cache) => {
      const _component_el_date_picker = resolveComponent("el-date-picker");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_option = resolveComponent("el-option");
      const _component_el_select = resolveComponent("el-select");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_switch = resolveComponent("el-switch");
      const _component_el_tooltip = resolveComponent("el-tooltip");
      return openBlock(), createBlock(_sfc_main$z, {
        id: __props.id,
        "field-config": unref(fieldConfig),
        "form-config": unref(formConfig)
      }, {
        default: withCtx(() => [
          defaultValueEdit.value ? (openBlock(), createBlock(_component_el_form_item, {
            key: 0,
            label: "默认值"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_date_picker, {
                modelValue: unref(fieldConfig).defaultValue,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(fieldConfig).defaultValue = $event),
                type: unref(fieldConfig).type || "datetime",
                format: format.value,
                "value-format": format.value
              }, null, 8, ["modelValue", "type", "format", "value-format"])
            ]),
            _: 1
          })) : createCommentVNode("", true),
          createVNode(_component_el_form_item, { label: "时间类型" }, {
            default: withCtx(() => [
              createVNode(_component_el_select, {
                modelValue: unref(fieldConfig).type,
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(fieldConfig).type = $event)
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_option, {
                    label: "日期(date)",
                    value: "date"
                  }),
                  createVNode(_component_el_option, {
                    label: "日期时间(datetime)",
                    value: "datetime"
                  })
                ]),
                _: 1
              }, 8, ["modelValue"])
            ]),
            _: 1
          }),
          unref(fieldConfig).format !== void 0 ? (openBlock(), createBlock(_component_el_form_item, {
            key: 1,
            label: "时间格式"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_input, {
                modelValue: unref(fieldConfig).format,
                "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(fieldConfig).format = $event),
                placeholder: formatPlaceholder.value
              }, null, 8, ["modelValue", "placeholder"])
            ]),
            _: 1
          })) : createCommentVNode("", true),
          unref(fieldConfig).autowidth !== void 0 ? (openBlock(), createBlock(_component_el_form_item, {
            key: 2,
            label: "拉伸宽度"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_tooltip, {
                effect: "light",
                content: "H5表单中自动拉伸",
                placement: "right"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_switch, {
                    modelValue: unref(fieldConfig).autowidth,
                    "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(fieldConfig).autowidth = $event)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })
            ]),
            _: 1
          })) : createCommentVNode("", true),
          unref(fieldConfig).editable !== void 0 ? (openBlock(), createBlock(_component_el_form_item, {
            key: 3,
            label: "允许输入"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_tooltip, {
                effect: "light",
                content: "H5表单中不生效",
                placement: "right"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_switch, {
                    modelValue: unref(fieldConfig).editable,
                    "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => unref(fieldConfig).editable = $event)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })
            ]),
            _: 1
          })) : createCommentVNode("", true)
        ]),
        _: 1
      }, 8, ["id", "field-config", "form-config"]);
    };
  }
};
const _sfc_main$q = {
  __name: "cascader-option",
  props: {
    id: {
      type: String,
      default: ""
    },
    fieldConfig: {
      type: Object,
      default: null
    },
    formConfig: {
      type: Object,
      default: null
    }
  },
  setup(__props) {
    const props2 = __props;
    const { fieldConfig, formConfig } = toRefs(props2);
    const defaultValueEdit = computed(() => {
      if (fieldConfig.value.defaultValue === void 0) {
        return false;
      }
      return true;
    });
    return (_ctx, _cache) => {
      const _component_el_input = resolveComponent("el-input");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_radio_button = resolveComponent("el-radio-button");
      const _component_el_radio_group = resolveComponent("el-radio-group");
      return openBlock(), createBlock(_sfc_main$z, {
        id: __props.id,
        "field-config": unref(fieldConfig),
        "form-config": unref(formConfig)
      }, {
        default: withCtx(() => [
          defaultValueEdit.value ? (openBlock(), createBlock(_component_el_form_item, {
            key: 0,
            label: "默认值"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_input, {
                modelValue: unref(fieldConfig).defaultValue,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(fieldConfig).defaultValue = $event)
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          })) : createCommentVNode("", true),
          renderSlot(_ctx.$slots, "default"),
          createVNode(_component_el_form_item, { label: "展开方式" }, {
            default: withCtx(() => [
              createVNode(_component_el_radio_group, {
                modelValue: unref(fieldConfig).expandTrigger,
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(fieldConfig).expandTrigger = $event)
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_radio_button, { label: "click" }, {
                    default: withCtx(() => [
                      createTextVNode("click")
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_radio_button, { label: "hover" }, {
                    default: withCtx(() => [
                      createTextVNode("hover")
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["modelValue"])
            ]),
            _: 1
          })
        ]),
        _: 3
      }, 8, ["id", "field-config", "form-config"]);
    };
  }
};
const _sfc_main$p = {
  __name: "text-option",
  props: {
    id: {
      type: String,
      default: ""
    },
    fieldConfig: {
      type: Object,
      default: null
    },
    formConfig: {
      type: Object,
      default: null
    }
  },
  setup(__props) {
    const props2 = __props;
    const { fieldConfig, formConfig } = toRefs(props2);
    const defaultValueEdit = computed(() => {
      if (fieldConfig.value.defaultValue === void 0) {
        return false;
      }
      return true;
    });
    return (_ctx, _cache) => {
      const _component_el_input = resolveComponent("el-input");
      const _component_el_form_item = resolveComponent("el-form-item");
      return openBlock(), createBlock(_sfc_main$z, {
        id: __props.id,
        "field-config": unref(fieldConfig),
        "form-config": unref(formConfig)
      }, {
        default: withCtx(() => [
          defaultValueEdit.value ? (openBlock(), createBlock(_component_el_form_item, {
            key: 0,
            label: "默认值"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_input, {
                modelValue: unref(fieldConfig).defaultValue,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(fieldConfig).defaultValue = $event)
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          })) : createCommentVNode("", true),
          createVNode(_component_el_form_item, { label: "文字大小" }, {
            default: withCtx(() => [
              createVNode(_component_el_input, {
                modelValue: unref(fieldConfig).size,
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(fieldConfig).size = $event),
                placeholder: "14px"
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }),
          createVNode(_component_el_form_item, { label: "文字颜色" }, {
            default: withCtx(() => [
              createVNode(_component_el_input, {
                modelValue: unref(fieldConfig).color,
                "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(fieldConfig).color = $event),
                placeholder: "#303133"
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }),
          createVNode(_component_el_form_item, { label: "左边距" }, {
            default: withCtx(() => [
              createVNode(_component_el_input, {
                modelValue: unref(fieldConfig).left,
                "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(fieldConfig).left = $event),
                placeholder: "5px"
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }),
          createVNode(_component_el_form_item, { label: "右边距" }, {
            default: withCtx(() => [
              createVNode(_component_el_input, {
                modelValue: unref(fieldConfig).right,
                "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => unref(fieldConfig).right = $event),
                placeholder: "5px"
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }),
          createVNode(_component_el_form_item, { label: "上边距" }, {
            default: withCtx(() => [
              createVNode(_component_el_input, {
                modelValue: unref(fieldConfig).top,
                "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => unref(fieldConfig).top = $event),
                placeholder: "5px"
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }),
          createVNode(_component_el_form_item, { label: "下边距" }, {
            default: withCtx(() => [
              createVNode(_component_el_input, {
                modelValue: unref(fieldConfig).bottom,
                "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => unref(fieldConfig).bottom = $event),
                placeholder: "18px"
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["id", "field-config", "form-config"]);
    };
  }
};
const _sfc_main$o = {
  __name: "fileupload-option",
  props: {
    id: {
      type: String,
      default: ""
    },
    fieldConfig: {
      type: Object,
      default: null
    },
    formConfig: {
      type: Object,
      default: null
    }
  },
  setup(__props) {
    const props2 = __props;
    const { fieldConfig, formConfig } = toRefs(props2);
    return (_ctx, _cache) => {
      const _component_el_input = resolveComponent("el-input");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_input_number = resolveComponent("el-input-number");
      const _component_el_option = resolveComponent("el-option");
      const _component_el_select = resolveComponent("el-select");
      const _component_el_switch = resolveComponent("el-switch");
      const _component_el_tooltip = resolveComponent("el-tooltip");
      return openBlock(), createBlock(_sfc_main$z, {
        id: __props.id,
        "field-config": unref(fieldConfig),
        "form-config": unref(formConfig)
      }, {
        default: withCtx(() => [
          createVNode(_component_el_form_item, { label: "按钮名称" }, {
            default: withCtx(() => [
              createVNode(_component_el_input, {
                modelValue: unref(fieldConfig).btn,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(fieldConfig).btn = $event),
                placeholder: "上传按钮显示名称"
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }),
          createVNode(_component_el_form_item, { label: "上传地址" }, {
            default: withCtx(() => [
              createVNode(_component_el_input, {
                modelValue: unref(fieldConfig).action,
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(fieldConfig).action = $event),
                placeholder: "上传文件api接口",
                disabled: !!unref(formConfig).useTemplate
              }, null, 8, ["modelValue", "disabled"])
            ]),
            _: 1
          }),
          createVNode(_component_el_form_item, { label: "访问图片" }, {
            default: withCtx(() => [
              createVNode(_component_el_input, {
                modelValue: unref(fieldConfig).actionBlob,
                "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(fieldConfig).actionBlob = $event),
                placeholder: "图片服务器地址",
                disabled: !!unref(formConfig).useTemplate
              }, null, 8, ["modelValue", "disabled"])
            ]),
            _: 1
          }),
          createVNode(_component_el_form_item, { label: "最大上传数量" }, {
            default: withCtx(() => [
              createVNode(_component_el_input_number, {
                modelValue: unref(fieldConfig).limit,
                "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(fieldConfig).limit = $event),
                min: 1,
                max: 20,
                "controls-position": "right"
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }),
          createVNode(_component_el_form_item, { label: "大小限制(MB)" }, {
            default: withCtx(() => [
              createVNode(_component_el_input_number, {
                modelValue: unref(fieldConfig).fileMaxSize,
                "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => unref(fieldConfig).fileMaxSize = $event),
                min: 1,
                max: 20,
                "controls-position": "right"
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }),
          createVNode(_component_el_form_item, { label: "上传提示内容" }, {
            default: withCtx(() => [
              createVNode(_component_el_input, {
                modelValue: unref(fieldConfig).tip,
                "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => unref(fieldConfig).tip = $event),
                placeholder: "",
                style: { "font-size": "13px" }
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }),
          createVNode(_component_el_form_item, { label: "文件列表类型" }, {
            default: withCtx(() => [
              createVNode(_component_el_select, {
                modelValue: unref(fieldConfig).listType,
                "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => unref(fieldConfig).listType = $event),
                placeholder: ""
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_option, {
                    label: "text",
                    value: "text"
                  }),
                  createVNode(_component_el_option, {
                    label: "picture",
                    value: "picture"
                  }),
                  createVNode(_component_el_option, {
                    label: "picture-card",
                    value: "picture-card"
                  })
                ]),
                _: 1
              }, 8, ["modelValue"])
            ]),
            _: 1
          }),
          createVNode(_component_el_form_item, { label: "上传文件类型" }, {
            default: withCtx(() => [
              createVNode(_component_el_select, {
                modelValue: unref(fieldConfig).fileTypes,
                "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => unref(fieldConfig).fileTypes = $event),
                multiple: "",
                "collapse-tags": "",
                "collapse-tags-tooltip": "",
                "max-collapse-tags": 2,
                placeholder: "image/*"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_option, {
                    label: ".jpg",
                    value: "jpg"
                  }),
                  createVNode(_component_el_option, {
                    label: ".jpeg",
                    value: "jpeg"
                  }),
                  createVNode(_component_el_option, {
                    label: ".png",
                    value: "png"
                  }),
                  createVNode(_component_el_option, {
                    label: ".doc",
                    value: "doc"
                  }),
                  createVNode(_component_el_option, {
                    label: ".docx",
                    value: "docx"
                  }),
                  createVNode(_component_el_option, {
                    label: ".xls",
                    value: "xls"
                  }),
                  createVNode(_component_el_option, {
                    label: ".xlsx",
                    value: "xlsx"
                  }),
                  createVNode(_component_el_option, {
                    label: ".zip",
                    value: "zip"
                  })
                ]),
                _: 1
              }, 8, ["modelValue"])
            ]),
            _: 1
          }),
          createVNode(_component_el_form_item, { label: "图片压缩" }, {
            default: withCtx(() => [
              createVNode(_component_el_tooltip, {
                effect: "light",
                content: "提高性能，推荐使用",
                placement: "right"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_switch, {
                    modelValue: unref(fieldConfig).reduce,
                    "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => unref(fieldConfig).reduce = $event)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          createVNode(_component_el_form_item, { label: "控制限制" }, {
            default: withCtx(() => [
              createVNode(_component_el_switch, {
                modelValue: unref(fieldConfig).camera,
                "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => unref(fieldConfig).camera = $event)
              }, null, 8, ["modelValue"]),
              createElementVNode("span", {
                class: normalizeClass(["label-switch", { "color-g9": !unref(fieldConfig).camera }])
              }, "(成员仅可在手机端拍照上传)", 2)
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["id", "field-config", "form-config"]);
    };
  }
};
const _hoisted_1$b = { style: { "display": "block" } };
const _hoisted_2$b = { class: "label-switch color-g9" };
const _sfc_main$n = {
  __name: "correlation-option",
  props: {
    id: {
      type: String,
      default: ""
    },
    fieldConfig: {
      type: Object,
      default: null
    },
    formConfig: {
      type: Object,
      default: null
    }
  },
  setup(__props) {
    const correlationOptions = inject("correlationOptions", null);
    const props2 = __props;
    const { fieldConfig, formConfig } = toRefs(props2);
    return (_ctx, _cache) => {
      const _component_el_switch = resolveComponent("el-switch");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_option = resolveComponent("el-option");
      const _component_el_option_group = resolveComponent("el-option-group");
      const _component_el_select = resolveComponent("el-select");
      const _component_el_input_number = resolveComponent("el-input-number");
      const _component_el_input = resolveComponent("el-input");
      return openBlock(), createBlock(_sfc_main$z, {
        id: __props.id,
        "field-config": unref(fieldConfig),
        "form-config": unref(formConfig)
      }, {
        default: withCtx(() => [
          createVNode(_component_el_form_item, { label: "配置可选范围" }, {
            default: withCtx(() => [
              createElementVNode("div", _hoisted_1$b, [
                createVNode(_component_el_switch, {
                  modelValue: unref(fieldConfig).selectType,
                  "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(fieldConfig).selectType = $event),
                  onChange: _cache[1] || (_cache[1] = ($event) => unref(fieldConfig).selectRange = [])
                }, null, 8, ["modelValue"]),
                withDirectives(createElementVNode("span", _hoisted_2$b, "(可关联全部审批单，并随着应用的新增/停用变化)", 512), [
                  [vShow, !unref(fieldConfig).selectType]
                ])
              ])
            ]),
            _: 1
          }),
          withDirectives(createVNode(_component_el_form_item, {
            label: "选择审批",
            required: ""
          }, {
            default: withCtx(() => [
              createVNode(_component_el_select, {
                modelValue: unref(fieldConfig).selectRange,
                "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(fieldConfig).selectRange = $event),
                multiple: "",
                "collapse-tags-tooltip": "",
                "max-collapse-tags": 1
              }, {
                default: withCtx(() => [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(correlationOptions), (group) => {
                    return openBlock(), createBlock(_component_el_option_group, {
                      key: group.label,
                      label: group.label
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(group.options, (item) => {
                          return openBlock(), createBlock(_component_el_option, {
                            key: item.value,
                            label: item.label,
                            value: item.value
                          }, null, 8, ["label", "value"]);
                        }), 128))
                      ]),
                      _: 2
                    }, 1032, ["label"]);
                  }), 128))
                ]),
                _: 1
              }, 8, ["modelValue"])
            ]),
            _: 1
          }, 512), [
            [vShow, unref(fieldConfig).selectType]
          ]),
          createVNode(_component_el_form_item, { label: "最多关联数量" }, {
            default: withCtx(() => [
              createVNode(_component_el_input_number, {
                modelValue: unref(fieldConfig).limit,
                "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(fieldConfig).limit = $event),
                min: 1,
                max: 20,
                "controls-position": "right"
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }),
          createVNode(_component_el_form_item, { label: "提示内容" }, {
            default: withCtx(() => [
              createVNode(_component_el_input, {
                modelValue: unref(fieldConfig).tip,
                "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => unref(fieldConfig).tip = $event),
                placeholder: "",
                style: { "font-size": "13px" }
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["id", "field-config", "form-config"]);
    };
  }
};
const _sfc_main$m = {
  __name: "card-option",
  props: {
    id: {
      type: String,
      default: ""
    },
    fieldConfig: {
      type: Object,
      default: null
    },
    formConfig: {
      type: Object,
      default: null
    }
  },
  setup(__props) {
    const props2 = __props;
    const { fieldConfig, formConfig } = toRefs(props2);
    return (_ctx, _cache) => {
      return openBlock(), createBlock(_sfc_main$z, {
        id: __props.id,
        "field-config": unref(fieldConfig),
        "form-config": unref(formConfig)
      }, null, 8, ["id", "field-config", "form-config"]);
    };
  }
};
const options = {
  InputOption: _sfc_main$y,
  TextareaOption: _sfc_main$x,
  NumberOption: _sfc_main$w,
  RadioOption: _sfc_main$v,
  CheckboxOption: _sfc_main$u,
  SelectOption: _sfc_main$t,
  TimeOption: _sfc_main$s,
  DateOption: _sfc_main$r,
  CascaderOption: _sfc_main$q,
  TextOption: _sfc_main$p,
  FileuploadOption: _sfc_main$o,
  CorrelationOption: _sfc_main$n,
  CardOption: _sfc_main$m
};
const index_vue_vue_type_style_index_0_lang$5 = "";
const _sfc_main$l = {
  components: { EventEditor, OptionItems, ...options },
  props: {
    /** 平台类型 PC/Pad/H5 */
    layoutType: {
      type: String,
      required: true
    },
    /** 容器滚动条高度 */
    height: {
      type: Number,
      default: 0
    },
    /** 表单配置 */
    formConfig: {
      type: Object,
      default: null
    },
    /** 设计表单当前选中项 */
    selected: {
      type: Object,
      default: null
    }
  },
  setup(props2) {
    const { proxy } = getCurrentInstance();
    const panelHeight = computed(() => {
      return props2.height + "px";
    });
    const rightTabs = ref("form");
    const fieldConfig = computed(() => props2.selected.options || {});
    const fieldEvents = computed(() => props2.selected.events);
    const settingConfig = ref(props2.formConfig);
    const rules = {
      name: [{ required: true, message: "组件名称不能为空！" }]
    };
    const isFormReadonly = computed(() => !!props2.formConfig.editable);
    const handleChange = () => {
      if (!fieldConfig.value.name) {
        fieldConfig.value.name = props2.selected.id;
        proxy.$message.error("组件名称不能为空");
      }
    };
    watch(fieldConfig, (e) => {
      if (e.name) {
        rightTabs.value = "field";
      } else {
        rightTabs.value = "form";
      }
    });
    return {
      panelHeight,
      rightTabs,
      fieldConfig,
      fieldEvents,
      settingConfig,
      rules,
      isFormReadonly,
      handleChange
    };
  }
};
const _hoisted_1$a = { class: "ep-setting-panel-container" };
const _hoisted_2$a = /* @__PURE__ */ createElementVNode("span", null, "组件属性", -1);
const _hoisted_3$8 = /* @__PURE__ */ createElementVNode("span", null, "表单属性", -1);
function _sfc_render$k(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_Link = resolveComponent("Link");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_option_items = resolveComponent("option-items");
  const _component_el_divider = resolveComponent("el-divider");
  const _component_event_editor = resolveComponent("event-editor");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_Setting = resolveComponent("Setting");
  const _component_el_radio_button = resolveComponent("el-radio-button");
  const _component_el_radio_group = resolveComponent("el-radio-group");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_switch = resolveComponent("el-switch");
  const _component_el_tooltip = resolveComponent("el-tooltip");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_scrollbar = resolveComponent("el-scrollbar");
  const _component_el_card = resolveComponent("el-card");
  return openBlock(), createElementBlock("div", _hoisted_1$a, [
    createVNode(_component_el_card, { shadow: "never" }, {
      default: withCtx(() => [
        createVNode(_component_el_scrollbar, {
          style: normalizeStyle({ height: $setup.panelHeight })
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tabs, {
              modelValue: $setup.rightTabs,
              "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => $setup.rightTabs = $event),
              stretch: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_tab_pane, { name: "field" }, {
                  label: withCtx(() => [
                    createVNode(_component_el_icon, { class: "m-icon" }, {
                      default: withCtx(() => [
                        createVNode(_component_Link)
                      ]),
                      _: 1
                    }),
                    _hoisted_2$a
                  ]),
                  default: withCtx(() => [
                    $props.selected.id ? (openBlock(), createBlock(_component_el_form, {
                      key: 0,
                      model: $setup.fieldConfig,
                      rules: $setup.rules,
                      disabled: $setup.isFormReadonly,
                      style: { "padding": "10px" },
                      "label-width": "100px",
                      "label-position": "right",
                      onChange: $setup.handleChange
                    }, {
                      default: withCtx(() => [
                        (openBlock(), createBlock(resolveDynamicComponent(`${$props.selected.type}-option`), {
                          id: $props.selected.id,
                          "field-config": $setup.fieldConfig,
                          "form-config": $props.formConfig
                        }, {
                          default: withCtx(() => [
                            $setup.fieldConfig.optionItems !== void 0 && $setup.fieldConfig.source !== "dynamic" ? (openBlock(), createBlock(_component_option_items, {
                              key: 0,
                              type: $props.selected.type,
                              "option-items": $setup.fieldConfig.optionItems
                            }, null, 8, ["type", "option-items"])) : createCommentVNode("", true)
                          ]),
                          _: 1
                        }, 8, ["id", "field-config", "form-config"])),
                        $setup.fieldEvents !== void 0 ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                          createVNode(_component_el_divider, null, {
                            default: withCtx(() => [
                              createTextVNode("事件属性")
                            ]),
                            _: 1
                          }),
                          $setup.fieldEvents.onChange !== void 0 ? (openBlock(), createBlock(_component_event_editor, {
                            key: 0,
                            modelValue: $setup.fieldEvents.onChange,
                            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.fieldEvents.onChange = $event),
                            name: $setup.fieldConfig.name,
                            "event-name": "onChange",
                            "event-params": ["value", "formData"]
                          }, null, 8, ["modelValue", "name"])) : createCommentVNode("", true),
                          $setup.fieldEvents.onFocus !== void 0 ? (openBlock(), createBlock(_component_event_editor, {
                            key: 1,
                            modelValue: $setup.fieldEvents.onFocus,
                            "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.fieldEvents.onFocus = $event),
                            name: $setup.fieldConfig.name,
                            "event-name": "onFocus",
                            "event-params": ["event"]
                          }, null, 8, ["modelValue", "name"])) : createCommentVNode("", true),
                          $setup.fieldEvents.onBlur !== void 0 ? (openBlock(), createBlock(_component_event_editor, {
                            key: 2,
                            modelValue: $setup.fieldEvents.onBlur,
                            "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.fieldEvents.onBlur = $event),
                            name: $setup.fieldConfig.name,
                            "event-name": "onBlur",
                            "event-params": ["event"]
                          }, null, 8, ["modelValue", "name"])) : createCommentVNode("", true),
                          $setup.fieldEvents.onValidate !== void 0 ? (openBlock(), createBlock(_component_event_editor, {
                            key: 3,
                            modelValue: $setup.fieldEvents.onValidate,
                            "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.fieldEvents.onValidate = $event),
                            name: $setup.fieldConfig.name,
                            "event-name": "onValidate",
                            "event-params": ["value", "formData", "callback"]
                          }, null, 8, ["modelValue", "name"])) : createCommentVNode("", true)
                        ], 64)) : createCommentVNode("", true)
                      ]),
                      _: 1
                    }, 8, ["model", "rules", "disabled", "onChange"])) : createCommentVNode("", true)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_tab_pane, { name: "form" }, {
                  label: withCtx(() => [
                    createVNode(_component_el_icon, { class: "m-icon" }, {
                      default: withCtx(() => [
                        createVNode(_component_Setting)
                      ]),
                      _: 1
                    }),
                    _hoisted_3$8
                  ]),
                  default: withCtx(() => [
                    createVNode(_component_el_form, {
                      model: $setup.settingConfig,
                      style: { "padding": "10px" },
                      "label-width": "90px",
                      "label-position": "right"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_form_item, { label: "组件尺寸" }, {
                          default: withCtx(() => [
                            createVNode(_component_el_radio_group, {
                              modelValue: $setup.settingConfig.size,
                              "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => $setup.settingConfig.size = $event),
                              label: "组件尺寸"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_el_radio_button, { label: "large" }, {
                                  default: withCtx(() => [
                                    createTextVNode("large")
                                  ]),
                                  _: 1
                                }),
                                createVNode(_component_el_radio_button, { label: "default" }, {
                                  default: withCtx(() => [
                                    createTextVNode("default")
                                  ]),
                                  _: 1
                                }),
                                createVNode(_component_el_radio_button, { label: "small" }, {
                                  default: withCtx(() => [
                                    createTextVNode("small")
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }, 8, ["modelValue"])
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_form_item, { label: "标签宽度" }, {
                          default: withCtx(() => [
                            createVNode(_component_el_input_number, {
                              modelValue: $setup.settingConfig.labelWidth,
                              "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => $setup.settingConfig.labelWidth = $event),
                              min: 50,
                              max: 150
                            }, null, 8, ["modelValue"])
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_form_item, { label: "标签位置" }, {
                          default: withCtx(() => [
                            createVNode(_component_el_radio_group, {
                              modelValue: $setup.settingConfig.labelPosition,
                              "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => $setup.settingConfig.labelPosition = $event),
                              label: "标签位置"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_el_radio_button, { label: "left" }, {
                                  default: withCtx(() => [
                                    createTextVNode("left")
                                  ]),
                                  _: 1
                                }),
                                createVNode(_component_el_radio_button, { label: "right" }, {
                                  default: withCtx(() => [
                                    createTextVNode("right")
                                  ]),
                                  _: 1
                                }),
                                createVNode(_component_el_radio_button, { label: "top" }, {
                                  default: withCtx(() => [
                                    createTextVNode("top")
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }, 8, ["modelValue"])
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_form_item, { label: "内容对齐" }, {
                          default: withCtx(() => [
                            createVNode(_component_el_radio_group, {
                              modelValue: $setup.settingConfig.inputPosition,
                              "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => $setup.settingConfig.inputPosition = $event),
                              label: "内容对齐"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_el_radio_button, { label: "left" }, {
                                  default: withCtx(() => [
                                    createTextVNode("left")
                                  ]),
                                  _: 1
                                }),
                                createVNode(_component_el_radio_button, { label: "center" }, {
                                  default: withCtx(() => [
                                    createTextVNode("center")
                                  ]),
                                  _: 1
                                }),
                                createVNode(_component_el_radio_button, { label: "right" }, {
                                  default: withCtx(() => [
                                    createTextVNode("right")
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }, 8, ["modelValue"])
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_divider),
                        createVNode(_component_el_form_item, { label: "flex布局" }, {
                          default: withCtx(() => [
                            createVNode(_component_el_tooltip, {
                              effect: "light",
                              content: "H5表单中不生效",
                              placement: "right"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_el_switch, {
                                  modelValue: $setup.settingConfig.flex,
                                  "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => $setup.settingConfig.flex = $event)
                                }, null, 8, ["modelValue"])
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_form_item, { label: "左间距" }, {
                          default: withCtx(() => [
                            createVNode(_component_el_input_number, {
                              modelValue: $setup.settingConfig.paddingLeft,
                              "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => $setup.settingConfig.paddingLeft = $event),
                              disabled: !$setup.settingConfig.flex,
                              min: 0,
                              max: 20
                            }, null, 8, ["modelValue", "disabled"])
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_form_item, { label: "右间距" }, {
                          default: withCtx(() => [
                            createVNode(_component_el_input_number, {
                              modelValue: $setup.settingConfig.paddingRight,
                              "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => $setup.settingConfig.paddingRight = $event),
                              disabled: !$setup.settingConfig.flex,
                              min: 0,
                              max: 20
                            }, null, 8, ["modelValue", "disabled"])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["model"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          _: 1
        }, 8, ["style"])
      ]),
      _: 1
    })
  ]);
}
const SettingPanel = /* @__PURE__ */ _export_sfc(_sfc_main$l, [["render", _sfc_render$k]]);
const index_vue_vue_type_style_index_0_scoped_2dfc2f08_lang = "";
const _sfc_main$k = {
  props: {
    prefix: {
      type: String,
      default: "m"
    },
    name: {
      type: String,
      required: true
    },
    color: {
      type: String,
      default: "#333"
    }
  },
  setup(props2) {
    const symbolId = computed(() => `#${props2.prefix}-${props2.name}`);
    return {
      symbolId
    };
  }
};
const _hoisted_1$9 = {
  class: "svg-icon",
  "aria-hidden": "true"
};
const _hoisted_2$9 = ["xlink:href", "fill"];
function _sfc_render$j(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("svg", _hoisted_1$9, [
    createElementVNode("use", {
      "xlink:href": $setup.symbolId,
      fill: $props.color
    }, null, 8, _hoisted_2$9)
  ]);
}
const SvgIcon = /* @__PURE__ */ _export_sfc(_sfc_main$k, [["render", _sfc_render$j], ["__scopeId", "data-v-2dfc2f08"]]);
const props = {
  /** 是否渲染H5 UI组件 */
  h5: {
    type: Boolean,
    default: false
  },
  /** 组件配置项 */
  item: {
    type: Object,
    default: {}
  },
  /** 索引位置 */
  index: {
    type: Number,
    default: 0
  },
  /** card索引位置 */
  cardIndex: {
    type: Number,
    default: -1
  },
  /** 是否当前选中项 */
  selected: {
    type: Boolean,
    default: false
  },
  /** 是否设计器中展示 */
  designer: {
    type: Boolean,
    default: false
  },
  /** 组件绑定值 */
  modelValue: {
    type: [String, Number, Array, Date],
    default: null
  },
  /** 表单数据，表单组件中使用 */
  formData: {
    type: Object,
    default: null
  },
  /** 详情页中展示 */
  detail: {
    type: Boolean,
    default: false
  }
};
const init = (props2, emit) => {
  const fieldModel = computed({
    get() {
      return props2.modelValue;
    },
    set(val) {
      if (!props2.designer && !props2.item.notFormItem) {
        emit("update:modelValue", val);
      }
    }
  });
  watch(() => props2.item.options.defaultValue, (val) => {
    if (!props2.modelValue) {
      fieldModel.value = val;
    }
    if (props2.designer) {
      emit("update:modelValue", val);
    }
  }, { immediate: true });
  let rules = reactive([{
    required: !props2.item.options.hidden && !props2.item.options.readonly && props2.item.options.required,
    message: props2.h5 ? "" : props2.item.options.requiredMessage,
    trigger: "change"
  }]);
  const events = computed(() => props2.item.events || {});
  const { onChange, onFocus, onBlur, onValidate } = events.value;
  if (onValidate && !props2.item.options.hidden && !props2.item.options.readonly) {
    if (props2.h5) {
      const customFn = (value) => {
        return new Promise((resolve) => {
          const validateFn = new Function("value", "formData", "callback", onValidate);
          let errorMsg = true;
          const callback = (msg) => {
            if (msg) {
              errorMsg = msg;
            }
            resolve(errorMsg);
          };
          validateFn(value, props2.formData, callback);
        });
      };
      rules.push({
        validator: customFn
      });
    } else {
      const customFn = (rule, value, callback) => {
        const validateFn = new Function("value", "formData", "callback", onValidate);
        const _callback = (msg) => {
          if (msg) {
            callback(new Error(msg));
          }
          callback();
        };
        validateFn(value, props2.formData, _callback);
      };
      rules.push({
        validator: customFn,
        trigger: ["blur", "change"]
      });
    }
  }
  const handleChangeEvent = (val) => {
    if (onChange) {
      const changeFn = new Function("value", "formData", onChange);
      changeFn(val, props2.formData);
    }
  };
  const handleBlurEvent = (event) => {
    if (onFocus) {
      const blurFn = new Function("event", onFocus);
      blurFn(event);
    }
  };
  const handleFocusEvent = (event) => {
    if (onBlur) {
      const focusFn = new Function("event", onBlur);
      focusFn(event);
    }
  };
  watch(() => props2.modelValue, (val) => {
    handleChangeEvent(val);
  });
  if (props2.designer) {
    rules = reactive([]);
  }
  return {
    fieldModel,
    rules,
    handleBlurEvent,
    handleFocusEvent
  };
};
const _sfc_main$j = {
  name: "MCard",
  props,
  emits: ["update:modelValue"],
  setup(props2, { emit }) {
    return init(props2, emit);
  }
};
function _sfc_render$i(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_widget_form_item = resolveComponent("widget-form-item");
  return openBlock(), createBlock(_component_widget_form_item, {
    designer: _ctx.designer,
    type: _ctx.item.type,
    selected: _ctx.selected,
    index: _ctx.index,
    "card-index": _ctx.cardIndex
  }, {
    default: withCtx(() => [
      renderSlot(_ctx.$slots, "default", {
        components: _ctx.item.components
      })
    ]),
    _: 3
  }, 8, ["designer", "type", "selected", "index", "card-index"]);
}
const MCard = /* @__PURE__ */ _export_sfc(_sfc_main$j, [["render", _sfc_render$i]]);
const _sfc_main$i = {
  name: "MCascader",
  props,
  emits: ["update:modelValue"],
  setup(props2, { emit }) {
    const fieldRef = ref(null);
    const showPicker = ref(false);
    const valueTxt = ref("");
    const cascaderValue = ref("");
    const fieldNames = {
      text: "label",
      value: "value",
      children: "children"
    };
    const modelValue = computed(() => props2.modelValue);
    watch(modelValue, (val) => {
      if (!val) {
        valueTxt.value = "";
      }
    });
    const onFinish = ({ selectedOptions }) => {
      showPicker.value = false;
      valueTxt.value = selectedOptions.map((option) => option.label).join("/");
      emit("update:modelValue", cascaderValue.value);
    };
    const onShowPicker = () => {
      if (!props2.item.options.readonly && !props2.item.options.disabled) {
        showPicker.value = true;
      }
    };
    return {
      fieldRef,
      showPicker,
      valueTxt,
      cascaderValue,
      fieldNames,
      onFinish,
      onShowPicker,
      ...init(props2, emit)
    };
  }
};
function _sfc_render$h(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_van_field = resolveComponent("van-field");
  const _component_el_cascader = resolveComponent("el-cascader");
  const _component_widget_form_item = resolveComponent("widget-form-item");
  const _component_van_cascader = resolveComponent("van-cascader");
  const _component_van_popup = resolveComponent("van-popup");
  return openBlock(), createElementBlock(Fragment, null, [
    _ctx.h5 ? (openBlock(), createBlock(_component_van_field, {
      key: 0,
      modelValue: $setup.valueTxt,
      "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.valueTxt = $event),
      "is-link": "",
      readonly: "",
      name: _ctx.item.options && _ctx.item.options.name,
      label: _ctx.item.options && _ctx.item.options.label,
      disabled: _ctx.item.options && _ctx.item.options.disabled,
      placeholder: _ctx.item.options && _ctx.item.options.placeholder,
      clearable: _ctx.item.options && _ctx.item.options.clearable,
      required: _ctx.item.options && _ctx.item.options.required,
      rules: _ctx.rules,
      onClick: $setup.onShowPicker
    }, null, 8, ["modelValue", "name", "label", "disabled", "placeholder", "clearable", "required", "rules", "onClick"])) : (openBlock(), createBlock(_component_widget_form_item, {
      key: 1,
      designer: _ctx.designer,
      rules: _ctx.rules,
      prop: _ctx.item.options.name,
      label: _ctx.item.options.label,
      selected: _ctx.selected,
      index: _ctx.index,
      "card-index": _ctx.cardIndex
    }, {
      default: withCtx(() => [
        createVNode(_component_el_cascader, {
          ref: "fieldRef",
          modelValue: _ctx.fieldModel,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => _ctx.fieldModel = $event),
          style: { "flex": "1" },
          options: _ctx.item.options.optionItems,
          props: { expandTrigger: _ctx.item.options.expandTrigger },
          disabled: _ctx.item.options && _ctx.item.options.disabled,
          placeholder: _ctx.item.options && _ctx.item.options.placeholder,
          clearable: _ctx.item.options && _ctx.item.options.clearable,
          onFocus: _ctx.handleFocusEvent,
          onBlur: _ctx.handleBlurEvent
        }, null, 8, ["modelValue", "options", "props", "disabled", "placeholder", "clearable", "onFocus", "onBlur"])
      ]),
      _: 1
    }, 8, ["designer", "rules", "prop", "label", "selected", "index", "card-index"])),
    createVNode(_component_van_popup, {
      show: $setup.showPicker,
      "onUpdate:show": _cache[4] || (_cache[4] = ($event) => $setup.showPicker = $event),
      round: "",
      position: "bottom"
    }, {
      default: withCtx(() => [
        createVNode(_component_van_cascader, {
          ref: "fieldRef",
          modelValue: $setup.cascaderValue,
          "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.cascaderValue = $event),
          title: "请选择所在地区",
          options: _ctx.item.options.optionItems,
          "field-names": $setup.fieldNames,
          onClose: _cache[3] || (_cache[3] = ($event) => $setup.showPicker = false),
          onFinish: $setup.onFinish
        }, null, 8, ["modelValue", "options", "field-names", "onFinish"])
      ]),
      _: 1
    }, 8, ["show"])
  ], 64);
}
const MCascader = /* @__PURE__ */ _export_sfc(_sfc_main$i, [["render", _sfc_render$h]]);
const _sfc_main$h = {
  name: "MCheckbox",
  props,
  emits: ["update:modelValue"],
  setup(props2, { emit }) {
    const fieldRef = ref(null);
    return {
      fieldRef,
      ...init(props2, emit)
    };
  }
};
function _sfc_render$g(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_van_checkbox = resolveComponent("van-checkbox");
  const _component_van_checkbox_group = resolveComponent("van-checkbox-group");
  const _component_van_field = resolveComponent("van-field");
  const _component_el_checkbox_button = resolveComponent("el-checkbox-button");
  const _component_el_checkbox = resolveComponent("el-checkbox");
  const _component_el_checkbox_group = resolveComponent("el-checkbox-group");
  const _component_widget_form_item = resolveComponent("widget-form-item");
  return _ctx.h5 ? (openBlock(), createBlock(_component_van_field, {
    key: 0,
    name: _ctx.item.options && _ctx.item.options.name,
    label: _ctx.item.options && _ctx.item.options.label,
    required: _ctx.item.options && _ctx.item.options.required,
    rules: _ctx.rules,
    autocomplete: "off"
  }, {
    input: withCtx(() => [
      createVNode(_component_van_checkbox_group, {
        ref: "fieldRef",
        modelValue: _ctx.fieldModel,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => _ctx.fieldModel = $event),
        disabled: _ctx.item.options && _ctx.item.options.disabled,
        direction: _ctx.item.options && _ctx.item.options.horizontal ? "horizontal" : "vertical"
      }, {
        default: withCtx(() => [
          (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.item.options.optionItems, (r, i) => {
            return openBlock(), createBlock(_component_van_checkbox, {
              key: i,
              name: r.value,
              disabled: r.disabled,
              style: normalizeStyle({ marginBottom: _ctx.item.options && _ctx.item.options.horizontal ? "0" : "8px" })
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(r.label), 1)
              ]),
              _: 2
            }, 1032, ["name", "disabled", "style"]);
          }), 128))
        ]),
        _: 1
      }, 8, ["modelValue", "disabled", "direction"])
    ]),
    _: 1
  }, 8, ["name", "label", "required", "rules"])) : (openBlock(), createBlock(_component_widget_form_item, {
    key: 1,
    designer: _ctx.designer,
    rules: _ctx.rules,
    prop: _ctx.item.options.name,
    label: _ctx.item.options.label,
    selected: _ctx.selected,
    index: _ctx.index,
    "card-index": _ctx.cardIndex
  }, {
    default: withCtx(() => [
      createVNode(_component_el_checkbox_group, {
        ref: "fieldRef",
        modelValue: _ctx.fieldModel,
        "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => _ctx.fieldModel = $event),
        disabled: _ctx.item.options && _ctx.item.options.disabled
      }, {
        default: withCtx(() => [
          _ctx.item.options.styleButton ? (openBlock(true), createElementBlock(Fragment, { key: 0 }, renderList(_ctx.item.options.optionItems, (r, i) => {
            return openBlock(), createBlock(_component_el_checkbox_button, {
              key: i,
              label: r.value,
              disabled: r.disabled,
              style: normalizeStyle({ width: _ctx.item.options.horizontal ? "auto" : "100%" })
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(r.label), 1)
              ]),
              _: 2
            }, 1032, ["label", "disabled", "style"]);
          }), 128)) : (openBlock(true), createElementBlock(Fragment, { key: 1 }, renderList(_ctx.item.options.optionItems, (r, i) => {
            return openBlock(), createBlock(_component_el_checkbox, {
              key: i,
              label: r.value,
              disabled: r.disabled,
              style: normalizeStyle({ width: _ctx.item.options.horizontal ? "auto" : "100%" })
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(r.label), 1)
              ]),
              _: 2
            }, 1032, ["label", "disabled", "style"]);
          }), 128))
        ]),
        _: 1
      }, 8, ["modelValue", "disabled"])
    ]),
    _: 1
  }, 8, ["designer", "rules", "prop", "label", "selected", "index", "card-index"]));
}
const MCheckbox = /* @__PURE__ */ _export_sfc(_sfc_main$h, [["render", _sfc_render$g]]);
const mCorrelation_vue_vue_type_style_index_0_scoped_44ffc62b_lang = "";
const _sfc_main$g = {
  name: "MCorrelation",
  props,
  emits: ["update:modelValue"],
  setup(props2, { emit }) {
    const dialogVisible = ref(false);
    const popupVisible = ref(false);
    const { proxy } = getCurrentInstance();
    let showIndex = 0;
    watch([dialogVisible, popupVisible], (val) => {
      if (val[0] !== val[1]) {
        showIndex++;
        list = props2.modelValue || [];
      }
    });
    let list = props2.modelValue || [];
    const onCallback = (e) => {
      list = [...e];
    };
    const selectIds = computed(() => {
      return list.map((m) => m.id);
    });
    const onSave = () => {
      const { limit, tip } = props2.item.options;
      if (list.length > limit) {
        if (props2.h5) {
          Toast({
            message: tip || "超出最多关联数量",
            icon: "info-o",
            iconSize: "20px"
          });
        } else {
          proxy.$message.error(tip || "超出最多关联数量");
        }
        return false;
      }
      dialogVisible.value = false;
      popupVisible.value = false;
      emit("update:modelValue", list);
    };
    const vantRules = [{ validator: () => new Promise((resolve) => {
      resolve(!props2.item.options.required || list.length > 0);
    }) }];
    return {
      ...init(props2, emit),
      showIndex,
      list,
      selectIds,
      dialogVisible,
      popupVisible,
      vantRules,
      onCallback,
      onSave
    };
  }
};
const _hoisted_1$8 = {
  key: 0,
  class: "van-correlation__tip"
};
const _hoisted_2$8 = ["tabindex"];
const _hoisted_3$7 = {
  key: 0,
  class: "footer"
};
const _hoisted_4$5 = ["tabindex"];
const _hoisted_5$5 = {
  key: 0,
  class: "ep-footer"
};
const _hoisted_6$4 = {
  key: 0,
  class: "ep-correlation__tip"
};
const _hoisted_7$3 = { class: "dialog-footer" };
function _sfc_render$f(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_van_button = resolveComponent("van-button");
  const _component_van_field = resolveComponent("van-field");
  const _component_Plus = resolveComponent("Plus");
  const _component_el_button = resolveComponent("el-button");
  const _component_widget_form_item = resolveComponent("widget-form-item");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_van_nav_bar = resolveComponent("van-nav-bar");
  const _component_van_popup = resolveComponent("van-popup");
  return openBlock(), createElementBlock(Fragment, null, [
    _ctx.h5 ? (openBlock(), createBlock(_component_van_field, {
      key: 0,
      ref: "fieldRef",
      class: "m-van-cell",
      name: _ctx.item.options && _ctx.item.options.name,
      label: _ctx.item.options && _ctx.item.options.label,
      required: _ctx.item.options && !_ctx.detail && _ctx.item.options.required,
      rules: $setup.vantRules,
      error: false
    }, {
      input: withCtx(() => [
        renderSlot(_ctx.$slots, "tip", {}, () => [
          _ctx.item.options.tip ? (openBlock(), createElementBlock("div", _hoisted_1$8, toDisplayString(_ctx.item.options.tip), 1)) : createCommentVNode("", true)
        ], true),
        createVNode(TransitionGroup, {
          tag: "ul",
          class: "correlation-list",
          name: "list"
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.fieldModel, (obj, i) => {
              return openBlock(), createElementBlock("li", {
                key: i,
                class: "correlation-item",
                tabindex: i
              }, [
                renderSlot(_ctx.$slots, "default", {
                  item: obj,
                  remove: () => _ctx.fieldModel.splice(i, 1)
                }, () => [
                  withDirectives(createElementVNode("span", null, "请在表单组件中使用correlation插槽", 512), [
                    [vShow, !_ctx.designer]
                  ])
                ], true)
              ], 8, _hoisted_2$8);
            }), 128))
          ]),
          _: 3
        }),
        !_ctx.detail ? (openBlock(), createElementBlock("div", _hoisted_3$7, [
          renderSlot(_ctx.$slots, "btn", {}, () => [
            createVNode(_component_van_button, {
              plain: "",
              hairline: "",
              type: "primary",
              icon: "add-o",
              size: "small",
              onClick: _cache[0] || (_cache[0] = ($event) => $setup.popupVisible = true)
            }, {
              default: withCtx(() => [
                createTextVNode(" 添加审批 ")
              ]),
              _: 1
            })
          ], true)
        ])) : createCommentVNode("", true)
      ]),
      _: 3
    }, 8, ["name", "label", "required", "rules"])) : (openBlock(), createBlock(_component_widget_form_item, {
      key: 1,
      designer: _ctx.designer,
      rules: _ctx.detail ? [] : _ctx.rules,
      prop: _ctx.item.options.name,
      label: _ctx.item.options.label,
      selected: _ctx.selected,
      index: _ctx.index,
      "card-index": _ctx.cardIndex
    }, {
      default: withCtx(() => [
        createVNode(TransitionGroup, {
          tag: "ul",
          class: "correlation-list",
          name: "list"
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.fieldModel, (obj, i) => {
              return openBlock(), createElementBlock("li", {
                key: i,
                class: "correlation-item",
                tabindex: i
              }, [
                renderSlot(_ctx.$slots, "default", {
                  item: obj,
                  remove: () => _ctx.fieldModel.splice(i, 1)
                }, () => [
                  withDirectives(createElementVNode("span", null, "请在表单组件中使用correlation插槽", 512), [
                    [vShow, !_ctx.designer]
                  ])
                ], true)
              ], 8, _hoisted_4$5);
            }), 128))
          ]),
          _: 3
        }),
        !_ctx.detail ? (openBlock(), createElementBlock("div", _hoisted_5$5, [
          renderSlot(_ctx.$slots, "btn", {}, () => [
            createVNode(_component_el_button, {
              plain: "",
              onClick: _cache[1] || (_cache[1] = ($event) => $setup.dialogVisible = true)
            }, {
              icon: withCtx(() => [
                createVNode(_component_Plus)
              ]),
              default: withCtx(() => [
                createTextVNode(" 添加审批 ")
              ]),
              _: 1
            })
          ], true),
          renderSlot(_ctx.$slots, "tip", {}, () => [
            _ctx.item.options.tip ? (openBlock(), createElementBlock("div", _hoisted_6$4, toDisplayString(_ctx.item.options.tip), 1)) : createCommentVNode("", true)
          ], true)
        ])) : createCommentVNode("", true)
      ]),
      _: 3
    }, 8, ["designer", "rules", "prop", "label", "selected", "index", "card-index"])),
    (openBlock(), createBlock(_component_el_dialog, {
      key: $setup.showIndex,
      modelValue: $setup.dialogVisible,
      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.dialogVisible = $event),
      title: "选择关联审批",
      class: "correlation-dialog",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("span", _hoisted_7$3, [
          createVNode(_component_el_button, {
            onClick: _cache[2] || (_cache[2] = ($event) => $setup.dialogVisible = false)
          }, {
            default: withCtx(() => [
              createTextVNode("取消")
            ]),
            _: 1
          }),
          createVNode(_component_el_button, {
            type: "primary",
            onClick: $setup.onSave
          }, {
            default: withCtx(() => [
              createTextVNode(" 确定 ")
            ]),
            _: 1
          }, 8, ["onClick"])
        ])
      ]),
      default: withCtx(() => [
        renderSlot(_ctx.$slots, "dialog", {
          options: _ctx.item.options,
          callback: $setup.onCallback
        }, () => [
          withDirectives(createElementVNode("span", null, "请在表单组件中使用correlation-dialog插槽", 512), [
            [vShow, !_ctx.designer]
          ])
        ], true)
      ]),
      _: 3
    }, 8, ["modelValue"])),
    (openBlock(), createBlock(_component_van_popup, {
      key: $setup.showIndex,
      show: $setup.popupVisible,
      "onUpdate:show": _cache[5] || (_cache[5] = ($event) => $setup.popupVisible = $event),
      position: "right",
      style: { width: "100%", height: "100%" },
      "safe-area-inset-top": "",
      "safe-area-inset-bottom": ""
    }, {
      default: withCtx(() => [
        createVNode(_component_van_nav_bar, {
          title: "选择审批",
          "left-arrow": "",
          "z-index": "99",
          placeholder: "",
          onClickLeft: _cache[4] || (_cache[4] = ($event) => $setup.popupVisible = false)
        }),
        renderSlot(_ctx.$slots, "dialog", {
          options: _ctx.item.options,
          callback: $setup.onCallback,
          save: $setup.onSave
        }, () => [
          withDirectives(createElementVNode("span", null, "请在表单组件中使用correlation-dialog插槽", 512), [
            [vShow, !_ctx.designer]
          ])
        ], true)
      ]),
      _: 3
    }, 8, ["show"]))
  ], 64);
}
const MCorrelation = /* @__PURE__ */ _export_sfc(_sfc_main$g, [["render", _sfc_render$f], ["__scopeId", "data-v-44ffc62b"]]);
function dateTimeFormat(time) {
  const format = "{y}-{m}-{d} {h}:{i}";
  let date = null;
  if (typeof time === "string") {
    time = parseInt(time);
  }
  date = new Date(time);
  const formatObj = {
    y: date.getFullYear(),
    m: date.getMonth() + 1,
    d: date.getDate(),
    h: date.getHours(),
    i: date.getMinutes()
  };
  const strTime = format.replace(/{(y|m|d|h|i)+}/g, (result, key) => {
    let value = formatObj[key];
    if (result.length > 0 && value < 10) {
      value = "0" + value;
    }
    return value;
  });
  return strTime;
}
const formatAllDatechange = ref("");
const formatAllDate = ref(dateTimeFormat((/* @__PURE__ */ new Date()).getTime()));
const initDate = () => {
  formatAllDate.value = dateTimeFormat((/* @__PURE__ */ new Date()).getTime());
};
let arrdate = reactive([]);
let formatArr = reactive([]);
const hourarr = reactive([]);
const minarr = reactive([]);
const columns = ref([]);
function getYear(type, dates) {
  var dd = /* @__PURE__ */ new Date();
  var n = dates || 0;
  var year = dd.getFullYear() + Number(n);
  if (type === "s") {
    return year + "-01-01";
  }
  if (type === "e") {
    return year + "-12-31";
  }
  if (!type) {
    return year + "-01-01/" + year + "-12-31";
  }
  return "";
}
function getchooseDay(begin, end) {
  var beginTime = begin.split("-");
  var endTime = end.split("-");
  var beginDay = /* @__PURE__ */ new Date();
  beginDay.setUTCFullYear(beginTime[0], beginTime[1] - 1, beginTime[2]);
  var endDay = /* @__PURE__ */ new Date();
  endDay.setUTCFullYear(endTime[0], endTime[1] - 1, endTime[2]);
  var unixDb = beginDay.getTime();
  var unixDe = endDay.getTime();
  const arrDate = [];
  for (var k = unixDb; k <= unixDe; ) {
    arrDate.push(moment(parseInt(k)).format("YYYY-MM-DD"));
    k = k + 24 * 60 * 60 * 1e3;
  }
  return arrDate;
}
const dateFormat = (value) => {
  const d = new Date(value);
  const year = d.getFullYear();
  const current = (/* @__PURE__ */ new Date()).getFullYear();
  const month = d.getMonth() > 8 ? d.getMonth() + 1 : "0" + (d.getMonth() + 1);
  const day = d.getDate() > 9 ? d.getDate() : "0" + d.getDate();
  const date = month + "月" + day + "日" + getdaytext(d.getDay());
  let time = "";
  if (year !== current) {
    time = year + "年" + date;
  } else {
    time = date;
  }
  return time;
};
const getdaytext = (weekNum) => {
  let week = "";
  switch (weekNum) {
    case 0:
      week = "周日";
      break;
    case 1:
      week = "周一";
      break;
    case 2:
      week = "周二";
      break;
    case 3:
      week = "周三";
      break;
    case 4:
      week = "周四";
      break;
    case 5:
      week = "周五";
      break;
    case 6:
      week = "周六";
      break;
  }
  return week;
};
const getcolumnsDate = () => {
  arrdate = getchooseDay(getYear("s", -1), getYear("e", 1));
  formatArr = arrdate.map((it) => {
    return dateFormat(it);
  });
  const time = dateTimeFormat((/* @__PURE__ */ new Date()).getTime());
  const index2 = currentIndexs(1, time);
  formatArr[index2] = formatArr[index2].toString().split("周")[0] + "今天";
  for (let i = 0; i < 24; i++) {
    hourarr.push(i > 9 ? i.toString() + "时" : "0" + i + "时");
  }
  for (let i = 0; i < 60; i++) {
    minarr.push(i > 9 ? i.toString() + "分" : "0" + i + "分");
  }
  const columnsDate = [
    {
      values: formatArr,
      className: "dateTime",
      defaultIndex: currentIndexs(1, formatAllDate.value)
    },
    {
      values: hourarr,
      className: "hourarr",
      defaultIndex: currentIndexs(2, formatAllDate.value)
    },
    {
      values: minarr,
      className: "minarr",
      defaultIndex: currentIndexs(3, formatAllDate.value)
    }
  ];
  return columnsDate;
};
const currentIndexs = (column, value) => {
  let index2 = 0;
  const timeArr = value.replace(" ", ":").split(":");
  if (column === 1) {
    index2 = arrdate.map((item) => item).indexOf(timeArr[0]);
  } else if (column === 2) {
    index2 = hourarr.map((item) => item).indexOf(timeArr[1] + "时");
  } else {
    index2 = minarr.map((item) => item).indexOf(timeArr[2] + "分");
  }
  return index2;
};
const onChangeDate = (value) => {
  let currentyear = "";
  let currentmonth = "";
  let currentday = "";
  const currenthour = value[1].replace("时", "");
  const cirremtminutes = value[2].replace("分", "");
  const type = isNaN(value[0].substr(0, 4));
  if (type) {
    currentyear = (/* @__PURE__ */ new Date()).getFullYear();
    currentmonth = value[0].substr(0, 2);
    currentday = value[0].substr(3, 2);
  } else {
    currentyear = value[0].substr(0, 4);
    currentmonth = value[0].substr(5, 2);
    currentday = value[0].substr(8, 2);
  }
  const currentminhou = currentyear + "-" + currentmonth + "-" + currentday + " " + currenthour + ":" + cirremtminutes;
  formatAllDatechange.value = currentminhou;
};
const confirmchooseTime = () => {
  if (!formatAllDatechange.value) {
    formatAllDate.value = dateTimeFormat((/* @__PURE__ */ new Date()).getTime());
  } else {
    formatAllDate.value = formatAllDatechange.value;
  }
};
const _sfc_main$f = {
  name: "MDate",
  props,
  emits: ["update:modelValue"],
  setup(props2, { emit }) {
    const fieldRef = ref(null);
    const showPicker = ref(false);
    const currentDate = ref(/* @__PURE__ */ new Date());
    const type = computed(() => props2.item.options.type || "datetime");
    const autowidth = computed(() => {
      if (props2.item.options.autowidth === void 0) {
        return true;
      }
      return props2.item.options.autowidth;
    });
    const format = computed(() => {
      if (props2.item.options.format) {
        return props2.item.options.format;
      }
      if (props2.item.options.type === "datetime") {
        return "YYYY-MM-DD HH:mm:ss";
      }
      return "YYYY-MM-DD";
    });
    const formatter = (type2, val) => {
      if (type2 === "year") {
        return val + "年";
      }
      if (type2 === "month") {
        return val + "月";
      }
      if (type2 === "day") {
        return val + "日";
      }
      return val;
    };
    const onShowPicker = () => {
      if (!props2.item.options.readonly && !props2.item.options.disabled) {
        if (type.value === "datetime") {
          initDate();
          columns.value = getcolumnsDate();
        }
        showPicker.value = true;
      }
    };
    const onConfirm = (val) => {
      emit("update:modelValue", moment(val).format(format.value));
      showPicker.value = false;
    };
    const onConfirm2 = () => {
      confirmchooseTime();
      emit("update:modelValue", moment(formatAllDate.value).format(format.value));
      showPicker.value = false;
    };
    return {
      fieldRef,
      showPicker,
      currentDate,
      formatAllDate,
      type,
      autowidth,
      format,
      formatter,
      columns,
      onShowPicker,
      onConfirm,
      onConfirm2,
      onChangeDate,
      ...init(props2, emit)
    };
  }
};
function _sfc_render$e(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_van_field = resolveComponent("van-field");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_widget_form_item = resolveComponent("widget-form-item");
  const _component_van_picker = resolveComponent("van-picker");
  const _component_van_datetime_picker = resolveComponent("van-datetime-picker");
  const _component_van_popup = resolveComponent("van-popup");
  return openBlock(), createElementBlock(Fragment, null, [
    _ctx.h5 ? (openBlock(), createBlock(_component_van_field, {
      key: 0,
      modelValue: _ctx.fieldModel,
      "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => _ctx.fieldModel = $event),
      "is-link": "",
      readonly: "",
      name: _ctx.item.options && _ctx.item.options.name,
      label: _ctx.item.options && _ctx.item.options.label,
      disabled: _ctx.item.options && _ctx.item.options.disabled,
      placeholder: _ctx.item.options && _ctx.item.options.placeholder,
      required: _ctx.item.options && _ctx.item.options.required,
      rules: _ctx.rules,
      onClick: $setup.onShowPicker,
      onFocus: _ctx.handleFocusEvent,
      onBlur: _ctx.handleBlurEvent
    }, null, 8, ["modelValue", "name", "label", "disabled", "placeholder", "required", "rules", "onClick", "onFocus", "onBlur"])) : (openBlock(), createBlock(_component_widget_form_item, {
      key: 1,
      designer: _ctx.designer,
      rules: _ctx.rules,
      prop: _ctx.item.options.name,
      label: _ctx.item.options.label,
      selected: _ctx.selected,
      index: _ctx.index,
      "card-index": _ctx.cardIndex
    }, {
      default: withCtx(() => [
        createVNode(_component_el_date_picker, {
          ref: "fieldRef",
          modelValue: _ctx.fieldModel,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => _ctx.fieldModel = $event),
          type: $setup.type,
          style: normalizeStyle([{ "display": "inline-flex" }, { width: $setup.autowidth ? "100%" : "220px" }]),
          disabled: _ctx.item.options && _ctx.item.options.disabled,
          readonly: _ctx.item.options && _ctx.item.options.readonly,
          placeholder: _ctx.item.options && _ctx.item.options.placeholder,
          clearable: _ctx.item.options && _ctx.item.options.clearable,
          format: $setup.format,
          "value-format": $setup.format,
          editable: _ctx.item.options && _ctx.item.options.editable,
          onFocus: _ctx.handleFocusEvent,
          onBlur: _ctx.handleBlurEvent
        }, null, 8, ["modelValue", "type", "style", "disabled", "readonly", "placeholder", "clearable", "format", "value-format", "editable", "onFocus", "onBlur"])
      ]),
      _: 1
    }, 8, ["designer", "rules", "prop", "label", "selected", "index", "card-index"])),
    createVNode(_component_van_popup, {
      show: $setup.showPicker,
      "onUpdate:show": _cache[5] || (_cache[5] = ($event) => $setup.showPicker = $event),
      round: "",
      position: "bottom"
    }, {
      default: withCtx(() => [
        $setup.type === "datetime" ? (openBlock(), createBlock(_component_van_picker, {
          key: 0,
          ref: "fieldRef",
          title: _ctx.item.options.label,
          columns: $setup.columns,
          onConfirm: $setup.onConfirm2,
          onCancel: _cache[2] || (_cache[2] = ($event) => $setup.showPicker = false),
          onChange: $setup.onChangeDate
        }, null, 8, ["title", "columns", "onConfirm", "onChange"])) : (openBlock(), createBlock(_component_van_datetime_picker, {
          key: 1,
          ref: "fieldRef",
          modelValue: $setup.currentDate,
          "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.currentDate = $event),
          title: _ctx.item.options.label,
          type: "date",
          formatter: $setup.formatter,
          onConfirm: $setup.onConfirm,
          onCancel: _cache[4] || (_cache[4] = ($event) => $setup.showPicker = false)
        }, null, 8, ["modelValue", "title", "formatter", "onConfirm"]))
      ]),
      _: 1
    }, 8, ["show"])
  ], 64);
}
const MDate = /* @__PURE__ */ _export_sfc(_sfc_main$f, [["render", _sfc_render$e]]);
function parseBase64(base64) {
  const arr = base64.split(",");
  const mime = arr[0].match(/:(.*?);/)[1];
  return {
    mime,
    data: arr[1]
  };
}
function base64ToUint8Array(base64) {
  const parsedBase64 = parseBase64(base64);
  const bstr = atob(parsedBase64.data);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return u8arr;
}
function base64ToBlob(base64) {
  const parsedBase64 = parseBase64(base64);
  const u8arr = base64ToUint8Array(base64);
  return new Blob([u8arr], { type: parsedBase64.mime });
}
function blobToFile(blobData, fileName) {
  const date = /* @__PURE__ */ new Date();
  blobData.lastModifiedDate = date;
  blobData.lastModified = date.getTime();
  blobData.name = fileName;
  return blobData;
}
function base64ToFile(base64, fileName, mimeType = null) {
  let file = null;
  if (window.File !== void 0) {
    const parsedBase64 = parseBase64(base64);
    const u8arr = base64ToUint8Array(base64);
    file = new File([u8arr], fileName, {
      type: parsedBase64.mime
    });
  } else {
    file = blobToFile(base64ToBlob(base64), fileName);
  }
  return file;
}
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    let fileResult = "";
    reader.readAsDataURL(file);
    reader.onload = function() {
      fileResult = reader.result;
    };
    reader.onerror = function(error) {
      reject(error);
    };
    reader.onloadend = function() {
      resolve(fileResult);
    };
  });
}
async function pressImg(file, quality = 1, sizeThreshold = 512e3, targetWidth = 800, targetHeight = null) {
  return new Promise((resolve, reject) => {
    if (!file.type.includes("image")) {
      resolve("文件格式非图片");
    } else {
      fileToBase64(file).then((base64) => {
        if (base64) {
          const image = new Image();
          image.src = base64;
          image.onload = function() {
            if (file.size <= sizeThreshold && this.width <= targetWidth) {
              resolve(file);
            } else {
              const canvas = document.createElement("canvas");
              const context = canvas.getContext("2d");
              const scale = this.width / this.height;
              canvas.width = targetWidth;
              canvas.height = targetHeight || targetWidth / scale;
              context.drawImage(image, 0, 0, canvas.width, canvas.height);
              const dataURL = canvas.toDataURL(file.type, quality);
              const newFile = base64ToFile(dataURL, file.name);
              resolve(newFile);
            }
          };
        } else {
          resolve("图片转换异常");
        }
      }).catch((error) => {
        reject(error);
      });
    }
  });
}
function downloadByBlob(url, name) {
  const image = new Image();
  image.setAttribute("crossOrigin", "anonymous");
  image.src = url;
  image.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = image.width;
    canvas.height = image.height;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(image, 0, 0, image.width, image.height);
    canvas.toBlob((blob) => {
      const url2 = URL.createObjectURL(blob);
      download(url2, name);
      URL.revokeObjectURL(url2);
    });
  };
}
function download(href, name) {
  const eleLink = document.createElement("a");
  eleLink.download = name;
  eleLink.href = href;
  eleLink.click();
  eleLink.remove();
}
const getIconByFileType = (file) => {
  const type = getFileType(file);
  if (type.includes("image/")) {
    return "";
  }
  if (type === "application/msword") {
    return "doc";
  }
  if (type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
    return "docx";
  }
  if (type === "application/vnd.ms-excel") {
    return "xls";
  }
  if (type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet") {
    return "xlsx";
  }
  if (type === "application/vnd.ms-powerpoint") {
    return "ppt";
  }
  if (type === "application/vnd.openxmlformats-officedocument.presentationml.presentation") {
    return "ppt";
  }
  if (type === "application/x-zip-compressed") {
    return "zip";
  }
  return "unknown";
};
const getFileType = (file) => {
  let { type } = file;
  if (!type) {
    type = file.raw.type;
  }
  return type || "unknown";
};
const savePicture = (picurl) => {
  Toast.loading({
    message: "正在保存...",
    forbidClick: true,
    duration: 0,
    loadingType: "spinner"
  });
  const dtask = plus.downloader.createDownload(picurl, {}, function(d, status) {
    console.log("下载结果", d, status);
    if (status === 200) {
      plus.gallery.save(picurl, function() {
        Toast.clear();
        Toast("保存成功");
      }, function(e) {
        Toast.clear();
        console.log("保存失败，请重试！", e);
        Toast("保存失败，请重试！");
      });
    } else {
      Toast.clear();
      Toast("Download failed: " + status);
    }
  });
  dtask.start();
};
const mFileupload_vue_vue_type_style_index_0_scoped_607ef605_lang = "";
const _sfc_main$e = {
  name: "MFileupload",
  props,
  emits: ["update:modelValue"],
  setup(props2, { emit }) {
    const { proxy } = getCurrentInstance();
    const fieldRef = ref(null);
    const showViewer = ref(false);
    const preview = computed(() => {
      return Array.isArray(fileList.value) && fileList.value.length > 0;
    });
    const previewIndex = ref(0);
    const imageIndex = computed(() => {
      if (previewIndex.value > fileList.value.length - 1) {
        return 0;
      }
      return previewIndex.value;
    });
    const previewSrcList = computed(() => {
      return fileList.value.map((s) => s.url);
    });
    const prevOverflow = "";
    function closeViewer() {
      document.body.style.overflow = prevOverflow;
      showViewer.value = false;
    }
    const accept = computed(() => {
      let ext = "image/*";
      const { fileTypes } = props2.item.options;
      if (fileTypes && fileTypes.length > 0) {
        ext = "." + props2.item.options.fileTypes.join(",.");
      }
      return ext;
    });
    const fileList = ref([]);
    const setFileList = (files) => {
      const { actionBlob } = props2.item.options;
      if (files && actionBlob) {
        const list = files.filter((m) => m.id && (!m.url || m.url.indexOf("blob:") !== -1));
        list.forEach((file) => {
          if (getFileType(file).includes("image/")) {
            file.url = "";
            proxy.$axios.preview(actionBlob + "/" + file.id).then((res) => {
              file.url = res;
            });
          }
        });
      }
      fileList.value = files || [];
      console.log("fileList.value :>> ", fileList.value);
    };
    const downloadFile = (file, mobile) => {
      if (mobile) {
        const { actionBlob } = props2.item.options;
        const remoteUrl = proxy.$axios.getUrl(actionBlob + "/" + file.id);
        const extFileName = file.name.substring(file.name.lastIndexOf(".") + 1);
        const params = {
          fileName: file.uid || file.id,
          // 文件名
          fileType: extFileName,
          // 文件类型  doc, docx, xls, xlsx, ppt, pptx, pdf
          url: location.origin + remoteUrl
          // 下载资源的 url，完整的url地址 https://xxxxxx.xx
        };
        if (window.ECampus) {
          window.ECampus.downloadFile(params);
        } else {
          proxy.$axios.download(actionBlob + "/" + file.id);
        }
      } else {
        if (getFileType(file).includes("image/")) {
          downloadByBlob(file.url, file.name);
        } else {
          const { actionBlob } = props2.item.options;
          proxy.$axios.download(actionBlob + "/" + file.id);
        }
      }
    };
    onMounted(() => {
      const { camera } = props2.item.options;
      if (camera && fieldRef) {
        fieldRef.value.$refs.uploadRef.$refs.inputRef.setAttribute("capture", "camera");
      }
    });
    watch(() => props2.modelValue, (files) => {
      if (files) {
        setFileList(files);
      }
    }, { immediate: true });
    const handleRemove = (file) => {
      fileList.value.splice(fileList.value.indexOf(file), 1);
    };
    const handlePictureCardPreview = (file) => {
      if (props2.h5) {
        ImagePreview({
          images: [file.url],
          closeable: true,
          showIndex: false
        });
      } else {
        if (!preview.value)
          return;
        const index2 = fileList.value.findIndex((x) => x === file);
        previewIndex.value = index2;
        document.body.style.overflow = "hidden";
        showViewer.value = true;
      }
    };
    const handleBeforeUpload = async (file) => {
      const fileTypes = props2.item.options.fileTypes || [];
      const extFileName = file.name.substring(file.name.lastIndexOf(".") + 1);
      if (!fileTypes.some((ext) => extFileName.toLowerCase() === ext.toLowerCase())) {
        if (props2.h5) {
          Toast({
            message: `不支持格式：${file.type}`,
            icon: "info-o",
            iconSize: "20px"
          });
        } else {
          proxy.$message.error(`不支持格式：${file.type}`);
        }
        return false;
      }
      const fileMaxSize = props2.item.options.fileMaxSize || 5;
      if (file.size >= Number(fileMaxSize) * 1024 * 1024) {
        if (props2.h5) {
          Toast({
            message: `文件大小已超出：${fileMaxSize}MB`,
            icon: "info-o",
            iconSize: "20px"
          });
        } else {
          proxy.$message.error(`文件大小已超出：${fileMaxSize}MB`);
        }
        return false;
      }
      if (props2.item.options.reduce && file.type.includes("image")) {
        const newfile = await pressImg(file, 0.8).catch(() => {
          if (props2.h5) {
            Toast({
              message: "图片压缩错误！",
              icon: "info-o",
              iconSize: "20px"
            });
          } else {
            proxy.$message.error("图片压缩错误！");
          }
          return false;
        });
        return newfile;
      }
    };
    const handleOnSuccess = (response, uploadFile, uploadFiles) => {
      console.log("handleOnSuccess :>> ", response);
      console.log("uploadFile :>> ", uploadFile);
      console.log("uploadFiles :>> ", uploadFiles);
      const { size, id, url } = response;
      if (size)
        uploadFile.size = size;
      if (id)
        uploadFile.id = id;
      if (url)
        uploadFile.url = url;
      uploadFile.type = uploadFile.raw.type;
      const list = uploadFiles.map((m) => {
        const { uid, name, type, size: size2, id: id2, url: url2 } = m;
        return { uid, name, type, size: size2, id: id2, url: url2 };
      });
      emit("update:modelValue", list);
    };
    const handleOnError = (error, uploadFile, uploadFiles) => {
      console.log("handleOnError :>> ", error);
      console.log("uploadFile :>> ", uploadFile);
      console.log("uploadFiles :>> ", uploadFiles);
      if (props2.h5) {
        Toast({
          message: "上传失败！",
          icon: "info-o",
          iconSize: "20px"
        });
      } else {
        proxy.$message.error("上传失败！");
      }
    };
    const handleOnExceed = () => {
      if (props2.h5) {
        Toast({
          message: `最大上传数量(${props2.item.options.limit})已超出.`,
          icon: "info-o",
          iconSize: "20px"
        });
      } else {
        proxy.$message.error(`最大上传数量(${props2.item.options.limit})已超出.`);
      }
    };
    const handleHttpRequest = (options2) => {
      console.log("options :>> ", options2, fileList);
      const file = fileList.value.find((m) => m.uid === options2.file.uid);
      file.status = "uploading";
      const config = {
        "Content-Type": "multipart/form-data",
        timeout: 999999,
        onUploadProgress: (progressEvent) => {
          file.percentage = Number((progressEvent.loaded / progressEvent.total * 100).toFixed(2));
        }
      };
      const formdata = new FormData();
      formdata.append("file", options2.file);
      proxy.$axios.post(options2.action, formdata, config).then((res) => {
        file.progress = "success";
        options2.onSuccess(res);
      }).catch((error) => {
        console.log("error :>> ", error);
        file.progress = "warning";
        options2.onError(error);
      });
    };
    const hiddenUploadBtn = computed(() => {
      return fileList.value.length >= props2.item.options.limit;
    });
    const uploadBtn = ref(null);
    const clickRightIcon = () => {
      var _a2;
      (_a2 = uploadBtn.value.$.vnode.el) == null ? void 0 : _a2.click();
    };
    return {
      fieldRef,
      preview,
      imageIndex,
      showViewer,
      previewSrcList,
      fileList,
      uploadBtn,
      accept,
      hiddenUploadBtn,
      getFileType,
      getIconByFileType,
      downloadFile,
      downloadByBlob,
      savePicture,
      closeViewer,
      handleRemove,
      handlePictureCardPreview,
      handleBeforeUpload,
      handleOnSuccess,
      handleOnError,
      handleOnExceed,
      handleHttpRequest,
      clickRightIcon,
      ...init(props2, emit)
    };
  }
};
const _hoisted_1$7 = { key: 0 };
const _hoisted_2$7 = {
  key: 0,
  style: { "display": "flex", "width": "100%" }
};
const _hoisted_3$6 = ["src"];
const _hoisted_4$4 = { class: "el-upload-list__item-info" };
const _hoisted_5$4 = { class: "el-upload-list__item-name" };
const _hoisted_6$3 = { class: "el-upload-list__item-file-name" };
const _hoisted_7$2 = { class: "el-upload-list__item-name" };
const _hoisted_8$2 = { class: "el-upload-list__item-file-size" };
const _hoisted_9$2 = {
  key: 2,
  class: "el-upload-list__item-status-label"
};
const _hoisted_10$1 = {
  key: 1,
  class: "el-upload-list__item-actions"
};
const _hoisted_11 = ["onClick"];
const _hoisted_12 = {
  key: 0,
  class: "el-upload-list__item-action"
};
const _hoisted_13 = {
  key: 2,
  class: "flex-center"
};
const _hoisted_14 = ["src"];
const _hoisted_15 = { class: "el-upload-list__item-actions" };
const _hoisted_16 = ["onClick"];
const _hoisted_17 = ["onClick"];
const _hoisted_18 = ["onClick"];
const _hoisted_19 = {
  key: 0,
  class: "van-upload__tip"
};
const _hoisted_20 = {
  key: 0,
  style: { "display": "flex", "width": "100%" }
};
const _hoisted_21 = ["src"];
const _hoisted_22 = { class: "el-upload-list__item-info" };
const _hoisted_23 = { class: "el-upload-list__item-name" };
const _hoisted_24 = { class: "el-upload-list__item-file-name" };
const _hoisted_25 = { class: "el-upload-list__item-name" };
const _hoisted_26 = { style: { "color": "#a8abb2" } };
const _hoisted_27 = {
  key: 2,
  class: "el-upload-list__item-status-label"
};
const _hoisted_28 = {
  key: 4,
  class: "el-icon--close-tip"
};
const _hoisted_29 = {
  key: 1,
  class: "el-upload-list__item-actions"
};
const _hoisted_30 = ["onClick"];
const _hoisted_31 = {
  key: 0,
  class: "el-upload-list__item-action"
};
const _hoisted_32 = {
  key: 2,
  class: "flex-center"
};
const _hoisted_33 = ["src"];
const _hoisted_34 = { class: "el-upload-list__item-actions" };
const _hoisted_35 = ["onClick"];
const _hoisted_36 = ["onClick"];
const _hoisted_37 = ["onClick"];
const _hoisted_38 = {
  key: 0,
  class: "el-upload__tip"
};
function _sfc_render$d(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_van_uploader = resolveComponent("van-uploader");
  const _component_CameraFilled = resolveComponent("CameraFilled");
  const _component_Plus = resolveComponent("Plus");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_svg_icon = resolveComponent("svg-icon");
  const _component_el_progress = resolveComponent("el-progress");
  const _component_Check = resolveComponent("Check");
  const _component_Close = resolveComponent("Close");
  const _component_ZoomIn = resolveComponent("ZoomIn");
  const _component_Download = resolveComponent("Download");
  const _component_Delete = resolveComponent("Delete");
  const _component_el_upload = resolveComponent("el-upload");
  const _component_van_field = resolveComponent("van-field");
  const _component_widget_form_item = resolveComponent("widget-form-item");
  const _component_image_viewer = resolveComponent("image-viewer");
  return openBlock(), createElementBlock(Fragment, null, [
    _ctx.h5 ? (openBlock(), createElementBlock("div", _hoisted_1$7, [
      createVNode(_component_van_field, {
        class: normalizeClass(["m-van-cell", _ctx.item.options.listType]),
        name: _ctx.item.options && _ctx.item.options.name,
        label: _ctx.item.options && _ctx.item.options.label,
        required: _ctx.item.options && !_ctx.detail && _ctx.item.options.required,
        rules: _ctx.rules,
        readonly: "",
        "right-icon": _ctx.item.options.listType !== "picture-card" && !_ctx.detail && !$setup.hiddenUploadBtn ? "add-o" : "",
        autocomplete: "off",
        onClickRightIcon: $setup.clickRightIcon
      }, {
        input: withCtx(() => [
          createVNode(_component_van_uploader, {
            modelValue: $setup.fileList,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.fileList = $event),
            style: { "display": "none" }
          }, null, 8, ["modelValue"]),
          createVNode(_component_el_upload, {
            ref: "fieldRef",
            "file-list": $setup.fileList,
            "onUpdate:fileList": _cache[1] || (_cache[1] = ($event) => $setup.fileList = $event),
            style: { width: "100%" },
            class: normalizeClass([{ hiddenUploadBtn: $setup.hiddenUploadBtn }]),
            accept: $setup.accept,
            action: _ctx.item.options && _ctx.item.options.action,
            disabled: _ctx.item.options && _ctx.item.options.disabled,
            limit: _ctx.item.options && _ctx.item.options.limit,
            "list-type": _ctx.item.options && _ctx.item.options.listType,
            "before-upload": $setup.handleBeforeUpload,
            "on-success": $setup.handleOnSuccess,
            "on-error": $setup.handleOnError,
            "on-exceed": $setup.handleOnExceed,
            "http-request": $setup.handleHttpRequest
          }, createSlots({
            tip: withCtx(() => [
              _ctx.item.options.tip && !_ctx.detail ? (openBlock(), createElementBlock("div", _hoisted_19, toDisplayString(_ctx.item.options.tip), 1)) : createCommentVNode("", true)
            ]),
            default: withCtx(() => [
              _ctx.item.options.listType === "picture-card" && !_ctx.detail && !$setup.hiddenUploadBtn ? (openBlock(), createBlock(_component_el_icon, { key: 0 }, {
                default: withCtx(() => [
                  _ctx.item.options.camera ? (openBlock(), createBlock(_component_CameraFilled, { key: 0 })) : (openBlock(), createBlock(_component_Plus, { key: 1 }))
                ]),
                _: 1
              })) : createCommentVNode("", true),
              _ctx.item.options.listType !== "picture-card" && !_ctx.detail && !$setup.hiddenUploadBtn ? (openBlock(), createBlock(_component_el_button, {
                key: 1,
                ref: "uploadBtn",
                type: "default"
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(_ctx.item.options.btn), 1)
                ]),
                _: 1
              }, 512)) : createCommentVNode("", true)
            ]),
            _: 2
          }, [
            _ctx.item.options.listType !== "text" ? {
              name: "file",
              fn: withCtx(({ file }) => [
                _ctx.item.options.listType === "picture" ? (openBlock(), createElementBlock("div", _hoisted_2$7, [
                  $setup.getIconByFileType(file) ? (openBlock(), createBlock(_component_svg_icon, {
                    key: 0,
                    class: "el-upload-list__item-thumbnail",
                    name: $setup.getIconByFileType(file)
                  }, null, 8, ["name"])) : (openBlock(), createElementBlock("img", {
                    key: 1,
                    class: "el-upload-list__item-thumbnail",
                    src: file.url,
                    alt: ""
                  }, null, 8, _hoisted_3$6)),
                  createElementVNode("div", _hoisted_4$4, [
                    createElementVNode("a", _hoisted_5$4, [
                      createElementVNode("span", _hoisted_6$3, toDisplayString(file.name), 1)
                    ]),
                    createElementVNode("a", _hoisted_7$2, [
                      createElementVNode("span", _hoisted_8$2, toDisplayString(Number(file.size / 1024 / 1024).toFixed(2) + " MB"), 1)
                    ]),
                    file.status === "uploading" ? (openBlock(), createBlock(_component_el_progress, {
                      key: 0,
                      type: "line",
                      "stroke-width": 2,
                      percentage: Number(file.percentage || 0),
                      style: { "margin-top": "0.5rem" }
                    }, null, 8, ["percentage"])) : createCommentVNode("", true)
                  ]),
                  !_ctx.detail ? (openBlock(), createElementBlock("label", _hoisted_9$2, [
                    createVNode(_component_el_icon, { class: "el-icon--upload-success el-icon--check" }, {
                      default: withCtx(() => [
                        createVNode(_component_Check)
                      ]),
                      _: 1
                    })
                  ])) : createCommentVNode("", true),
                  !_ctx.detail ? (openBlock(), createBlock(_component_el_icon, {
                    key: 3,
                    class: "el-icon--upload-success el-icon--close"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_Close, {
                        onClick: ($event) => $setup.handleRemove(file)
                      }, null, 8, ["onClick"])
                    ]),
                    _: 2
                  }, 1024)) : createCommentVNode("", true)
                ])) : createCommentVNode("", true),
                _ctx.item.options.listType === "picture" ? (openBlock(), createElementBlock("div", _hoisted_10$1, [
                  createElementVNode("span", {
                    class: "el-upload-list__item-preview",
                    onClick: ($event) => $setup.handlePictureCardPreview(file)
                  }, [
                    withDirectives(createVNode(_component_el_icon, { class: "m-icon" }, {
                      default: withCtx(() => [
                        createVNode(_component_ZoomIn)
                      ]),
                      _: 2
                    }, 1536), [
                      [vShow, $setup.getFileType(file).includes("image/")]
                    ])
                  ], 8, _hoisted_11),
                  _ctx.detail ? (openBlock(), createElementBlock("span", _hoisted_12, [
                    createVNode(_component_el_icon, {
                      class: "action-icon",
                      onClick: ($event) => $setup.downloadFile(file, true)
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_Download)
                      ]),
                      _: 2
                    }, 1032, ["onClick"])
                  ])) : createCommentVNode("", true)
                ])) : createCommentVNode("", true),
                _ctx.item.options.listType === "picture-card" ? (openBlock(), createElementBlock("div", _hoisted_13, [
                  $setup.getIconByFileType(file) ? (openBlock(), createBlock(_component_svg_icon, {
                    key: 0,
                    class: "el-upload-list__item-thumbnail",
                    style: { "width": "50%", "height": "50%" },
                    name: $setup.getIconByFileType(file)
                  }, null, 8, ["name"])) : (openBlock(), createElementBlock("img", {
                    key: 1,
                    class: "el-upload-list__item-thumbnail",
                    src: file.url,
                    alt: ""
                  }, null, 8, _hoisted_14)),
                  file.status === "uploading" ? (openBlock(), createBlock(_component_el_progress, {
                    key: 2,
                    type: "circle",
                    width: 90,
                    "stroke-width": 5,
                    percentage: Number(file.percentage || 0),
                    style: { "display": "flex", "justify-content": "center", "align-items": "center" }
                  }, null, 8, ["percentage"])) : createCommentVNode("", true),
                  createElementVNode("span", _hoisted_15, [
                    $setup.getFileType(file).includes("image/") ? (openBlock(), createElementBlock("span", {
                      key: 0,
                      class: "el-upload-list__item-preview",
                      onClick: ($event) => $setup.handlePictureCardPreview(file)
                    }, [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          createVNode(_component_ZoomIn)
                        ]),
                        _: 1
                      })
                    ], 8, _hoisted_16)) : createCommentVNode("", true),
                    _ctx.detail ? (openBlock(), createElementBlock("span", {
                      key: 1,
                      class: "el-upload-list__item-download",
                      onClick: ($event) => $setup.downloadFile(file, true)
                    }, [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          createVNode(_component_Download)
                        ]),
                        _: 1
                      })
                    ], 8, _hoisted_17)) : createCommentVNode("", true),
                    !_ctx.detail ? (openBlock(), createElementBlock("span", {
                      key: 2,
                      class: "el-upload-list__item-delete",
                      onClick: ($event) => $setup.handleRemove(file)
                    }, [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          createVNode(_component_Delete)
                        ]),
                        _: 1
                      })
                    ], 8, _hoisted_18)) : createCommentVNode("", true)
                  ])
                ])) : createCommentVNode("", true)
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["file-list", "class", "accept", "action", "disabled", "limit", "list-type", "before-upload", "on-success", "on-error", "on-exceed", "http-request"])
        ]),
        _: 1
      }, 8, ["class", "name", "label", "required", "rules", "right-icon", "onClickRightIcon"])
    ])) : withDirectives((openBlock(), createBlock(_component_widget_form_item, {
      key: 1,
      class: "ep-fileupload",
      designer: _ctx.designer,
      rules: _ctx.item.options.camera || _ctx.detail ? [] : _ctx.rules,
      prop: _ctx.item.options.name,
      label: _ctx.item.options.label,
      selected: _ctx.selected,
      index: _ctx.index,
      "card-index": _ctx.cardIndex
    }, {
      default: withCtx(() => [
        createVNode(_component_el_upload, {
          ref: "fieldRef",
          "file-list": $setup.fileList,
          "onUpdate:fileList": _cache[2] || (_cache[2] = ($event) => $setup.fileList = $event),
          style: { width: "100%" },
          class: normalizeClass([{ hiddenUploadBtn: $setup.hiddenUploadBtn }]),
          accept: $setup.accept,
          action: _ctx.item.options && _ctx.item.options.action,
          disabled: _ctx.item.options && _ctx.item.options.disabled || _ctx.item.options.camera,
          limit: _ctx.item.options && _ctx.item.options.limit,
          "list-type": _ctx.item.options && _ctx.item.options.listType,
          "before-upload": $setup.handleBeforeUpload,
          "on-success": $setup.handleOnSuccess,
          "on-error": $setup.handleOnError,
          "on-exceed": $setup.handleOnExceed,
          "http-request": $setup.handleHttpRequest
        }, createSlots({
          tip: withCtx(() => [
            _ctx.item.options.tip && !_ctx.detail ? (openBlock(), createElementBlock("div", _hoisted_38, toDisplayString(_ctx.item.options.tip), 1)) : createCommentVNode("", true)
          ]),
          default: withCtx(() => [
            _ctx.item.options.listType === "picture-card" && !_ctx.detail && !$setup.hiddenUploadBtn ? (openBlock(), createBlock(_component_el_icon, { key: 0 }, {
              default: withCtx(() => [
                createVNode(_component_Plus)
              ]),
              _: 1
            })) : createCommentVNode("", true),
            _ctx.item.options.listType !== "picture-card" && !_ctx.detail && !$setup.hiddenUploadBtn ? (openBlock(), createBlock(_component_el_button, {
              key: 1,
              type: "default"
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(_ctx.item.options.btn), 1)
              ]),
              _: 1
            })) : createCommentVNode("", true)
          ]),
          _: 2
        }, [
          _ctx.item.options.listType !== "text" ? {
            name: "file",
            fn: withCtx(({ file }) => [
              _ctx.item.options.listType === "picture" ? (openBlock(), createElementBlock("div", _hoisted_20, [
                $setup.getIconByFileType(file) ? (openBlock(), createBlock(_component_svg_icon, {
                  key: 0,
                  class: "el-upload-list__item-thumbnail",
                  name: $setup.getIconByFileType(file)
                }, null, 8, ["name"])) : (openBlock(), createElementBlock("img", {
                  key: 1,
                  class: "el-upload-list__item-thumbnail",
                  src: file.url,
                  alt: ""
                }, null, 8, _hoisted_21)),
                createElementVNode("div", _hoisted_22, [
                  createElementVNode("a", _hoisted_23, [
                    createElementVNode("span", _hoisted_24, toDisplayString(file.name), 1)
                  ]),
                  createElementVNode("a", _hoisted_25, [
                    createElementVNode("span", _hoisted_26, toDisplayString(Number(file.size / 1024 / 1024).toFixed(2) + " MB"), 1)
                  ]),
                  file.status === "uploading" ? (openBlock(), createBlock(_component_el_progress, {
                    key: 0,
                    type: "line",
                    "stroke-width": 2,
                    percentage: Number(file.percentage || 0),
                    style: { "margin-top": "0.5rem" }
                  }, null, 8, ["percentage"])) : createCommentVNode("", true)
                ]),
                !_ctx.detail ? (openBlock(), createElementBlock("label", _hoisted_27, [
                  createVNode(_component_el_icon, { class: "el-icon--upload-success el-icon--check" }, {
                    default: withCtx(() => [
                      createVNode(_component_Check)
                    ]),
                    _: 1
                  })
                ])) : createCommentVNode("", true),
                !_ctx.detail ? (openBlock(), createBlock(_component_el_icon, {
                  key: 3,
                  class: "el-icon--upload-success el-icon--close"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_Close, {
                      onClick: ($event) => $setup.handleRemove(file)
                    }, null, 8, ["onClick"])
                  ]),
                  _: 2
                }, 1024)) : createCommentVNode("", true),
                !_ctx.detail ? (openBlock(), createElementBlock("i", _hoisted_28, "按 delete 键可删除")) : createCommentVNode("", true)
              ])) : createCommentVNode("", true),
              _ctx.item.options.listType === "picture" ? (openBlock(), createElementBlock("div", _hoisted_29, [
                createElementVNode("span", {
                  class: "el-upload-list__item-preview",
                  onClick: ($event) => $setup.handlePictureCardPreview(file)
                }, [
                  withDirectives(createVNode(_component_el_icon, { class: "m-icon" }, {
                    default: withCtx(() => [
                      createVNode(_component_ZoomIn)
                    ]),
                    _: 2
                  }, 1536), [
                    [vShow, $setup.getFileType(file).includes("image/")]
                  ])
                ], 8, _hoisted_30),
                _ctx.detail ? (openBlock(), createElementBlock("span", _hoisted_31, [
                  createVNode(_component_el_icon, {
                    class: "action-icon",
                    onClick: ($event) => $setup.downloadFile(file)
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_Download)
                    ]),
                    _: 2
                  }, 1032, ["onClick"])
                ])) : createCommentVNode("", true)
              ])) : createCommentVNode("", true),
              _ctx.item.options.listType === "picture-card" ? (openBlock(), createElementBlock("div", _hoisted_32, [
                $setup.getIconByFileType(file) ? (openBlock(), createBlock(_component_svg_icon, {
                  key: 0,
                  class: "el-upload-list__item-thumbnail",
                  style: { "width": "50%", "height": "50%" },
                  name: $setup.getIconByFileType(file)
                }, null, 8, ["name"])) : (openBlock(), createElementBlock("img", {
                  key: 1,
                  class: "el-upload-list__item-thumbnail",
                  src: file.url,
                  alt: ""
                }, null, 8, _hoisted_33)),
                file.status === "uploading" ? (openBlock(), createBlock(_component_el_progress, {
                  key: 2,
                  type: "circle",
                  width: 90,
                  "stroke-width": 5,
                  percentage: Number(file.percentage || 0),
                  style: { "display": "flex", "justify-content": "center", "align-items": "center" }
                }, null, 8, ["percentage"])) : createCommentVNode("", true),
                createElementVNode("span", _hoisted_34, [
                  $setup.getFileType(file).includes("image/") ? (openBlock(), createElementBlock("span", {
                    key: 0,
                    class: "el-upload-list__item-preview",
                    onClick: ($event) => $setup.handlePictureCardPreview(file)
                  }, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(_component_ZoomIn)
                      ]),
                      _: 1
                    })
                  ], 8, _hoisted_35)) : createCommentVNode("", true),
                  _ctx.detail ? (openBlock(), createElementBlock("span", {
                    key: 1,
                    class: "el-upload-list__item-download",
                    onClick: ($event) => $setup.downloadFile(file)
                  }, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(_component_Download)
                      ]),
                      _: 1
                    })
                  ], 8, _hoisted_36)) : createCommentVNode("", true),
                  !_ctx.detail ? (openBlock(), createElementBlock("span", {
                    key: 2,
                    class: "el-upload-list__item-delete",
                    onClick: ($event) => $setup.handleRemove(file)
                  }, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(_component_Delete)
                      ]),
                      _: 1
                    })
                  ], 8, _hoisted_37)) : createCommentVNode("", true)
                ])
              ])) : createCommentVNode("", true)
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["file-list", "class", "accept", "action", "disabled", "limit", "list-type", "before-upload", "on-success", "on-error", "on-exceed", "http-request"])
      ]),
      _: 1
    }, 8, ["designer", "rules", "prop", "label", "selected", "index", "card-index"])), [
      [vShow, !_ctx.item.options.camera || _ctx.designer]
    ]),
    $setup.preview ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [
      $setup.showViewer ? (openBlock(), createBlock(_component_image_viewer, {
        key: 0,
        teleported: true,
        "initial-index": $setup.imageIndex,
        "url-list": $setup.previewSrcList,
        onClose: $setup.closeViewer
      }, null, 8, ["initial-index", "url-list", "onClose"])) : createCommentVNode("", true)
    ], 64)) : createCommentVNode("", true)
  ], 64);
}
const MFileupload = /* @__PURE__ */ _export_sfc(_sfc_main$e, [["render", _sfc_render$d], ["__scopeId", "data-v-607ef605"]]);
const _sfc_main$d = {
  name: "MInput",
  props,
  emits: ["update:modelValue"],
  setup(props2, { emit }) {
    const fieldRef = ref(null);
    const append = computed(() => {
      if (props2.item.options.append) {
        return props2.item.options.append;
      }
      return "";
    });
    const limitInput = (val) => {
      if (props2.item.options.type === "number") {
        const limitMin = props2.item.options.min || 0;
        const limitMax = props2.item.options.max || 9;
        if (val > limitMax) {
          emit("update:modelValue", String(limitMax));
          return false;
        }
        if (val < limitMin) {
          emit("update:modelValue", String(limitMin));
          return false;
        }
      }
      return true;
    };
    return {
      fieldRef,
      append,
      limitInput,
      ...init(props2, emit)
    };
  }
};
function _sfc_render$c(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_van_field = resolveComponent("van-field");
  const _component_el_input = resolveComponent("el-input");
  const _component_widget_form_item = resolveComponent("widget-form-item");
  return _ctx.h5 ? withDirectives((openBlock(), createBlock(_component_van_field, {
    key: 0,
    ref: "fieldRef",
    modelValue: _ctx.fieldModel,
    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => _ctx.fieldModel = $event),
    type: _ctx.item.options && _ctx.item.options.type,
    name: _ctx.item.options && _ctx.item.options.name,
    label: _ctx.item.options && _ctx.item.options.label,
    disabled: _ctx.item.options && _ctx.item.options.disabled,
    readonly: _ctx.designer || _ctx.item.options && _ctx.item.options.readonly,
    placeholder: _ctx.item.options && _ctx.item.options.placeholder,
    clearable: _ctx.item.options && _ctx.item.options.clearable,
    maxlength: _ctx.item.options && _ctx.item.options.maxlength || null,
    required: _ctx.item.options && _ctx.item.options.required,
    rules: _ctx.rules,
    autocomplete: "off",
    onFocus: _ctx.handleFocusEvent,
    onBlur: _cache[1] || (_cache[1] = ($event) => $setup.limitInput(_ctx.fieldModel) && _ctx.handleBlurEvent)
  }, createSlots({ _: 2 }, [
    $setup.append ? {
      name: "button",
      fn: withCtx(() => [
        createTextVNode(toDisplayString($setup.append), 1)
      ]),
      key: "0"
    } : void 0
  ]), 1032, ["modelValue", "type", "name", "label", "disabled", "readonly", "placeholder", "clearable", "maxlength", "required", "rules", "onFocus"])), [
    [vShow, _ctx.designer || _ctx.item.options && !_ctx.item.options.hidden]
  ]) : withDirectives((openBlock(), createBlock(_component_widget_form_item, {
    key: 1,
    designer: _ctx.designer,
    rules: _ctx.rules,
    prop: _ctx.item.options.name,
    label: _ctx.item.options.label,
    selected: _ctx.selected,
    index: _ctx.index,
    "card-index": _ctx.cardIndex
  }, {
    default: withCtx(() => [
      (openBlock(), createBlock(_component_el_input, {
        ref: "fieldRef",
        key: _ctx.item.options.type,
        modelValue: _ctx.fieldModel,
        "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => _ctx.fieldModel = $event),
        type: _ctx.item.options && _ctx.item.options.type,
        disabled: _ctx.item.options && _ctx.item.options.disabled,
        readonly: _ctx.designer || _ctx.item.options && _ctx.item.options.readonly,
        placeholder: _ctx.item.options && _ctx.item.options.placeholder,
        clearable: _ctx.item.options && _ctx.item.options.clearable,
        maxlength: _ctx.item.options && _ctx.item.options.maxlength,
        min: _ctx.item.options && _ctx.item.options.min,
        max: _ctx.item.options && _ctx.item.options.max,
        onFocus: _ctx.handleFocusEvent,
        onBlur: _cache[3] || (_cache[3] = ($event) => $setup.limitInput(_ctx.fieldModel) && _ctx.handleBlurEvent)
      }, createSlots({ _: 2 }, [
        $setup.append ? {
          name: "append",
          fn: withCtx(() => [
            createTextVNode(toDisplayString($setup.append), 1)
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["modelValue", "type", "disabled", "readonly", "placeholder", "clearable", "maxlength", "min", "max", "onFocus"]))
    ]),
    _: 1
  }, 8, ["designer", "rules", "prop", "label", "selected", "index", "card-index"])), [
    [vShow, _ctx.designer || _ctx.item.options && !_ctx.item.options.hidden]
  ]);
}
const MInput = /* @__PURE__ */ _export_sfc(_sfc_main$d, [["render", _sfc_render$c]]);
const _sfc_main$c = {
  name: "MNumber",
  props,
  emits: ["update:modelValue"],
  setup(props2, { emit }) {
    const fieldRef = ref(null);
    return {
      fieldRef,
      ...init(props2, emit)
    };
  }
};
function _sfc_render$b(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_van_stepper = resolveComponent("van-stepper");
  const _component_van_field = resolveComponent("van-field");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_widget_form_item = resolveComponent("widget-form-item");
  return _ctx.h5 ? (openBlock(), createBlock(_component_van_field, {
    key: 0,
    name: _ctx.item.options && _ctx.item.options.name,
    label: _ctx.item.options && _ctx.item.options.label,
    required: _ctx.item.options && _ctx.item.options.required,
    rules: _ctx.rules,
    autocomplete: "off"
  }, {
    input: withCtx(() => [
      createVNode(_component_van_stepper, {
        ref: "fieldRef",
        modelValue: _ctx.fieldModel,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => _ctx.fieldModel = $event),
        disabled: _ctx.item.options && _ctx.item.options.disabled,
        "disable-plus": _ctx.designer || _ctx.item.options && _ctx.item.options.readonly,
        "disable-minus": _ctx.designer || _ctx.item.options && _ctx.item.options.readonly,
        "disable-input": _ctx.designer || _ctx.item.options && _ctx.item.options.readonly || _ctx.item.options.themeRound,
        placeholder: _ctx.item.options && _ctx.item.options.placeholder,
        min: _ctx.item.options && _ctx.item.options.min,
        max: _ctx.item.options && _ctx.item.options.max,
        step: _ctx.item.options && _ctx.item.options.step,
        "decimal-length": _ctx.item.options && _ctx.item.options.precision,
        integer: _ctx.item.options && _ctx.item.options.precision === 0,
        theme: _ctx.item.options && _ctx.item.options.themeRound ? "round" : ""
      }, null, 8, ["modelValue", "disabled", "disable-plus", "disable-minus", "disable-input", "placeholder", "min", "max", "step", "decimal-length", "integer", "theme"])
    ]),
    _: 1
  }, 8, ["name", "label", "required", "rules"])) : (openBlock(), createBlock(_component_widget_form_item, {
    key: 1,
    designer: _ctx.designer,
    rules: _ctx.rules,
    prop: _ctx.item.options.name,
    label: _ctx.item.options.label,
    selected: _ctx.selected,
    index: _ctx.index,
    "card-index": _ctx.cardIndex
  }, {
    default: withCtx(() => [
      createVNode(_component_el_input_number, {
        ref: "fieldRef",
        modelValue: _ctx.fieldModel,
        "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => _ctx.fieldModel = $event),
        disabled: _ctx.item.options && _ctx.item.options.disabled,
        readonly: _ctx.designer || _ctx.item.options && _ctx.item.options.readonly,
        placeholder: _ctx.item.options && _ctx.item.options.placeholder,
        min: _ctx.item.options && _ctx.item.options.min,
        max: _ctx.item.options && _ctx.item.options.max,
        step: _ctx.item.options && _ctx.item.options.step,
        precision: _ctx.item.options && _ctx.item.options.precision,
        "controls-position": _ctx.item.options && _ctx.item.options.controlsPosition,
        onFocus: _ctx.handleFocusEvent,
        onBlur: _ctx.handleBlurEvent
      }, null, 8, ["modelValue", "disabled", "readonly", "placeholder", "min", "max", "step", "precision", "controls-position", "onFocus", "onBlur"])
    ]),
    _: 1
  }, 8, ["designer", "rules", "prop", "label", "selected", "index", "card-index"]));
}
const MNumber = /* @__PURE__ */ _export_sfc(_sfc_main$c, [["render", _sfc_render$b]]);
const _sfc_main$b = {
  name: "MRadio",
  props,
  emits: ["update:modelValue"],
  setup(props2, { emit }) {
    const fieldRef = ref(null);
    return {
      fieldRef,
      ...init(props2, emit)
    };
  }
};
function _sfc_render$a(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_van_radio = resolveComponent("van-radio");
  const _component_van_radio_group = resolveComponent("van-radio-group");
  const _component_van_field = resolveComponent("van-field");
  const _component_el_radio_button = resolveComponent("el-radio-button");
  const _component_el_radio = resolveComponent("el-radio");
  const _component_el_radio_group = resolveComponent("el-radio-group");
  const _component_widget_form_item = resolveComponent("widget-form-item");
  return _ctx.h5 ? (openBlock(), createBlock(_component_van_field, {
    key: 0,
    name: _ctx.item.options && _ctx.item.options.name,
    label: _ctx.item.options && _ctx.item.options.label,
    required: _ctx.item.options && _ctx.item.options.required,
    rules: _ctx.rules,
    autocomplete: "off"
  }, {
    input: withCtx(() => [
      createVNode(_component_van_radio_group, {
        ref: "fieldRef",
        modelValue: _ctx.fieldModel,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => _ctx.fieldModel = $event),
        disabled: _ctx.item.options && _ctx.item.options.disabled,
        direction: _ctx.item.options && _ctx.item.options.horizontal ? "horizontal" : "vertical"
      }, {
        default: withCtx(() => [
          (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.item.options.optionItems, (r, i) => {
            return openBlock(), createBlock(_component_van_radio, {
              key: i,
              name: r.value,
              disabled: r.disabled,
              style: normalizeStyle({ marginBottom: _ctx.item.options && _ctx.item.options.horizontal ? "0" : "8px" })
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(r.label), 1)
              ]),
              _: 2
            }, 1032, ["name", "disabled", "style"]);
          }), 128))
        ]),
        _: 1
      }, 8, ["modelValue", "disabled", "direction"])
    ]),
    _: 1
  }, 8, ["name", "label", "required", "rules"])) : (openBlock(), createBlock(_component_widget_form_item, {
    key: 1,
    designer: _ctx.designer,
    rules: _ctx.rules,
    prop: _ctx.item.options.name,
    label: _ctx.item.options.label,
    selected: _ctx.selected,
    index: _ctx.index,
    "card-index": _ctx.cardIndex
  }, {
    default: withCtx(() => [
      createVNode(_component_el_radio_group, {
        ref: "fieldRef",
        modelValue: _ctx.fieldModel,
        "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => _ctx.fieldModel = $event),
        disabled: _ctx.item.options && _ctx.item.options.disabled
      }, {
        default: withCtx(() => [
          _ctx.item.options.styleButton ? (openBlock(true), createElementBlock(Fragment, { key: 0 }, renderList(_ctx.item.options.optionItems, (r, i) => {
            return openBlock(), createBlock(_component_el_radio_button, {
              key: i,
              label: r.value,
              disabled: r.disabled,
              style: normalizeStyle({ width: _ctx.item.options.horizontal ? "auto" : "100%" })
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(r.label), 1)
              ]),
              _: 2
            }, 1032, ["label", "disabled", "style"]);
          }), 128)) : (openBlock(true), createElementBlock(Fragment, { key: 1 }, renderList(_ctx.item.options.optionItems, (r, i) => {
            return openBlock(), createBlock(_component_el_radio, {
              key: i,
              label: r.value,
              disabled: r.disabled,
              style: normalizeStyle({ width: _ctx.item.options.horizontal ? "auto" : "100%" })
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(r.label), 1)
              ]),
              _: 2
            }, 1032, ["label", "disabled", "style"]);
          }), 128))
        ]),
        _: 1
      }, 8, ["modelValue", "disabled"])
    ]),
    _: 1
  }, 8, ["designer", "rules", "prop", "label", "selected", "index", "card-index"]));
}
const MRadio = /* @__PURE__ */ _export_sfc(_sfc_main$b, [["render", _sfc_render$a]]);
const _sfc_main$a = {
  name: "MSelect",
  props,
  emits: ["update:modelValue"],
  setup(props2, { emit }) {
    const { proxy } = getCurrentInstance();
    const fieldRef = ref(null);
    const showPicker = ref(false);
    const valueTxt = ref("");
    const customFieldName = {
      text: "label",
      children: "children"
    };
    const options2 = computed(() => props2.item.options);
    watch(() => props2.modelValue, (val) => {
      if (val) {
        const item = options2.value.optionItems.find((p) => p.value === val);
        if (item) {
          valueTxt.value = item.label || "";
        }
      } else {
        valueTxt.value = "";
      }
    }, { immediate: true });
    watch(() => options2.value.source, (val) => {
      if (val === "dynamic") {
        emit("update:modelValue", null);
        options2.value.defaultValue = null;
      } else {
        options2.value.defaultValue = "1";
      }
    });
    const onConfirm = (currentValue) => {
      if (currentValue) {
        emit("update:modelValue", currentValue.value);
        valueTxt.value = currentValue.label;
      }
      showPicker.value = false;
    };
    const onShowPicker = () => {
      if (!options2.value.readonly && !options2.value.disabled) {
        showPicker.value = true;
      }
    };
    const items = ref([]);
    const optionItems = computed(() => {
      if (options2.value.source === "static") {
        return options2.value.optionItems;
      }
      return items.value;
    });
    if (options2.value.source === "dynamic") {
      if (options2.value.action) {
        proxy.$axios.get(options2.value.action).then(function(res) {
          console.log("res :>> ", res);
          items.value = res;
          const first = items.value[0] || { value: "" };
          emit("update:modelValue", first.value);
        }).catch(function(error) {
          items.value = [];
          emit("update:modelValue", null);
          console.log("error :>> ", error);
        });
      } else {
        emit("update:modelValue", null);
      }
    }
    return {
      fieldRef,
      showPicker,
      valueTxt,
      customFieldName,
      onConfirm,
      onShowPicker,
      optionItems,
      ...init(props2, emit)
    };
  }
};
function _sfc_render$9(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_van_field = resolveComponent("van-field");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_widget_form_item = resolveComponent("widget-form-item");
  const _component_van_picker = resolveComponent("van-picker");
  const _component_van_popup = resolveComponent("van-popup");
  return openBlock(), createElementBlock(Fragment, null, [
    _ctx.h5 ? (openBlock(), createBlock(_component_van_field, {
      key: 0,
      ref: "fieldRef",
      modelValue: $setup.valueTxt,
      "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.valueTxt = $event),
      "is-link": "",
      readonly: "",
      name: _ctx.item.options && _ctx.item.options.name,
      label: _ctx.item.options && _ctx.item.options.label,
      disabled: _ctx.item.options && _ctx.item.options.disabled,
      placeholder: _ctx.item.options && _ctx.item.options.placeholder,
      clearable: _ctx.item.options && _ctx.item.options.clearable,
      required: _ctx.item.options && _ctx.item.options.required,
      rules: _ctx.rules,
      onClick: $setup.onShowPicker,
      onFocus: _ctx.handleFocusEvent,
      onBlur: _ctx.handleBlurEvent
    }, null, 8, ["modelValue", "name", "label", "disabled", "placeholder", "clearable", "required", "rules", "onClick", "onFocus", "onBlur"])) : (openBlock(), createBlock(_component_widget_form_item, {
      key: 1,
      designer: _ctx.designer,
      rules: _ctx.rules,
      prop: _ctx.item.options.name,
      label: _ctx.item.options.label,
      selected: _ctx.selected,
      index: _ctx.index,
      "card-index": _ctx.cardIndex
    }, {
      default: withCtx(() => [
        createVNode(_component_el_select, {
          ref: "fieldRef",
          modelValue: _ctx.fieldModel,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => _ctx.fieldModel = $event),
          "value-key": "value",
          style: { "flex": "1" },
          disabled: _ctx.item.options && _ctx.item.options.disabled,
          placeholder: _ctx.item.options && _ctx.item.options.placeholder,
          clearable: _ctx.item.options && _ctx.item.options.clearable,
          onFocus: _ctx.handleFocusEvent,
          onBlur: _ctx.handleBlurEvent
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList($setup.optionItems, (r, i) => {
              return openBlock(), createBlock(_component_el_option, {
                key: i,
                label: r.label,
                value: r.value
              }, null, 8, ["label", "value"]);
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue", "disabled", "placeholder", "clearable", "onFocus", "onBlur"])
      ]),
      _: 1
    }, 8, ["designer", "rules", "prop", "label", "selected", "index", "card-index"])),
    createVNode(_component_van_popup, {
      show: $setup.showPicker,
      "onUpdate:show": _cache[3] || (_cache[3] = ($event) => $setup.showPicker = $event),
      round: "",
      position: "bottom"
    }, {
      default: withCtx(() => [
        createVNode(_component_van_picker, {
          columns: $setup.optionItems,
          "columns-field-names": $setup.customFieldName,
          title: _ctx.item.options.label,
          onConfirm: $setup.onConfirm,
          onCancel: _cache[2] || (_cache[2] = ($event) => $setup.showPicker = false)
        }, null, 8, ["columns", "columns-field-names", "title", "onConfirm"])
      ]),
      _: 1
    }, 8, ["show"])
  ], 64);
}
const MSelect = /* @__PURE__ */ _export_sfc(_sfc_main$a, [["render", _sfc_render$9]]);
const _sfc_main$9 = {
  name: "MText",
  props,
  emits: ["update:modelValue"],
  setup(props2, { emit }) {
    return init(props2, emit);
  }
};
function _sfc_render$8(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_widget_form_item = resolveComponent("widget-form-item");
  return openBlock(), createBlock(_component_widget_form_item, {
    designer: _ctx.designer,
    type: _ctx.item.type,
    selected: _ctx.selected,
    index: _ctx.index,
    "card-index": _ctx.cardIndex
  }, {
    default: withCtx(() => [
      createElementVNode("div", {
        style: normalizeStyle({
          size: _ctx.item.options.size,
          color: _ctx.item.options.color,
          marginLeft: _ctx.item.options.left,
          marginRight: _ctx.item.options.right,
          marginTop: _ctx.item.options.top,
          marginBottom: _ctx.item.options.bottom
        })
      }, toDisplayString(_ctx.item.options.defaultValue), 5)
    ]),
    _: 1
  }, 8, ["designer", "type", "selected", "index", "card-index"]);
}
const MText = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["render", _sfc_render$8]]);
const _sfc_main$8 = {
  name: "MTextarea",
  props,
  emits: ["update:modelValue"],
  setup(props2, { emit }) {
    const fieldRef = ref(null);
    return {
      fieldRef,
      ...init(props2, emit)
    };
  }
};
function _sfc_render$7(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_van_field = resolveComponent("van-field");
  const _component_el_input = resolveComponent("el-input");
  const _component_widget_form_item = resolveComponent("widget-form-item");
  return _ctx.h5 ? (openBlock(), createBlock(_component_van_field, {
    key: 0,
    ref: "fieldRef",
    modelValue: _ctx.fieldModel,
    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => _ctx.fieldModel = $event),
    type: "textarea",
    name: _ctx.item.options && _ctx.item.options.name,
    label: _ctx.item.options && _ctx.item.options.label,
    disabled: _ctx.item.options && _ctx.item.options.disabled,
    readonly: _ctx.designer || _ctx.item.options && _ctx.item.options.readonly,
    placeholder: _ctx.item.options && _ctx.item.options.placeholder,
    maxlength: _ctx.item.options && _ctx.item.options.maxlength || null,
    rows: _ctx.item.options && _ctx.item.options.rows,
    "show-word-limit": _ctx.item.options && _ctx.item.options.showWordLimit || true,
    autosize: true,
    required: _ctx.item.options && _ctx.item.options.required,
    rules: _ctx.rules,
    autocomplete: "off",
    onFocus: _ctx.handleFocusEvent,
    onBlur: _ctx.handleBlurEvent
  }, null, 8, ["modelValue", "name", "label", "disabled", "readonly", "placeholder", "maxlength", "rows", "show-word-limit", "required", "rules", "onFocus", "onBlur"])) : (openBlock(), createBlock(_component_widget_form_item, {
    key: 1,
    designer: _ctx.designer,
    rules: _ctx.rules,
    prop: _ctx.item.options.name,
    label: _ctx.item.options.label,
    selected: _ctx.selected,
    index: _ctx.index,
    "card-index": _ctx.cardIndex
  }, {
    default: withCtx(() => [
      createVNode(_component_el_input, {
        ref: "fieldRef",
        modelValue: _ctx.fieldModel,
        "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => _ctx.fieldModel = $event),
        type: "textarea",
        disabled: _ctx.item.options && _ctx.item.options.disabled,
        readonly: _ctx.designer || _ctx.item.options && _ctx.item.options.readonly,
        placeholder: _ctx.item.options && _ctx.item.options.placeholder,
        maxlength: _ctx.item.options && _ctx.item.options.maxlength,
        rows: _ctx.item.options && _ctx.item.options.rows,
        "show-word-limit": _ctx.item.options && _ctx.item.options.showWordLimit || true,
        autosize: _ctx.item.options && _ctx.item.options.autosize,
        onFocus: _ctx.handleFocusEvent,
        onBlur: _ctx.handleBlurEvent
      }, null, 8, ["modelValue", "disabled", "readonly", "placeholder", "maxlength", "rows", "show-word-limit", "autosize", "onFocus", "onBlur"])
    ]),
    _: 1
  }, 8, ["designer", "rules", "prop", "label", "selected", "index", "card-index"]));
}
const MTextarea = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["render", _sfc_render$7]]);
const _sfc_main$7 = {
  name: "MTime",
  props,
  emits: ["update:modelValue"],
  setup(props2, { emit }) {
    const fieldRef = ref(null);
    const showPicker = ref(false);
    const autowidth = computed(() => {
      if (props2.item.options.autowidth === void 0) {
        return true;
      }
      return props2.item.options.autowidth;
    });
    const format = computed(() => {
      if (props2.item.options.format) {
        return props2.item.options.format;
      }
      return "HH:mm:ss";
    });
    const onShowPicker = () => {
      if (!props2.item.options.readonly && !props2.item.options.disabled) {
        showPicker.value = true;
      }
    };
    return {
      fieldRef,
      showPicker,
      autowidth,
      format,
      onShowPicker,
      ...init(props2, emit)
    };
  }
};
function _sfc_render$6(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_van_field = resolveComponent("van-field");
  const _component_el_time_picker = resolveComponent("el-time-picker");
  const _component_widget_form_item = resolveComponent("widget-form-item");
  const _component_van_datetime_picker = resolveComponent("van-datetime-picker");
  const _component_van_popup = resolveComponent("van-popup");
  return openBlock(), createElementBlock(Fragment, null, [
    _ctx.h5 ? (openBlock(), createBlock(_component_van_field, {
      key: 0,
      modelValue: _ctx.fieldModel,
      "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => _ctx.fieldModel = $event),
      "is-link": "",
      readonly: "",
      name: _ctx.item.options && _ctx.item.options.name,
      label: _ctx.item.options && _ctx.item.options.label,
      disabled: _ctx.item.options && _ctx.item.options.disabled,
      placeholder: _ctx.item.options && _ctx.item.options.placeholder,
      clearable: _ctx.item.options && _ctx.item.options.clearable,
      required: _ctx.item.options && _ctx.item.options.required,
      rules: _ctx.rules,
      onClick: $setup.onShowPicker
    }, null, 8, ["modelValue", "name", "label", "disabled", "placeholder", "clearable", "required", "rules", "onClick"])) : (openBlock(), createBlock(_component_widget_form_item, {
      key: 1,
      designer: _ctx.designer,
      rules: _ctx.rules,
      prop: _ctx.item.options.name,
      label: _ctx.item.options.label,
      selected: _ctx.selected,
      index: _ctx.index,
      "card-index": _ctx.cardIndex
    }, {
      default: withCtx(() => [
        createVNode(_component_el_time_picker, {
          ref: "fieldRef",
          modelValue: _ctx.fieldModel,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => _ctx.fieldModel = $event),
          style: normalizeStyle([{ "display": "inline-flex" }, { width: $setup.autowidth ? "100%" : "220px" }]),
          disabled: _ctx.item.options && _ctx.item.options.disabled,
          readonly: _ctx.item.options && _ctx.item.options.readonly,
          placeholder: _ctx.item.options && _ctx.item.options.placeholder,
          clearable: _ctx.item.options && _ctx.item.options.clearable,
          format: $setup.format,
          "value-format": $setup.format,
          editable: _ctx.item.options && _ctx.item.options.editable,
          onFocus: _ctx.handleFocusEvent,
          onBlur: _ctx.handleBlurEvent
        }, null, 8, ["modelValue", "style", "disabled", "readonly", "placeholder", "clearable", "format", "value-format", "editable", "onFocus", "onBlur"])
      ]),
      _: 1
    }, 8, ["designer", "rules", "prop", "label", "selected", "index", "card-index"])),
    createVNode(_component_van_popup, {
      show: $setup.showPicker,
      "onUpdate:show": _cache[5] || (_cache[5] = ($event) => $setup.showPicker = $event),
      round: "",
      position: "bottom"
    }, {
      default: withCtx(() => [
        createVNode(_component_van_datetime_picker, {
          ref: "fieldRef",
          modelValue: _ctx.fieldModel,
          "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => _ctx.fieldModel = $event),
          type: "time",
          title: _ctx.item.options.label,
          onConfirm: _cache[3] || (_cache[3] = ($event) => $setup.showPicker = false),
          onCancel: _cache[4] || (_cache[4] = ($event) => $setup.showPicker = false),
          onFocus: _ctx.handleFocusEvent,
          onBlur: _ctx.handleBlurEvent
        }, null, 8, ["modelValue", "title", "onFocus", "onBlur"])
      ]),
      _: 1
    }, 8, ["show"])
  ], 64);
}
const MTime = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["render", _sfc_render$6]]);
const fields = {
  MCard,
  MCascader,
  MCheckbox,
  MCorrelation,
  MDate,
  MFileupload,
  MInput,
  MNumber,
  MRadio,
  MSelect,
  MText,
  MTextarea,
  MTime
};
const index_vue_vue_type_style_index_0_lang$4 = "";
const _sfc_main$6 = {
  components: { draggable, ...fields },
  props: {
    /** 平台类型 PC/Pad/H5 */
    layoutType: {
      type: String,
      required: true
    },
    /** 容器滚动条高度 */
    height: {
      type: Number,
      default: 0
    },
    /** Json表单 */
    list: {
      type: Array,
      default: null
    },
    /** 表单配置 */
    formConfig: {
      type: Object,
      default: null
    },
    /** 设计表单变更时触发钩子 */
    changeFunc: {
      type: Function,
      default: null
    },
    /** 设计表单当前选中项 */
    selected: {
      type: Object,
      default: null
    }
  },
  setup(props2) {
    const panelHeight = computed(() => {
      return props2.height + "px";
    });
    const cardStyle = computed(() => {
      if (props2.layoutType === "Pad") {
        return { maxWidth: "820px", borderRadius: "20px" };
      }
      if (props2.layoutType === "H5") {
        return { maxWidth: "390px", borderRadius: "20px" };
      }
      return {};
    });
    const itemStype = (width) => {
      if (props2.layoutType === "H5" || !props2.formConfig.flex) {
        return { width: "100%" };
      }
      return {
        width: width + "%",
        paddingLeft: props2.formConfig.paddingLeft + "px",
        paddingRight: props2.formConfig.paddingRight + "px"
      };
    };
    const labelPosition = computed(() => {
      const positon = props2.formConfig && props2.formConfig.labelPosition || "left";
      if (props2.layoutType === "H5" && positon === "top") {
        return "left";
      }
      return positon;
    });
    const labelWidth = computed(() => props2.formConfig && props2.formConfig.labelWidth || "100px");
    const size = computed(() => props2.formConfig && props2.formConfig.size || "default");
    const flex = computed(() => props2.formConfig && props2.formConfig.flex || false);
    const useTemplate = computed(() => props2.formConfig && props2.formConfig.useTemplate || 0);
    const drag = reactive({
      dragging: false,
      componentData: {
        tag: "div",
        type: "transition-group"
      },
      dragOptions: {
        animation: 300,
        group: "people",
        ghostClass: "ghost",
        disabled: false,
        handle: ".drag-handler"
      }
    });
    const formModel = ref({});
    const onDragAdd = (evt) => {
      props2.changeFunc && props2.changeFunc("push", evt.newIndex);
    };
    const checkMove = () => {
      return true;
    };
    const onDragUpdate = () => {
      console.log("onDragUpdate");
    };
    const setSelected = (n, cardIndex) => {
      if (cardIndex > -1) {
        const obj = props2.list[cardIndex];
        if (obj.components) {
          if (obj.components[n] !== props2.selected) {
            props2.changeFunc && props2.changeFunc("selected", n, cardIndex);
          }
        }
      } else {
        if (props2.list[n] !== props2.selected) {
          props2.changeFunc && props2.changeFunc("selected", n, cardIndex);
        }
      }
    };
    const remove = (n) => {
      props2.changeFunc && props2.changeFunc("remove", n);
    };
    const moveup = (n) => {
      props2.changeFunc && props2.changeFunc("moveup", n);
    };
    const movedown = (n) => {
      props2.changeFunc && props2.changeFunc("movedown", n);
    };
    provide("setSelected", setSelected);
    provide("remove", remove);
    provide("moveup", moveup);
    provide("movedown", movedown);
    return {
      panelHeight,
      cardStyle,
      itemStype,
      labelPosition,
      labelWidth,
      size,
      flex,
      useTemplate,
      ...toRefs(drag),
      formModel,
      checkMove,
      onDragAdd,
      onDragUpdate
    };
  }
};
const _hoisted_1$6 = { class: "ep-widget-form-container" };
const _hoisted_2$6 = {
  key: 0,
  class: "form-empty"
};
function _sfc_render$5(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_draggable = resolveComponent("draggable");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_scrollbar = resolveComponent("el-scrollbar");
  const _component_el_card = resolveComponent("el-card");
  return openBlock(), createElementBlock("div", _hoisted_1$6, [
    createVNode(_component_el_card, {
      shadow: "never",
      style: normalizeStyle($setup.cardStyle)
    }, {
      default: withCtx(() => [
        createVNode(_component_el_scrollbar, {
          style: normalizeStyle({ height: $setup.panelHeight })
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form, {
              model: $setup.formModel,
              style: normalizeStyle({ height: $setup.panelHeight }),
              "validate-on-rule-change": false,
              "hide-required-asterisk": false,
              "label-position": $setup.labelPosition,
              "label-width": $setup.labelWidth,
              size: $setup.size
            }, {
              default: withCtx(() => [
                createVNode(_component_draggable, mergeProps({
                  class: ["form-widget-list", [{ flex: $setup.flex }]],
                  tag: "transition-group",
                  "item-key": "id"
                }, _ctx.dragOptions, {
                  "component-data": _ctx.componentData,
                  list: $props.list,
                  move: $setup.checkMove,
                  disabled: $setup.useTemplate,
                  onStart: _cache[0] || (_cache[0] = ($event) => _ctx.dragging = true),
                  onEnd: _cache[1] || (_cache[1] = ($event) => _ctx.dragging = false),
                  onAdd: $setup.onDragAdd,
                  onUpdate: $setup.onDragUpdate
                }), {
                  item: withCtx(({ element: widget, index: index2 }) => [
                    widget.type === "card" ? (openBlock(), createElementBlock("div", {
                      key: 0,
                      style: normalizeStyle($setup.itemStype(widget.options.width))
                    }, [
                      (openBlock(), createBlock(resolveDynamicComponent(`m-${widget.type}`), {
                        modelValue: $setup.formModel[widget.options.name],
                        "onUpdate:modelValue": ($event) => $setup.formModel[widget.options.name] = $event,
                        "form-data": $setup.formModel,
                        item: widget,
                        index: index2,
                        selected: $props.selected.id === widget.id,
                        designer: true
                      }, {
                        default: withCtx(({ components: components2 }) => [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(components2, (row, i) => {
                            return openBlock(), createElementBlock("div", {
                              key: i,
                              style: { "width": "100%" }
                            }, [
                              (openBlock(), createBlock(resolveDynamicComponent(`m-${row.type}`), {
                                modelValue: $setup.formModel[row.options.name],
                                "onUpdate:modelValue": ($event) => $setup.formModel[row.options.name] = $event,
                                "form-data": $setup.formModel,
                                item: row,
                                index: i,
                                "card-index": index2,
                                selected: $props.selected.id === row.id,
                                designer: true
                              }, null, 8, ["modelValue", "onUpdate:modelValue", "form-data", "item", "index", "card-index", "selected"]))
                            ]);
                          }), 128))
                        ]),
                        _: 2
                      }, 1032, ["modelValue", "onUpdate:modelValue", "form-data", "item", "index", "selected"]))
                    ], 4)) : (openBlock(), createElementBlock("div", {
                      key: 1,
                      style: normalizeStyle($setup.itemStype(widget.options.width))
                    }, [
                      (openBlock(), createBlock(resolveDynamicComponent(`m-${widget.type}`), {
                        modelValue: $setup.formModel[widget.options.name],
                        "onUpdate:modelValue": ($event) => $setup.formModel[widget.options.name] = $event,
                        "form-data": $setup.formModel,
                        item: widget,
                        index: index2,
                        selected: $props.selected.id === widget.id,
                        designer: true
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "form-data", "item", "index", "selected"]))
                    ], 4))
                  ]),
                  _: 1
                }, 16, ["class", "component-data", "list", "move", "disabled", "onAdd", "onUpdate"])
              ]),
              _: 1
            }, 8, ["model", "style", "label-position", "label-width", "size"]),
            $props.list.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_2$6, "从左侧拖拽或点击来添加字段")) : createCommentVNode("", true)
          ]),
          _: 1
        }, 8, ["style"])
      ]),
      _: 1
    }, 8, ["style"])
  ]);
}
const WidgetForm = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["render", _sfc_render$5]]);
const index_vue_vue_type_style_index_0_lang$3 = "";
const _sfc_main$5 = {
  props: {
    /** 组件类型 */
    type: {
      type: String,
      default: ""
    },
    /** 表单验证规则 */
    rules: {
      type: Array,
      default: null
    },
    /** 规则键名 */
    prop: {
      type: [String, Array],
      default: ""
    },
    /** 标签文本 */
    label: {
      type: String,
      default: ""
    },
    /** 选中组件，显示边框 */
    selected: {
      type: Boolean,
      default: false
    },
    /** 组件索引 */
    index: {
      type: Number,
      default: 0
    },
    /** card索引位置 */
    cardIndex: {
      type: Number,
      default: -1
    },
    /** 设计器中展示 */
    designer: {
      type: Boolean,
      default: false
    }
  },
  setup() {
    const setSelected = inject("setSelected", null);
    const remove = inject("remove", null);
    const moveup = inject("moveup", null);
    const movedown = inject("movedown", null);
    return {
      setSelected,
      remove,
      moveup,
      movedown
    };
  }
};
const _hoisted_1$5 = { class: "ep-widget-form-item-container" };
const _hoisted_2$5 = {
  key: 2,
  class: "drag-handler"
};
const _hoisted_3$5 = {
  key: 3,
  class: "drag-action"
};
function _sfc_render$4(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_Rank = resolveComponent("Rank");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_Top = resolveComponent("Top");
  const _component_Bottom = resolveComponent("Bottom");
  const _component_Delete = resolveComponent("Delete");
  return openBlock(), createElementBlock("div", _hoisted_1$5, [
    $props.type === "card" || $props.type === "text" ? (openBlock(), createElementBlock("div", {
      key: 0,
      class: normalizeClass([{ "selected": $props.designer && $props.selected, "card": $props.designer }, "form-item"]),
      onClick: _cache[0] || (_cache[0] = ($event) => $props.designer && $setup.setSelected && $setup.setSelected($props.index, $props.cardIndex))
    }, [
      renderSlot(_ctx.$slots, "default")
    ], 2)) : (openBlock(), createBlock(_component_el_form_item, {
      key: 1,
      label: $props.label,
      rules: $props.rules,
      prop: $props.prop,
      class: normalizeClass({ "selected": $props.designer && $props.selected }),
      onClick: _cache[1] || (_cache[1] = withModifiers(($event) => $props.designer && $setup.setSelected && $setup.setSelected($props.index, $props.cardIndex), ["stop"]))
    }, {
      default: withCtx(() => [
        renderSlot(_ctx.$slots, "default")
      ]),
      _: 3
    }, 8, ["label", "rules", "prop", "class"])),
    $props.designer && $props.selected && $props.cardIndex < 0 ? (openBlock(), createElementBlock("div", _hoisted_2$5, [
      createVNode(_component_el_icon, { class: "m-icon" }, {
        default: withCtx(() => [
          createVNode(_component_Rank)
        ]),
        _: 1
      })
    ])) : createCommentVNode("", true),
    $props.designer && $props.selected && $props.cardIndex < 0 ? (openBlock(), createElementBlock("div", _hoisted_3$5, [
      createVNode(_component_el_icon, { class: "m-icon" }, {
        default: withCtx(() => [
          createVNode(_component_Top, {
            onClick: _cache[2] || (_cache[2] = withModifiers(($event) => $setup.moveup && $setup.moveup($props.index), ["stop"]))
          })
        ]),
        _: 1
      }),
      createVNode(_component_el_icon, { class: "m-icon" }, {
        default: withCtx(() => [
          createVNode(_component_Bottom, {
            onClick: _cache[3] || (_cache[3] = withModifiers(($event) => $setup.movedown && $setup.movedown($props.index), ["stop"]))
          })
        ]),
        _: 1
      }),
      createVNode(_component_el_icon, { class: "m-icon" }, {
        default: withCtx(() => [
          createVNode(_component_Delete, {
            onClick: _cache[4] || (_cache[4] = withModifiers(($event) => $setup.remove && $setup.remove($props.index), ["stop"]))
          })
        ]),
        _: 1
      })
    ])) : createCommentVNode("", true)
  ]);
}
const WidgetFormItem = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["render", _sfc_render$4]]);
const basicFields = [
  {
    type: "input",
    name: "输入框",
    icon: "input-field",
    options: {
      name: "",
      label: "",
      width: 100,
      defaultValue: "",
      type: "text",
      // number 只允许输入数字
      min: 0,
      // number类型限制
      max: 9,
      maxlength: "",
      // 仅text类型时限制
      placeholder: "请输入内容",
      append: "",
      disabled: false,
      readonly: false,
      clearable: false,
      required: false,
      requiredMessage: "不能为空！"
    },
    events: {
      onChange: "",
      onFocus: "",
      onBlur: "",
      onValidate: ""
    }
  },
  {
    type: "textarea",
    name: "多行输入",
    icon: "textarea-field",
    options: {
      name: "",
      label: "",
      width: 100,
      defaultValue: "",
      maxlength: "100",
      rows: 2,
      autosize: false,
      showWordLimit: true,
      placeholder: "请输入多行内容",
      disabled: false,
      readonly: false,
      required: false,
      requiredMessage: "不能为空！"
    },
    events: {
      onChange: "",
      onFocus: "",
      onBlur: ""
    }
  },
  {
    type: "number",
    name: "步进器",
    icon: "number-field",
    options: {
      name: "",
      label: "",
      width: 100,
      defaultValue: 0,
      min: 0,
      max: 9,
      step: 1,
      precision: 0,
      // 精度
      controlsPosition: "",
      // pc按钮位置
      themeRound: false,
      // h5圆角风格
      disabled: false,
      readonly: false,
      // h5不支持，disable-plus、disable-minus、disable-input代替
      required: false,
      requiredMessage: "不能为空！"
    },
    events: {
      onChange: "",
      onFocus: "",
      onBlur: "",
      onValidate: ""
    }
  },
  {
    type: "radio",
    name: "单选框",
    icon: "radio-field",
    options: {
      name: "",
      label: "",
      width: 100,
      defaultValue: "1",
      optionItems: [
        { label: "radio 1", value: "1" },
        { label: "radio 2", value: "2" },
        { label: "radio 3", value: "3" }
      ],
      horizontal: false,
      // 水平排列
      styleButton: false,
      // pc按钮样式
      disabled: false,
      required: false,
      requiredMessage: "不能为空！"
    },
    events: {
      onChange: ""
    }
  },
  {
    type: "checkbox",
    name: "复选框",
    icon: "checkbox-field",
    options: {
      name: "",
      label: "",
      width: 100,
      defaultValue: [],
      optionItems: [
        { label: "checkbox 1", value: "1" },
        { label: "checkbox 2", value: "2" },
        { label: "checkbox 3", value: "3" }
      ],
      horizontal: false,
      // 水平排列
      styleButton: false,
      // pc按钮样式
      disabled: false,
      required: false,
      requiredMessage: "不能为空！"
    },
    events: {
      onChange: ""
    }
  },
  {
    type: "select",
    name: "选择器",
    icon: "select-field",
    options: {
      name: "",
      label: "",
      width: 100,
      defaultValue: "1",
      optionItems: [
        { label: "select 1", value: "1" },
        { label: "select 2", value: "2" },
        { label: "select 3", value: "3" }
      ],
      source: "static",
      // 数据来源：static静态数据 dynamic动态数据
      action: "",
      // 动态数据api接口地址
      placeholder: "",
      disabled: false,
      clearable: false,
      required: false,
      requiredMessage: "不能为空！"
    },
    events: {
      onChange: "",
      onFocus: "",
      onBlur: ""
    }
  },
  {
    type: "time",
    name: "时间选择",
    icon: "time-field",
    options: {
      name: "",
      label: "",
      width: 100,
      defaultValue: "",
      format: "",
      // 时间格式
      placeholder: "",
      autowidth: true,
      // 拉伸宽度
      disabled: false,
      readonly: false,
      clearable: false,
      editable: true,
      // 文本框可输入
      required: false,
      requiredMessage: "不能为空！"
    },
    events: {
      onChange: "",
      onFocus: "",
      onBlur: "",
      onValidate: ""
    }
  },
  {
    type: "date",
    name: "日期选择",
    icon: "date-field",
    options: {
      name: "",
      label: "",
      width: 100,
      defaultValue: "",
      type: "datetime",
      // 时间类型
      format: "",
      // 时间格式
      placeholder: "",
      autowidth: true,
      // 拉伸宽度
      disabled: false,
      readonly: false,
      clearable: false,
      editable: true,
      // 文本框可输入
      required: false,
      requiredMessage: "不能为空！"
    },
    events: {
      onChange: "",
      onFocus: "",
      onBlur: "",
      onValidate: ""
    }
  },
  {
    type: "cascader",
    name: "级联选择",
    icon: "cascader-field",
    options: {
      name: "",
      label: "",
      width: 100,
      // defaultValue: [],
      optionItems: [
        { label: "select 1", value: 1, children: [{ label: "child 1", value: 11 }] },
        { label: "select 2", value: 2 },
        { label: "select 3", value: 3 }
      ],
      expandTrigger: "hover",
      // 展开方式 click / hover
      placeholder: "",
      disabled: false,
      readonly: false,
      clearable: false,
      required: false,
      requiredMessage: "不能为空！"
    },
    events: {
      onChange: "",
      onFocus: "",
      onBlur: ""
    }
  },
  {
    type: "text",
    name: "描述文字",
    icon: "text-field",
    notFormItem: true,
    // 非表单项
    options: {
      width: 100,
      defaultValue: "This is a text",
      size: "",
      // 文字大小
      color: "",
      // 文字颜色
      left: "",
      // 左边距
      right: "",
      // 右边距
      top: "",
      // 上边距
      bottom: "18px"
      // 下边距
    }
  },
  {
    type: "fileupload",
    name: "附件",
    icon: "fileupload",
    options: {
      name: "",
      label: "",
      width: 100,
      defaultValue: [],
      btn: "添加",
      camera: false,
      // 手机端仅拍照上传
      action: "/api/basic/image-manage/upload",
      // 上传接口
      actionBlob: "/api/basic/image-manage",
      // 服务器地址
      reduce: true,
      // 使用压缩图片上传
      limit: 10,
      // 最大数量
      fileMaxSize: 10,
      // 文件大小MB
      listType: "picture",
      // 文件列表类型
      fileTypes: ["jpg", "jpeg", "png"],
      // ['doc', 'docx', 'xls', 'xlsx']
      tip: "最多上传10个附件",
      // 提示
      disabled: false,
      required: false,
      requiredMessage: "不能为空！"
    }
  },
  {
    type: "correlation",
    name: "关联审批",
    icon: "correlation",
    options: {
      name: "",
      label: "",
      width: 100,
      defaultValue: [],
      selectType: false,
      // 可选范围 默认全部
      selectRange: [],
      // 选择审批
      limit: 10,
      // 最大数量
      tip: "最多关联10个审批",
      // 提示
      required: false,
      requiredMessage: "不能为空！"
    }
  }
];
const complexFields = [
  {
    type: "card",
    name: "请假组件",
    icon: "leave",
    options: {
      name: "leave",
      width: 100,
      isReadonly: true
      // 自定义组件禁止修改
    },
    components: [
      {
        type: "select",
        name: "选择器",
        icon: "select-field",
        options: {
          name: "Type",
          label: "请假类型",
          width: 100,
          defaultValue: "",
          optionItems: [{ label: "年假", value: "1" }, { label: "事假", value: "2" }, { label: "病假", value: "3" }, { label: "调休假", value: "4" }, { label: "婚假", value: "5" }, { label: "丧假", value: "6" }, { label: "产假", value: "7" }, { label: "陪产假", value: "8" }, { label: "产检假", value: "9" }, { label: "哺乳假", value: "10" }, { label: "陪考假", value: "11" }, { label: "其他", value: "12" }],
          source: "static",
          action: "/api/basic/approval/leave-types",
          placeholder: "请选择",
          required: true,
          requiredMessage: "请选择请假类型"
        },
        events: {
          onChange: "",
          onFocus: "",
          onBlur: ""
        }
      },
      {
        type: "date",
        name: "日期选择",
        icon: "date-field",
        options: {
          name: "BTime",
          label: "开始时间",
          width: 100,
          defaultValue: "",
          type: "datetime",
          format: "",
          placeholder: "请选择",
          required: true,
          requiredMessage: "请选择开始时间"
        },
        events: {
          onChange: "",
          onFocus: "",
          onBlur: "",
          onValidate: "const { BTime, ETime } = formData;\r\nif(BTime && ETime) {\r\n  const startTime = new Date(BTime); // 开始时间\r\n  const endTime = new Date(ETime); // 结束时间\r\n  if(startTime >= endTime) {\r\n    callback('开始时间不能大于结束时间')\r\n  }\r\n}\r\ncallback()"
        }
      },
      {
        type: "date",
        name: "日期选择",
        icon: "date-field",
        options: {
          name: "ETime",
          label: "结束时间",
          width: 100,
          defaultValue: "",
          type: "datetime",
          format: "",
          placeholder: "请选择",
          required: true,
          requiredMessage: "请选择结束时间"
        },
        events: {
          onChange: "// 计算工作日天数，由百度AI自动生成\r\nfunction getWorkingDays(startDate, endDate) {\r\n  var workingDays = 0; // 初始化工作日为零\r\n\r\n  while (endDate >= startDate) {\r\n    if (!isWeekend(endDate)) { // 判断当前日期是否为周六或周日\r\n      workingDays++; // 如果不是周六或周日则加1\r\n    }\r\n\r\n    endDate.setDate(endDate.getDate() - 1); // 将结束日期向前移动一天\r\n  }\r\n\r\n  return workingDays;\r\n}\r\n// 定义 isWeekend 函数，判断传入的日期是否为周六或周日\r\nfunction isWeekend(date) {\r\n  var dayOfWeek = date.getDay(); // 获取星期几，其中 0 表示周日，6 表示周六\r\n  return dayOfWeek === 0 || dayOfWeek === 6;\r\n}\r\n// 自动计算请假时长\r\nconst { BTime, ETime, leaveDays } = formData;\r\nif (BTime && ETime) {\r\n  const startTime = new Date(BTime); // 开始时间\r\n  const endTime = new Date(ETime); // 结束时间\r\n  const diffDays = getWorkingDays(startTime, endTime);\r\n  formData['leaveDays'] = String(diffDays); // 这里给请假时长组件自动写入值\r\n}",
          onFocus: "",
          onBlur: "",
          onValidate: ""
        }
      },
      {
        type: "input",
        name: "输入框",
        icon: "input-field",
        options: {
          name: "leaveDays",
          label: "请假时长",
          width: 100,
          defaultValue: "0",
          type: "number",
          min: 0,
          max: 30,
          maxlength: "",
          placeholder: "",
          append: "天",
          hidden: false,
          readonly: true,
          required: true,
          requiredMessage: "请输入请假时长"
        },
        events: {
          onChange: "",
          onFocus: "",
          onBlur: "",
          onValidate: "// 计算工作日天数，由百度AI自动生成\r\nfunction getWorkingDays(startDate, endDate) {\r\n  var workingDays = 0; // 初始化工作日为零\r\n\r\n  while (endDate >= startDate) {\r\n    if (!isWeekend(endDate)) { // 判断当前日期是否为周六或周日\r\n      workingDays++; // 如果不是周六或周日则加1\r\n    }\r\n\r\n    endDate.setDate(endDate.getDate() - 1); // 将结束日期向前移动一天\r\n  }\r\n\r\n  return workingDays;\r\n}\r\n\r\n// 定义 isWeekend 函数，判断传入的日期是否为周六或周日\r\nfunction isWeekend(date) {\r\n  var dayOfWeek = date.getDay(); // 获取星期几，其中 0 表示周日，6 表示周六\r\n  return dayOfWeek === 0 || dayOfWeek === 6;\r\n}\r\n\r\n// 请假时长组件自定义校验，不需要验证可以删除以下代码\r\nif (value === '') {\r\n  callback(new Error('请输入请假时长'))\r\n} else {\r\n  const { BTime, ETime, leaveDays } = formData;\r\n  if (BTime && ETime) {\r\n    const startTime = new Date(BTime); // 开始时间\r\n    const endTime = new Date(ETime); // 结束时间\r\n    const diffDays = getWorkingDays(startTime, endTime)\r\n    if (leaveDays != diffDays) {\r\n      callback('请假时长不一致')\r\n    }\r\n  }\r\n  callback()\r\n}"
        }
      },
      {
        type: "textarea",
        name: "多行输入",
        icon: "textarea-field",
        options: {
          name: "remark",
          label: "请假事由",
          width: 100,
          defaultValue: "",
          maxlength: "100",
          rows: 3,
          autosize: false,
          placeholder: "请输入",
          required: false,
          requiredMessage: "不能为空！"
        },
        events: {
          onChange: "",
          onFocus: "",
          onBlur: ""
        }
      }
    ]
  }
];
const index_vue_vue_type_style_index_0_lang$2 = "";
const _sfc_main$4 = {
  components: {
    draggable
  },
  props: {
    height: {
      type: Number,
      default: 0
    },
    designer: {
      type: Object,
      default: null
    },
    /** 隐藏组件列表 */
    hideFields: {
      type: Array,
      default: null
    },
    /** 显示表单模板 */
    customShow: {
      type: Boolean,
      default: true
    },
    /** 表单配置 */
    formConfig: {
      type: Object,
      default: null
    },
    /** 表单组件列表 */
    widgetList: {
      type: Array,
      default: () => []
    },
    /** 当前选中组件 */
    selected: {
      type: Object,
      default: () => {
      }
    },
    /** 表单模板数据 */
    formTemplates: {
      type: Array,
      default: () => []
    },
    /** 载入表单模板后事件 */
    change: {
      type: Function,
      default: null
    }
  },
  emits: ["change", "update:widgetList", "update:selected"],
  setup(props2, { emit }) {
    const { proxy } = getCurrentInstance();
    const leftTabs = ref("basic");
    const activeNames = ref(["1", "2", "3"]);
    const panelHeight = computed(() => {
      return props2.height + "px";
    });
    const useTemplate = computed(() => props2.formConfig && props2.formConfig.useTemplate || 0);
    const onlyCardName = (name) => {
      return props2.widgetList.some((v) => v.type === "card" && v.options.name === name);
    };
    const basicFieldsFilter = computed(() => basicFields.filter((m) => {
      if (props2.hideFields) {
        return !props2.hideFields.includes(m.type);
      }
      return true;
    }));
    const complexFieldsFilter = computed(() => complexFields.filter((m) => {
      if (props2.hideFields) {
        if (m.type === "card") {
          return !props2.hideFields.includes(m.options.name);
        }
        return !props2.hideFields.includes(m.type);
      }
      return true;
    }));
    const generateId = () => {
      return Math.floor(Math.random() * 1e5 + Math.random() * 2e4 + Math.random() * 5e3);
    };
    const handleFieldWidgetClone = (origin) => {
      if (useTemplate.value) {
        proxy.$message.error("使用模板时无法添加组件.");
        return;
      }
      if (onlyCardName(origin.options.name)) {
        proxy.$message.error(`不能重复添加${origin.name}.`);
        return;
      }
      const newWidget = _.cloneDeep(origin);
      newWidget.id = newWidget.type.replace(/-/g, "") + generateId();
      if (newWidget.type === "card") {
        newWidget.components.forEach((item) => {
          item.id = item.type.replace(/-/g, "") + generateId();
          item.options.isReadonly = true;
          item.options.label = item.options.label || item.name || item.type.toLowerCase();
        });
      } else {
        if (origin.type === "grid") {
          console.log("grid :>> ");
        } else {
          if (!newWidget.options.name) {
            newWidget.options.name = newWidget.id;
          }
          newWidget.options.label = newWidget.options.label || newWidget.name || newWidget.type.toLowerCase();
        }
      }
      return newWidget;
    };
    const addContainer = (origin) => {
      const newWidget = handleFieldWidgetClone(origin);
      if (newWidget) {
        console.log("newWidget :>> ", newWidget);
        const list = props2.widgetList.filter((x) => x.id);
        list.push(newWidget);
        emit("update:widgetList", list);
        emit("update:selected", list[list.length - 1]);
      }
    };
    const loadFormTemplate = (json) => {
      console.log("json :>> ", json);
      proxy.$message.confirm(
        "是否载入当前模板？加载后会覆盖设计器中表单组件.",
        "提示",
        {
          confirmButtonText: "确认",
          cancelButtonText: "取消",
          type: "warning"
        }
      ).then(() => {
        if (typeof json === "string") {
          emit("change", JSON.parse(json));
        } else {
          emit("change", json);
        }
        proxy.$message.success("表单模板加载成功.");
      }).catch((error) => {
        if (error !== "cancel") {
          console.log("error :>> ", error);
          proxy.$message.error("表单模板加载失败.");
        }
      });
    };
    return {
      leftTabs,
      activeNames,
      panelHeight,
      basicFieldsFilter,
      complexFieldsFilter,
      handleFieldWidgetClone,
      addContainer,
      loadFormTemplate
    };
  }
};
const _hoisted_1$4 = { class: "ep-widget-panel-container" };
const _hoisted_2$4 = /* @__PURE__ */ createElementVNode("span", null, "组件库", -1);
const _hoisted_3$4 = ["title", "onDblclick"];
const _hoisted_4$3 = ["title", "onDblclick"];
const _hoisted_5$3 = /* @__PURE__ */ createElementVNode("span", null, "表单模板", -1);
const _hoisted_6$2 = ["src"];
const _hoisted_7$1 = ["src"];
const _hoisted_8$1 = { class: "bottom clear-fix" };
const _hoisted_9$1 = { class: "ft-title" };
function _sfc_render$3(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_SetUp = resolveComponent("SetUp");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_svg_icon = resolveComponent("svg-icon");
  const _component_draggable = resolveComponent("draggable");
  const _component_el_collapse_item = resolveComponent("el-collapse-item");
  const _component_el_collapse = resolveComponent("el-collapse");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_Guide = resolveComponent("Guide");
  const _component_el_popover = resolveComponent("el-popover");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_card = resolveComponent("el-card");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_scrollbar = resolveComponent("el-scrollbar");
  return openBlock(), createElementBlock("div", _hoisted_1$4, [
    createVNode(_component_el_card, { shadow: "never" }, {
      default: withCtx(() => [
        createVNode(_component_el_scrollbar, {
          style: normalizeStyle({ height: $setup.panelHeight })
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tabs, {
              modelValue: $setup.leftTabs,
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.leftTabs = $event),
              stretch: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_tab_pane, { name: "basic" }, {
                  label: withCtx(() => [
                    createVNode(_component_el_icon, { class: "m-icon" }, {
                      default: withCtx(() => [
                        createVNode(_component_SetUp)
                      ]),
                      _: 1
                    }),
                    _hoisted_2$4
                  ]),
                  default: withCtx(() => [
                    createVNode(_component_el_collapse, {
                      modelValue: $setup.activeNames,
                      "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.activeNames = $event)
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_collapse_item, {
                          name: "1",
                          title: "基础组件"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_draggable, {
                              tag: "ul",
                              list: $setup.basicFieldsFilter,
                              "item-key": "type",
                              group: { name: "people", pull: "clone", put: false },
                              clone: $setup.handleFieldWidgetClone,
                              sort: false
                            }, {
                              item: withCtx(({ element: el }) => [
                                createElementVNode("li", {
                                  class: "field-widget-item",
                                  title: el.name,
                                  onDblclick: ($event) => $setup.addContainer(el)
                                }, [
                                  createVNode(_component_svg_icon, {
                                    name: el.icon
                                  }, null, 8, ["name"]),
                                  createElementVNode("span", null, toDisplayString(el.name), 1)
                                ], 40, _hoisted_3$4)
                              ]),
                              _: 1
                            }, 8, ["list", "clone"])
                          ]),
                          _: 1
                        }),
                        $setup.complexFieldsFilter.length > 0 ? (openBlock(), createBlock(_component_el_collapse_item, {
                          key: 0,
                          name: "2",
                          title: "个性化组件"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_draggable, {
                              tag: "ul",
                              list: $setup.complexFieldsFilter,
                              "item-key": "type",
                              group: { name: "people", pull: "clone", put: false },
                              clone: $setup.handleFieldWidgetClone,
                              sort: false
                            }, {
                              item: withCtx(({ element: el }) => [
                                createElementVNode("li", {
                                  class: "field-widget-item",
                                  title: el.name,
                                  onDblclick: ($event) => $setup.addContainer(el)
                                }, [
                                  createVNode(_component_svg_icon, {
                                    name: el.icon
                                  }, null, 8, ["name"]),
                                  createElementVNode("span", null, toDisplayString(el.name), 1)
                                ], 40, _hoisted_4$3)
                              ]),
                              _: 1
                            }, 8, ["list", "clone"])
                          ]),
                          _: 1
                        })) : createCommentVNode("", true)
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                $props.customShow ? (openBlock(), createBlock(_component_el_tab_pane, {
                  key: 0,
                  name: "custom"
                }, {
                  label: withCtx(() => [
                    createVNode(_component_el_icon, { class: "m-icon" }, {
                      default: withCtx(() => [
                        createVNode(_component_Guide)
                      ]),
                      _: 1
                    }),
                    _hoisted_5$3
                  ]),
                  default: withCtx(() => [
                    (openBlock(true), createElementBlock(Fragment, null, renderList($props.formTemplates, (ft, idx) => {
                      return openBlock(), createBlock(_component_el_card, {
                        key: idx,
                        "bord-style": { padding: "0" },
                        shadow: "hover",
                        class: "ft-card"
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_popover, {
                            placement: "right",
                            trigger: "hover",
                            width: "600px"
                          }, {
                            reference: withCtx(() => [
                              createElementVNode("img", {
                                src: ft.img,
                                style: { "width": "200px" }
                              }, null, 8, _hoisted_6$2)
                            ]),
                            default: withCtx(() => [
                              createElementVNode("img", {
                                src: ft.img,
                                style: { "width": "570px" }
                              }, null, 8, _hoisted_7$1)
                            ]),
                            _: 2
                          }, 1024),
                          createElementVNode("div", _hoisted_8$1, [
                            createElementVNode("span", _hoisted_9$1, "#" + toDisplayString(idx + 1) + " " + toDisplayString(ft.title), 1),
                            createVNode(_component_el_button, {
                              type: "primary",
                              link: "",
                              class: "right-button",
                              onClick: ($event) => $setup.loadFormTemplate(ft.json)
                            }, {
                              default: withCtx(() => [
                                createTextVNode(" 点击使用模板 ")
                              ]),
                              _: 2
                            }, 1032, ["onClick"])
                          ])
                        ]),
                        _: 2
                      }, 1024);
                    }), 128))
                  ]),
                  _: 1
                })) : createCommentVNode("", true)
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          _: 1
        }, 8, ["style"])
      ]),
      _: 1
    })
  ]);
}
const WidgetPanel = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["render", _sfc_render$3]]);
const defaultFormConfig = {
  size: "default",
  // 组件大小
  labelWidth: 80,
  // 标签宽度
  labelPosition: "right",
  // 标签位置 left right top
  inputPosition: "right",
  // 移动端内容对齐 left center right
  flex: true,
  // flex布局
  paddingLeft: 8,
  // 左间距
  paddingRight: 8,
  // 又间距
  useTemplate: 0,
  // 1使用导入模板，不允许更改表单组件
  editable: 0
  // 1不允许编辑组件
};
/*! Element Plus v2.4.2 */
var zhCn = {
  name: "zh-cn",
  el: {
    colorpicker: {
      confirm: "确定",
      clear: "清空"
    },
    datepicker: {
      now: "此刻",
      today: "今天",
      cancel: "取消",
      clear: "清空",
      confirm: "确定",
      selectDate: "选择日期",
      selectTime: "选择时间",
      startDate: "开始日期",
      startTime: "开始时间",
      endDate: "结束日期",
      endTime: "结束时间",
      prevYear: "前一年",
      nextYear: "后一年",
      prevMonth: "上个月",
      nextMonth: "下个月",
      year: "年",
      month1: "1 月",
      month2: "2 月",
      month3: "3 月",
      month4: "4 月",
      month5: "5 月",
      month6: "6 月",
      month7: "7 月",
      month8: "8 月",
      month9: "9 月",
      month10: "10 月",
      month11: "11 月",
      month12: "12 月",
      weeks: {
        sun: "日",
        mon: "一",
        tue: "二",
        wed: "三",
        thu: "四",
        fri: "五",
        sat: "六"
      },
      months: {
        jan: "一月",
        feb: "二月",
        mar: "三月",
        apr: "四月",
        may: "五月",
        jun: "六月",
        jul: "七月",
        aug: "八月",
        sep: "九月",
        oct: "十月",
        nov: "十一月",
        dec: "十二月"
      }
    },
    select: {
      loading: "加载中",
      noMatch: "无匹配数据",
      noData: "无数据",
      placeholder: "请选择"
    },
    cascader: {
      noMatch: "无匹配数据",
      loading: "加载中",
      placeholder: "请选择",
      noData: "暂无数据"
    },
    pagination: {
      goto: "前往",
      pagesize: "条/页",
      total: "共 {total} 条",
      pageClassifier: "页",
      page: "页",
      prev: "上一页",
      next: "下一页",
      currentPage: "第 {pager} 页",
      prevPages: "向前 {pager} 页",
      nextPages: "向后 {pager} 页",
      deprecationWarning: "你使用了一些已被废弃的用法，请参考 el-pagination 的官方文档"
    },
    messagebox: {
      title: "提示",
      confirm: "确定",
      cancel: "取消",
      error: "输入的数据不合法!"
    },
    upload: {
      deleteTip: "按 delete 键可删除",
      delete: "删除",
      preview: "查看图片",
      continue: "继续上传"
    },
    table: {
      emptyText: "暂无数据",
      confirmFilter: "筛选",
      resetFilter: "重置",
      clearFilter: "全部",
      sumText: "合计"
    },
    tree: {
      emptyText: "暂无数据"
    },
    transfer: {
      noMatch: "无匹配数据",
      noData: "无数据",
      titles: ["列表 1", "列表 2"],
      filterPlaceholder: "请输入搜索内容",
      noCheckedFormat: "共 {total} 项",
      hasCheckedFormat: "已选 {checked}/{total} 项"
    },
    image: {
      error: "加载失败"
    },
    pageHeader: {
      title: "返回"
    },
    popconfirm: {
      confirmButtonText: "确定",
      cancelButtonText: "取消"
    }
  }
};
/*! Element Plus v2.4.2 */
var en = {
  name: "en",
  el: {
    colorpicker: {
      confirm: "OK",
      clear: "Clear",
      defaultLabel: "color picker",
      description: "current color is {color}. press enter to select a new color."
    },
    datepicker: {
      now: "Now",
      today: "Today",
      cancel: "Cancel",
      clear: "Clear",
      confirm: "OK",
      dateTablePrompt: "Use the arrow keys and enter to select the day of the month",
      monthTablePrompt: "Use the arrow keys and enter to select the month",
      yearTablePrompt: "Use the arrow keys and enter to select the year",
      selectedDate: "Selected date",
      selectDate: "Select date",
      selectTime: "Select time",
      startDate: "Start Date",
      startTime: "Start Time",
      endDate: "End Date",
      endTime: "End Time",
      prevYear: "Previous Year",
      nextYear: "Next Year",
      prevMonth: "Previous Month",
      nextMonth: "Next Month",
      year: "",
      month1: "January",
      month2: "February",
      month3: "March",
      month4: "April",
      month5: "May",
      month6: "June",
      month7: "July",
      month8: "August",
      month9: "September",
      month10: "October",
      month11: "November",
      month12: "December",
      week: "week",
      weeks: {
        sun: "Sun",
        mon: "Mon",
        tue: "Tue",
        wed: "Wed",
        thu: "Thu",
        fri: "Fri",
        sat: "Sat"
      },
      weeksFull: {
        sun: "Sunday",
        mon: "Monday",
        tue: "Tuesday",
        wed: "Wednesday",
        thu: "Thursday",
        fri: "Friday",
        sat: "Saturday"
      },
      months: {
        jan: "Jan",
        feb: "Feb",
        mar: "Mar",
        apr: "Apr",
        may: "May",
        jun: "Jun",
        jul: "Jul",
        aug: "Aug",
        sep: "Sep",
        oct: "Oct",
        nov: "Nov",
        dec: "Dec"
      }
    },
    inputNumber: {
      decrease: "decrease number",
      increase: "increase number"
    },
    select: {
      loading: "Loading",
      noMatch: "No matching data",
      noData: "No data",
      placeholder: "Select"
    },
    dropdown: {
      toggleDropdown: "Toggle Dropdown"
    },
    cascader: {
      noMatch: "No matching data",
      loading: "Loading",
      placeholder: "Select",
      noData: "No data"
    },
    pagination: {
      goto: "Go to",
      pagesize: "/page",
      total: "Total {total}",
      pageClassifier: "",
      page: "Page",
      prev: "Go to previous page",
      next: "Go to next page",
      currentPage: "page {pager}",
      prevPages: "Previous {pager} pages",
      nextPages: "Next {pager} pages",
      deprecationWarning: "Deprecated usages detected, please refer to the el-pagination documentation for more details"
    },
    dialog: {
      close: "Close this dialog"
    },
    drawer: {
      close: "Close this dialog"
    },
    messagebox: {
      title: "Message",
      confirm: "OK",
      cancel: "Cancel",
      error: "Illegal input",
      close: "Close this dialog"
    },
    upload: {
      deleteTip: "press delete to remove",
      delete: "Delete",
      preview: "Preview",
      continue: "Continue"
    },
    slider: {
      defaultLabel: "slider between {min} and {max}",
      defaultRangeStartLabel: "pick start value",
      defaultRangeEndLabel: "pick end value"
    },
    table: {
      emptyText: "No Data",
      confirmFilter: "Confirm",
      resetFilter: "Reset",
      clearFilter: "All",
      sumText: "Sum"
    },
    tree: {
      emptyText: "No Data"
    },
    transfer: {
      noMatch: "No matching data",
      noData: "No data",
      titles: ["List 1", "List 2"],
      filterPlaceholder: "Enter keyword",
      noCheckedFormat: "{total} items",
      hasCheckedFormat: "{checked}/{total} checked"
    },
    image: {
      error: "FAILED"
    },
    pageHeader: {
      title: "Back"
    },
    popconfirm: {
      confirmButtonText: "Yes",
      cancelButtonText: "No"
    }
  }
};
const index_vue_vue_type_style_index_0_lang$1 = "";
const _sfc_main$3 = {
  props: {
    /** 显示开关项 */
    options: {
      type: Object,
      default: null
    },
    /** 隐藏组件列表 */
    hideFields: {
      type: Array,
      default: () => []
    },
    /** 配置双向绑定 */
    modelValue: {
      type: Object,
      default: null
    },
    /** 容器高度，可由外部指定维护 */
    height: {
      type: Number,
      default: null
    },
    /** 是否显示容器 */
    show: {
      type: Boolean,
      default: true
    },
    /** 已使用流程条件项ids
     * 配合流程设计器使用，已作为流程判断条件不能删除 */
    usedConditionIds: {
      type: Array,
      default: null
    },
    /** 必选项字段
     * 可作为流程设计器条件使用
     */
    conditions: {
      type: Array,
      default: () => []
    },
    /** 多语言 */
    language: {
      type: String,
      default: "zh-cn"
    },
    /** 表单模板数据 */
    formTemplates: {
      type: Array,
      default: null
    },
    /** 关联审批应用列表 { label, options: [{label, value}]} */
    correlationOptions: {
      type: Array,
      default: null
    }
  },
  emits: ["update:modelValue", "update:conditions"],
  setup(props2, { emit }) {
    const { proxy } = getCurrentInstance();
    const globalConfig = {
      customShow: true,
      // 显示表单模板
      nameReadonly: false,
      // 禁止修改组件名称
      clearButtonShow: true,
      // 显示清空按钮
      previewButtonShow: true,
      // 显示预览按钮
      exportJsonButtonShow: true
      // 显示导出JSON按钮
    };
    _.merge(globalConfig, props2.options);
    console.log("globalConfig :>> ", globalConfig);
    const designerMain = ref(null);
    const designerHeight = ref(0);
    const state = reactive({
      widgetList: [],
      formConfig: { ...defaultFormConfig },
      selected: {}
    });
    const initFormData = ref({});
    const detailFormData = ref({});
    provide("nameReadonly", globalConfig.nameReadonly);
    provide("usedConditionIds", props2.usedConditionIds);
    provide("correlationOptions", props2.correlationOptions);
    const renderChange = (val) => {
      console.log("renderChange :>> ", val);
    };
    const locale = computed(() => props2.language === "zh-cn" ? zhCn : en);
    watch(() => props2.modelValue, (val) => {
      if (val) {
        _.assign(state, props2.modelValue);
      }
    }, { deep: true });
    watch(state, () => {
      const { widgetList, formConfig } = state;
      if (props2.modelValue) {
        console.log("1111 :>> ", state);
        if (JSON.stringify(props2.modelValue) !== JSON.stringify(state)) {
          emit("update:modelValue", { widgetList, formConfig });
        }
      }
      if (props2.conditions) {
        const widgetTypes = ["input", "textarea", "number", "radio", "checkbox", "select"];
        const conditions = widgetList.filter((m) => widgetTypes.includes(m.type) && m.options && m.options.required);
        const cards = widgetList.filter((m) => m.type === "card");
        cards.forEach((e) => {
          const items = e.components.filter((m) => widgetTypes.includes(m.type) && m.options && m.options.required);
          conditions.push(...items);
        });
        emit("update:conditions", conditions);
      }
    });
    const panelHeight = computed(() => designerHeight.value - 40);
    const formHeight = computed(() => designerHeight.value - 112);
    const setDesignerHeight = () => {
      if (designerMain.value && designerMain.value.$el) {
        designerHeight.value = designerMain.value.$el.offsetHeight;
      }
    };
    const isShow = computed(() => props2.show);
    watch(isShow, (val) => {
      if (val) {
        nextTick(() => {
          setDesignerHeight();
        });
      }
    });
    const isEmptyData = computed(() => state.widgetList.length === 0);
    const layoutType = ref("PC");
    const changeLayoutType = (newType) => {
      layoutType.value = newType;
    };
    const onChangeWidgetList = (type, index2, cardIndex) => {
      if (cardIndex > -1) {
        if (type === "selected") {
          const { components: components2 } = state.widgetList[cardIndex];
          if (components2) {
            state.selected = components2[index2];
          }
        }
      } else {
        if (type === "push" || type === "selected") {
          if (state.widgetList[index2]) {
            state.selected = state.widgetList[index2];
          }
        }
        if (type === "remove") {
          if (state.formConfig.useTemplate) {
            proxy.$message.error("使用模板时禁止修改表单组件.");
            return false;
          }
          const field = state.widgetList[index2];
          if (props2.usedConditionIds && props2.usedConditionIds.includes(field.id)) {
            proxy.$message.error("该组件已作为流程判断条件，无法删除.");
            return false;
          }
          if (props2.usedConditionIds && field.type === "card") {
            if (field.components.some((m) => props2.usedConditionIds.includes(m.id))) {
              proxy.$message.error("该组件已作为流程判断条件，无法删除.");
              return false;
            }
          }
          state.widgetList.splice(index2, 1);
          state.selected = state.widgetList[state.widgetList.length - 1] || {};
        }
        if (type === "moveup") {
          if (index2 === 0) {
            proxy.$message.warning("已经移动到最上面.");
            return false;
          }
          state.widgetList.splice(index2, 1, ...state.widgetList.splice(index2 - 1, 1, state.widgetList[index2]));
        }
        if (type === "movedown") {
          if (index2 === state.widgetList.length - 1) {
            proxy.$message.warning("已经移动到最下面.");
            return false;
          }
          state.widgetList.splice(index2, 1, ...state.widgetList.splice(index2 + 1, 1, state.widgetList[index2]));
        }
      }
      console.log("state :>> ", state);
    };
    const dialogJSON = ref(false);
    const jsonContent = ref("");
    const jsonRawContent = ref("");
    const exportJson = () => {
      const { widgetList, formConfig } = state;
      jsonContent.value = JSON.stringify({ widgetList, formConfig }, null, "  ");
      jsonRawContent.value = JSON.stringify({ widgetList, formConfig });
      dialogJSON.value = true;
    };
    const handleCopyJSON = () => {
      console.log(jsonRawContent.value);
    };
    const previewRef = ref(null);
    const dialogPreview = ref(false);
    const isH5 = ref(false);
    const dialogTitle = computed(() => isH5.value ? "预览 (H5 Vant3 UI组件)" : "预览 (PC Element Plus UI组件)");
    const submitPreview = () => {
      previewRef.value.getFormModel().then((formData) => {
        const formDataJson = JSON.stringify(formData, null, "  ");
        const formDataRawJson = JSON.stringify(formData);
        console.log("formDataJson :>> ", formDataJson);
        console.log("formDataRawJson :>> ", formDataRawJson);
        proxy.$message.success("请在控制台中查看提交数据.");
      }).catch((error) => {
        console.log("error :>> ", error);
      });
    };
    const resetPreview = () => {
      previewRef.value.clearFormModel();
    };
    const clear = () => {
      proxy.$message.confirm(
        "清空后无法恢复，是否清空当前表单？",
        "提示",
        {
          confirmButtonText: "确认",
          cancelButtonText: "取消",
          type: "warning"
        }
      ).then(() => {
        if (props2.usedConditionIds && state.widgetList.length > 0) {
          if (props2.usedConditionIds.some((id) => state.widgetList.find((m) => m.id === id))) {
            proxy.$message.error("尚有组件已作为流程判断条件，无法删除.");
            return false;
          }
          const cards = state.widgetList.filter((m) => m.type === "card");
          if (cards.length > 0 && cards.some((s) => s.components.some((m) => props2.usedConditionIds.includes(m.id)))) {
            proxy.$message.error("尚有组件已作为流程判断条件，无法删除.");
            return false;
          }
        }
        _.assign(state, {
          widgetList: [],
          formConfig: { ...defaultFormConfig },
          selected: {}
        });
        proxy.$message.success("已清空.");
      }).catch((error) => {
        if (error !== "cancel") {
          console.log("error :>> ", error);
        }
      });
    };
    const localFormTemplates = ref([]);
    const getFormTemplates = computed(() => {
      if (props2.formTemplates) {
        return props2.formTemplates;
      }
      return localFormTemplates.value;
    });
    const changeFormTemplates = (data) => {
      console.log("data :>> ", data);
      const { widgetList, formConfig } = data;
      _.merge(state, { widgetList, formConfig });
      state.selected = {};
    };
    onMounted(async () => {
      if (props2.height) {
        designerHeight.value = props2.height;
      } else {
        setDesignerHeight();
      }
      window.onresize = () => {
        setDesignerHeight();
      };
      const response = await fetch(new URL("data:application/json;base64,eyJ3aWRnZXRMaXN0IjpbeyJ0eXBlIjoic2VsZWN0IiwibmFtZSI6IumAieaLqeWZqCIsImljb24iOiJzZWxlY3QtZmllbGQiLCJvcHRpb25zIjp7Im5hbWUiOiJUeXBlIiwibGFiZWwiOiLor7flgYfnsbvlnosiLCJ3aWR0aCI6MTAwLCJkZWZhdWx0VmFsdWUiOiIiLCJvcHRpb25JdGVtcyI6W3sibGFiZWwiOiLlubTlgYciLCJ2YWx1ZSI6IjEifSx7ImxhYmVsIjoi5LqL5YGHIiwidmFsdWUiOiIyIn0seyJsYWJlbCI6IueXheWBhyIsInZhbHVlIjoiMyJ9LHsibGFiZWwiOiLosIPkvJHlgYciLCJ2YWx1ZSI6IjQifSx7ImxhYmVsIjoi5ama5YGHIiwidmFsdWUiOiI1In0seyJsYWJlbCI6IuS4p+WBhyIsInZhbHVlIjoiNiJ9LHsibGFiZWwiOiLkuqflgYciLCJ2YWx1ZSI6IjcifSx7ImxhYmVsIjoi6Zmq5Lqn5YGHIiwidmFsdWUiOiI4In0seyJsYWJlbCI6IuS6p+ajgOWBhyIsInZhbHVlIjoiOSJ9LHsibGFiZWwiOiLlk7rkubPlgYciLCJ2YWx1ZSI6IjEwIn0seyJsYWJlbCI6IumZquiAg+WBhyIsInZhbHVlIjoiMTEifSx7ImxhYmVsIjoi5YW25LuWIiwidmFsdWUiOiIxMiJ9XSwic291cmNlIjoic3RhdGljIiwiYWN0aW9uIjoiL2FwaS9iYXNpYy9hcHByb3ZhbC9sZWF2ZS10eXBlcyIsInBsYWNlaG9sZGVyIjoi6K+36YCJ5oupIiwicmVxdWlyZWQiOnRydWUsInJlcXVpcmVkTWVzc2FnZSI6Iuivt+mAieaLqeivt+WBh+exu+WeiyJ9LCJldmVudHMiOnsib25DaGFuZ2UiOiIiLCJvbkZvY3VzIjoiIiwib25CbHVyIjoiIn0sImlkIjoic2VsZWN0NzM2NjUifSx7InR5cGUiOiJkYXRlIiwibmFtZSI6IuaXpeacn+mAieaLqSIsImljb24iOiJkYXRlLWZpZWxkIiwib3B0aW9ucyI6eyJuYW1lIjoiQlRpbWUiLCJsYWJlbCI6IuW8gOWni+aXtumXtCIsIndpZHRoIjoxMDAsImRlZmF1bHRWYWx1ZSI6IiIsInR5cGUiOiJkYXRldGltZSIsImZvcm1hdCI6IiIsInBsYWNlaG9sZGVyIjoi6K+36YCJ5oupIiwicmVxdWlyZWQiOnRydWUsInJlcXVpcmVkTWVzc2FnZSI6Iuivt+mAieaLqeW8gOWni+aXtumXtCJ9LCJldmVudHMiOnsib25DaGFuZ2UiOiIiLCJvbkZvY3VzIjoiIiwib25CbHVyIjoiIiwib25WYWxpZGF0ZSI6ImNvbnN0IHsgQlRpbWUsIEVUaW1lIH0gPSBmb3JtRGF0YTtcclxuaWYoQlRpbWUgJiYgRVRpbWUpIHtcclxuICBjb25zdCBzdGFydFRpbWUgPSBuZXcgRGF0ZShCVGltZSk7IC8vIOW8gOWni+aXtumXtFxyXG4gIGNvbnN0IGVuZFRpbWUgPSBuZXcgRGF0ZShFVGltZSk7IC8vIOe7k+adn+aXtumXtFxyXG4gIGlmKHN0YXJ0VGltZSA+PSBlbmRUaW1lKSB7XHJcbiAgICBjYWxsYmFjaygn5byA5aeL5pe26Ze05LiN6IO95aSn5LqO57uT5p2f5pe26Ze0JylcclxuICB9XHJcbn1cclxuY2FsbGJhY2soKSJ9LCJpZCI6ImRhdGU3NTgyNyJ9LHsidHlwZSI6ImRhdGUiLCJuYW1lIjoi5pel5pyf6YCJ5oupIiwiaWNvbiI6ImRhdGUtZmllbGQiLCJvcHRpb25zIjp7Im5hbWUiOiJFVGltZSIsImxhYmVsIjoi57uT5p2f5pe26Ze0Iiwid2lkdGgiOjEwMCwiZGVmYXVsdFZhbHVlIjoiIiwidHlwZSI6ImRhdGV0aW1lIiwiZm9ybWF0IjoiIiwicGxhY2Vob2xkZXIiOiLor7fpgInmi6kiLCJyZXF1aXJlZCI6dHJ1ZSwicmVxdWlyZWRNZXNzYWdlIjoi6K+36YCJ5oup57uT5p2f5pe26Ze0In0sImV2ZW50cyI6eyJvbkNoYW5nZSI6Ii8vIOiHquWKqOiuoeeul+ivt+WBh+aXtumVv1xyXG5jb25zdCB7IEJUaW1lLCBFVGltZSwgbGVhdmVEYXlzIH0gPSBmb3JtRGF0YTtcclxuaWYoQlRpbWUgJiYgRVRpbWUpIHtcclxuICBjb25zdCBzdGFydFRpbWUgPSBuZXcgRGF0ZShCVGltZSk7IC8vIOW8gOWni+aXtumXtFxyXG4gIGNvbnN0IGVuZFRpbWUgPSBuZXcgRGF0ZShFVGltZSk7IC8vIOe7k+adn+aXtumXtFxyXG4gIGNvbnN0IGRpZmZUaW1lID0gKGVuZFRpbWUuZ2V0VGltZSgpIC0gc3RhcnRUaW1lLmdldFRpbWUoKSkgLyAxMDAwOyAgLy8g56eSXHJcbiAgY29uc3QgZGlmZkhvdXJzID0gcGFyc2VJbnQoZGlmZlRpbWUgLyAoNjAqNjApKSAvLyDorqHnrpfmlbTmlbDlsI/ml7ZcclxuICBjb25zdCBkaWZmRGF5cyA9IHBhcnNlSW50KGRpZmZUaW1lIC8gKDI0KjYwKjYwKSkgLy8g6K6h566X5pW05pWw5aSp5pWwXHJcbiAgZm9ybURhdGFbJ2xlYXZlRGF5cyddID0gU3RyaW5nKGRpZmZEYXlzKTtcclxufSIsIm9uRm9jdXMiOiIiLCJvbkJsdXIiOiIiLCJvblZhbGlkYXRlIjoiIn0sImlkIjoiZGF0ZTEwMjI1NyJ9LHsidHlwZSI6ImlucHV0IiwibmFtZSI6Iui+k+WFpeahhiIsImljb24iOiJpbnB1dC1maWVsZCIsIm9wdGlvbnMiOnsibmFtZSI6ImxlYXZlRGF5cyIsImxhYmVsIjoi6K+35YGH5pe26ZW/Iiwid2lkdGgiOjEwMCwiZGVmYXVsdFZhbHVlIjoiMCIsInR5cGUiOiJudW1iZXIiLCJtaW4iOjAsIm1heCI6MzAsIm1heGxlbmd0aCI6IiIsInBsYWNlaG9sZGVyIjoiIiwiYXBwZW5kIjoi5aSpIiwicmVhZG9ubHkiOnRydWUsInJlcXVpcmVkIjp0cnVlLCJyZXF1aXJlZE1lc3NhZ2UiOiLor7fovpPlhaXor7flgYfml7bplb8ifSwiZXZlbnRzIjp7Im9uQ2hhbmdlIjoiIiwib25Gb2N1cyI6IiIsIm9uQmx1ciI6IiIsIm9uVmFsaWRhdGUiOiJpZiAodmFsdWUgPT09ICcnKSB7XHJcbiAgY2FsbGJhY2sobmV3IEVycm9yKCfor7fovpPlhaXor7flgYfml7bplb8nKSlcclxufSBlbHNlIHtcclxuICBjb25zdCB7IEJUaW1lLCBFVGltZSwgbGVhdmVEYXlzIH0gPSBmb3JtRGF0YTtcclxuICBpZihCVGltZSAmJiBFVGltZSkge1xyXG4gICAgY29uc3Qgc3RhcnRUaW1lID0gbmV3IERhdGUoQlRpbWUpOyAvLyDlvIDlp4vml7bpl7RcclxuICAgIGNvbnN0IGVuZFRpbWUgPSBuZXcgRGF0ZShFVGltZSk7IC8vIOe7k+adn+aXtumXtFxyXG4gICAgY29uc3QgZGlmZlRpbWUgPSAoZW5kVGltZS5nZXRUaW1lKCkgLSBzdGFydFRpbWUuZ2V0VGltZSgpKSAvIDEwMDA7ICAvLyDnp5JcclxuICAgIGNvbnN0IGRpZmZIb3VycyA9IHBhcnNlSW50KGRpZmZUaW1lIC8gKDYwKjYwKSkgLy8g6K6h566X5pW05pWw5bCP5pe2XHJcbiAgICBjb25zdCBkaWZmRGF5cyA9IHBhcnNlSW50KGRpZmZUaW1lIC8gKDI0KjYwKjYwKSkgLy8g6K6h566X5pW05pWw5aSp5pWwXHJcbiAgICBpZihsZWF2ZURheXMgIT0gZGlmZkRheXMpe1xyXG4gICAgICBjYWxsYmFjaygn6K+35YGH5pe26ZW/5LiN5LiA6Ie0JylcclxuICAgIH1cclxuICB9XHJcbiAgY2FsbGJhY2soKVxyXG59In0sImlkIjoiaW5wdXQ2OTMyNCJ9LHsidHlwZSI6InRleHRhcmVhIiwibmFtZSI6IuWkmuihjOi+k+WFpSIsImljb24iOiJ0ZXh0YXJlYS1maWVsZCIsIm9wdGlvbnMiOnsibmFtZSI6InJlbWFyayIsImxhYmVsIjoi6K+35YGH5LqL55SxIiwid2lkdGgiOjEwMCwiZGVmYXVsdFZhbHVlIjoiIiwibWF4bGVuZ3RoIjoiMTAwIiwicm93cyI6MywiYXV0b3NpemUiOmZhbHNlLCJwbGFjZWhvbGRlciI6Iuivt+i+k+WFpSIsInJlcXVpcmVkIjpmYWxzZSwicmVxdWlyZWRNZXNzYWdlIjoi5LiN6IO95Li656m677yBIn0sImV2ZW50cyI6eyJvbkNoYW5nZSI6IiIsIm9uRm9jdXMiOiIiLCJvbkJsdXIiOiIifSwiaWQiOiJ0ZXh0YXJlYTc1MjQxIn1dLCJmb3JtQ29uZmlnIjp7InNpemUiOiJkZWZhdWx0IiwibGFiZWxXaWR0aCI6ODAsImxhYmVsUG9zaXRpb24iOiJyaWdodCIsImlucHV0UG9zaXRpb24iOiJyaWdodCIsImZsZXgiOnRydWUsInBhZGRpbmdMZWZ0Ijo4LCJwYWRkaW5nUmlnaHQiOjgsInVzZVRlbXBsYXRlIjoxLCJlZGl0YWJsZSI6MH19", self.location).href);
      const json = await response.json();
      localFormTemplates.value = [{
        title: "请假表单",
        img: new URL("data:image/jpeg;base64,iVBORw0KGgoAAAANSUhEUgAAA4QAAAHoCAYAAAAR5yEzAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAAEnQAABJ0Ad5mH3gAAC7VSURBVHhe7d2Nkxz1fefx+1N9dsLFZ+p8NlzsKpcLqMMUTlXsnH1xMDljzkkl2HIRI8DmQCZEID8AxnaEwXcxT8JIyJYEUtjV00p9+gzzk1pN9zztQ4/0e72qvrU7PT09s8tS1W/9enb/QwMAAECVBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCEAAEClBCETF7e2pp8BAAC7YR3PuQVh5U6f2WjeOXaief2tY83v3jhqjDHGGGOM2aXJOXfOvXMOvi4EYaW2ti41J06daV5781hz4uTpZmPzXLN59rwxxhhjjDFmlybn3Dn3npyDXzkXzzn52ARhpfKvEvlXivxQAgAAeyfn4DkXX4eVQkFYqWPHT03+dQIAANh7ORfPOfnYBGGlcv2y1UEAABhHzsVzTj42QVipLFHnOmYAAGDv5Vw85+RjE4SVEoQAADAeQcioBCEAAIxHEDIqQQgAAOMRhIxKEAIAwHgEIaMShAAAMB5BuAt+8MijzZfu+XKzuXl2uqXfCy/+ornt9s83p069N92yM3K8HDfH3y2Lfo3zCEIAABiPIFxSQmheaC0aS9+47/7JZP+PffyW6yZB9+RTB3q3twMyr6X7XENBmO1f+OKdzWuvvT7d8uFr7T5Hd/Iau8dcpyDMa+p+X5ZV/lsAAEBNBOEVW6++2mzecUdz6fjx6ZZ+iZ9vP/h3k0hKhOR2oqgbUEPzyU99+mqMtQOrG1dDgdO3PdGYbTl+jhPdeIvETvb5yle/1htO3dfQvd095roEYflvsJ2YK1/bs88emhyr/d8sU2KxbzsAANzIqg7CrZdfbs7efXdzYf/+5uxddzXn9+1rNq983Dp8eLpHv4RAO+66Fomldtx1918mCIsco9xXAqfEWz7Oer3RfQ3d291jLvI1LmK7QZjX0w21RSavvyjf13eOHp18Te37Sgx2DW0HAIAbSd0rhBcuNBcPHZpE4cattzZn77lncjvbZ0kEZaUtgZVJbPVFR3faAZHPS8B146oESjf8hrZ3deNtEd3X0L29jkE46+tc5ntQ4i5fiyAEAGBsP3/hl80HH2xMb82W/bL/quoOwisuHTnSbN55Z3P23nsnHy8d3f43Y14slYgscZf9u/GY+z97++c+sn3WY5aZHOeXv/r1wjFbLk1dpyCcFWWLBmHZL8cRhAAArIPDv/lt8+gPD8yNwtz/9DOHBOF2XDhwoDn3wAPN5Y2N5tx99zUXDx6c3nO9EgslkGbFwLxYymPzy13acdfePxFT7msb2t6WY+d9jovEUFs3cLqvqRtYYwdhnn/W96L7eofkOOW/Z/e/cZmEeV84t79fAACwkxaJwu3GYFQfhKso8VRiYpn59oPfmcRgWXFLuOxEXOX15PgJoBJDeZ5sm3fssmLZjqd5r2knXnOsGoR57rzeTPv7u+iU71O+Rwm+dhDmayvKf+uuoe0AALBTEnuJvr4ozPbMdgnCFWwnBkrEZNpB2A2WhEnu725PuJVfDtN+/2I7YkoQZlteZ/cY7dde9u1+PfOCL/uPGYRF+/vYVr6u3D+kfH/K9AUhAACMqS8KdyoGQxCuoAREkc+70dWdbrR0g7AbV31xUh5z9OixyX057qzg6VMisoRlXvuiYZfX0v6aln3uPmMG4UPf/f5kv/Lfs3zP219jZui/76LfNwAA2I5cOppLSMt7BncqBkMQrqAERNG93dUXLe1tfUEY7e0lVtqBOGSRGFrEUGztpDGDsCj//Ya+xwnnXFZaVmZj3n9zAADYSYnCzE7GYAjCFXRjIJ/3rSC1pxst3SDs7p8wyd/FK1HTDZ++xywz7UtPF3n9fbNInM5zIwRhd3tfIAIAwG7LKuFOE4QrKAFRdG939UVLe1tCI8GR8Ohqh98icRN5Ldm/L5SWMRRbO2nVICzvndzOlO9n+e9Xwq+7X/4btL8X8/57AwDAjUIQrqAEQeIg70PL592I6M6qQZhVqPZ7/ubJcfN8+bjdcGm/xt2y3RXCIXnNee35GuYp36ehFcJox+Juf08AAGCvCMIVlABs/2KWWeHVF1btbX1B2A6Q7FtWCmc9T4nHsk85xqzHzCIIr1f+G3T/WwEAwI1KEC6pREM7lEpQDFk2CEt4dMOkPHffamF5TPd1zHpMCcg8btXZbjDeCEFYvk85Xt7XmX3ytS9ybAAAWGeCcEmJg/wx83YE9QVhbrfDqXv/TigBk+P3BV9b4qW8lnUKmXUOwkViOvdnPwAAuBEJwhtQOwSXDZISSnlsdyVsDOsQhAAAUCtByKh2KwgBAID5BCGjEoQAADAeQcioBCEAAIxHEDIqQQgAAOMRhIxKEAIAwHgEIaMShAAAMB5ByKhef+tYs7F5bnoLAADYSzkXzzn52ARhpY4dP9WcOHl6egsAANhLORfPOfnYBGGlTp/ZmCxRWyUEAIC9lXPwnIvnnHxsgrBSW1uXmhOnzjSvvXls8q8T+aHMdczGGGOMMcaY3Zmcc+fce3IOfuVcPOfkYxOElcu/Srxz7MTk+uX8K4UxxhhjjDFmdybn3Dn3XoeVwUIQAgAAVEoQAgAAVEoQAgAAVEoQAgAAVEoQAgAAVEoQAgAAVEoQAgAAVEoQAgAAVEoQAgAAVEoQAgAAVEoQAgAAVEoQAgAAVEoQAgAAVEoQAgAAVEoQAgAAVEoQAgAAVEoQAgAAVEoQAgAAVEoQAgAAVEoQAgAAVEoQAgAAVEoQAgAAVEoQMnH58uXpZwAAwG5Yx3NuQVix/ECePrPRHH33ZPPm28eb371x1BhjjDHGGLNLk3PunHvnHHxd4lAQVio/gCdOnZ78YJ44ebrZ2DzXbJ49b4wxxhhjjNmlyTl3zr0n5+BXzsXXIQoFYaXyrxL5QcwPJQAAsHdyDp5z8ZyTj00QVipL1fnXCQAAYO/lXDzn5GMThBXK0nSuX7Y6CAAA48i5eM7JxyYIK5Ul6lzHDAAA7L2ci+ecfGyCsFKCEAAAxiMIGZUgBACA8QhCRiUIAQBgPIKQUQlCAAAYjyBkVDdTEL7y6r81Dz/yRHPqvfenW663uXm2eeKpZ5q3jvx+uuWjss/jTzzd/Oz5l6Zb+s17LgAAWIQgHMmpU+81t93++eaFF38x3XK9cv+X7vnyJBJ2Qp4rx8yx21577fXmK1/92o49zzJulCBMgG030krsdfdJID78yI8mH1cNwgNPP9c8tG//3Jl3XAAA6iIIl5Bw+uSnPt187OO3rDTtuMuxPnv75yYf+yTe8lxD969iKAjfOXq0+cIX77z6fHmNea19X0N7duL17WQQfvDBRnP4N79tnn7mUPPoDw9MPv78hV82x/9wYrrH6p77yfPNvocfvxpUiwZYmQRclODL44scM9ty36pBGHnMUJBm//brAACAEIRXbL36arN5xx3NpePL/UHGWVE3FF/FrPtLkH3jvvuvu53HFHnOvjidtaI47zX94JFHrz7nPLO+9mXsVBAmBBOB+ZgATBy+/saR67ZvV4JrVlT1RVqfrATuf+zJyX6ZPKYdj0PTft6+5yox2Y7NyPO1YxYAAIqqg3Dr5Zebs3ff3VzYv785e9ddzfl9+5rNKx+3Dh+e7jHbdoIw8TUUb33HTai1j9e3z6xjRt9rmveYIX3Pv4qdCMKsBGaGlJXDhOF2PXPwp82vD7+yVMiV1b8+3VW9EnVD8VaitDslFsvrKs+Z7bm/G4kAABB1rxBeuNBcPHRoEoUbt97anL3nnsntbF/ErCgaCsKEXXdVL9O+/DL7JNTacl/2Kdv7nrvE3UPf3df7HN3J/jd6EOaS0G4MHn75t81v/+/vpreuyb6Z3bLoCmFR4q+98jcvCItZz1WOUWLRyiAAAEPqDsIrLh050mzeeWdz9t57Jx8vHV38mzErimatEOaEPRGWfaJ9nGwbCrSEYrmv77nnxd0iK4S53RePmXa09j3/KrYThLk0NMHT9dKvXu69RDQrhVklXPY9he33C5aVtz6zIq2s3JXjtCOwLcdeNQjLY8tztGfW6wYAoF7VB+GFAweacw880Fze2GjO3Xdfc/Hgwek9882KollBmG35JS7lcWXfd67EaOJsaBWxTPbve+6dCsK+Y3Sfr+/5V7GdIMxqX1/4DQVhZPvQffMk0hJWuWS0L7pmTblks4Rhgm7o8s+haQdgOwjbITgUftm/HMflowAAFNUH4XbMiqJZQdi9r0RY+1LPbOtTVglfeeW3M3+pTB6ffdtuxiDML47pmhWEWR2c9X7DWUoQ9gXXotpB2NZd8Zv3XGX/fMzfNuzul9t5/LyVRgAA6iYIF5SISkx1A2zZSXB1oyvh1o23ISXqfvmrX38kyNrHffbZQ5NgzP7FokHY97oz63bJaC7/zGWgXf/y7M+aH1+JvrIamCnvKSyXja6iG2mLrPDlt3u2/xD9TgRh+a2hOf7QPtkmCAEAmEcQbkNiKJd+LrIKWOREPQGW8Oq7vai+IOuLu/ZruNlWCLPS1/d+wJ/+/KXmmStRmJXCMvlFM5EVxVV/sUxfEA4FWSTcyh+cL4aCMJdxzjp2CcasBmZ7LlttB2Tu78Zo37QfAwAAgnAbhqIvZt2X6Cqrbe2wysl/Yqxvda5MibW+IOvGXDleXkvcbEFYVv+Wkf13Mgj7oqs9i6wQlpjL8Yq+5+oLxKG4y37Zv31MAADoEoTbMBRPMSsIIyFV3gNYLhfNcXK8HLdP+/n6gmzW64mbLQizOjh02eiQhNeyv2W0mBdpXfNWCPO4PD6vqfuLXrrHzv3tfQQhAAA7QRBuw6z3/s0Lwkh8rWMQtlck27Nu7yGMZVb8conpqquDUSItEfbcT56fTFkJHJruCmE+z7YEXVkZzMeuEo5Dx2kHYTnOojMrYgEAqIsgXFFCqPtLW9oWXSF88qkDk/0SZdl3mSAsK4zt2YkgnHWMYl2CsPySmITe0EphticGV/1lMkWCsERVImzZFcISgzsRZe0g7JNjWyEEAGAeQbiCEmOzfjPorCDMyXqiqzw++2Tf/NmJbF80CJddIcz984JwUesShJHgy0phCcP84phsy6Wh2Z4AW/a9hn1yyWZ7pW6ZICwxmGNk/zxuVtDNIwgBANgJgnBJCb2sxM2KwRgKwpyoJ8D6Iqzc1131a88y8VZea3uyre1mCMIiEZggLKuB+ZgQXPU9g20Jr/2PPXk1BqMvCLOtrCK2VwIzucS0ve+yl3omKH/ysxev3u6+77AtzyMIAQCYRxAuIfHUfh/dLENBOCvAsi33ZZ8+q8bbLIses6xituNy6HUuYyeDEAAAWI4gZFSCEAAAxiMIGZUgBACA8QhCRiUIAQBgPIKQUQlCAAAYjyBkVIIQAADGIwgZlSAEAIDxCEJGJQgBAGA8gpDRXL58uXnz7ePNxua56RYAAGAv5Vw85+RjE4SVOvruyebEydPTWwAAwF7KuXjOyccmCCt1+szGZInaKiEAAOytnIPnXDzn5GMThJXKZaMnTp2e/CDmXyfyQ5nrmI0xxhhjjDG7Mznnzrn35Bz8yrl4zsnHJggrlh/A/KtElqpz/XJ+MI0xxhhjjDG7Mznnzrl3zsHXIQZDEAIAAFRKEAIAAFRKEAIAAFRKEAIAAFRKEAIAAFRKEAIAAFRKEAIAAFRKEAIAAFRKEAIAAFRKEAIAAFRKEAIAAFRKEAIAAFRKEAIAAFRKEAIAAFRKEAIAAFRKEAIAAFRKEAIAAFRKEAIAAFRKEAIAAFRKEAIAAFRKEAIAAFRKEDJx+fLl6WcAAMBuWMdzbkFYsfxAnj6z0Rx992Tz5tvHm9+9cdQYY4wxxhizS5Nz7px75xx8XeJQEFYqP4AnTp2e/GCeOHm62dg812yePW+MMcYYY4zZpck5d869J+fgV87F1yEKBWGl8q8S+UHMDyUAALB3cg6ec/Gck49NEFYqS9X51wkAAGDv5Vw85+RjE4QVytJ0rl+2OggAAOPIuXjOyccmCCuVJepcxwwAAOy9nIvnnHxsgrBSghAAAMYjCBmVIAQAgPEIQkYlCAEAYDyCkFEJQgAAGI8gXMGpU+81t93++eYHjzw63XK9cv8LL/5iumVxeUwem2PUQBACAMB4BOEKEm2f/NSnm9dee3265XrrGoRDx87X8ZWvfq3Z3Dw73bJ3bqYgfOXVf2sefuSJ5tR770+3XC/f3yeeeqZ568jvp1s+Kvs8/sTTzc+ef2m6pd+85wIAgEUIwiXlhP1L93y5+cZ990+3fNSsIEx8JSY/9vFbVp48/yrxNhSE7xw92nzhi3dejdzyNfY9d3tmRfGidjIIP/hgozn8m982P3/hl82jPzww+fj6G0cm27crAbbdSCux190ngfjwIz+afFw1CA88/Vzz0L79c2fecQEAqIsgvGLr1VebzTvuaC4dn/8HGRNV7RBaNJ7K9EVi21C0dQ2F5axYnHfsXAI7K3Tb8vyfvf1zaxOECcEETyIwnx//w4lJDJY4zLbteO4nzzf7Hn78alAtGmBlEnBRgi+PL3LMbMt9qwZh5DFDQZr9268DAACi6iDcevnl5uzddzcX9u9vzt51V3N+375m88rHrcOHp3tcr8Rfia6EVT7vBlZuD60QzrNMEHaDLEG3bBDOe8yQdQrCp585NIm+RGCfrBDm/sx2JLhmRVVfpPXJSuD+x56c7JfJY9rxODTt5+17rhKT7diMPF87ZgEAoKh7hfDChebioUOTKNy49dbm7D33TG5ne58EVXuVb2hFbewgfOi7+z6yctg32f9GD8KsAiYI2xJAv3/n2PTWhxKF2W+7K4XPHPxp8+vDrywVcmX1r093Va9E3VC8lSjtTonF8rrKc2Z77u9GIgAARN1BeMWlI0eazTvvbM7ee+/k46Wj/d+MEnklAHO7b3UwFgnChFhfpM2a9qWqs4JwKD76YrP7mFmva97zr2K7QZjY6a4MvvSrl3vDr6wU7sR7CvssukJYlPhrr/zNC8Ji1nOVY5RYtDIIAMCQ6oPwwoEDzbkHHmgub2w05+67r7l48OD0nuvlJDvh1A6kxFMktNrbh6YbXn3xNrRC2A2wviDbqSDsO8Yiz7+K7QRhoi/vEewaCsIo7zFcRvv9gmXlrc+sSCsrd+U47Qhsy7FXDcLy2PIc7Zn1ugEAqFf1QbiKhNWs8FrETgThrF8qk+N3L2e92YKw/BbRrllB2HeJ6aISaQmrXDLaF12zplyyWcIwQTd0+efQtAOwHYT5b1VCcCj8sn85jstHAQAoBOGSElP5Ew3bDaGdCMJukLWP+eyzhybBmOMViwZhNzLLrNslo0OXf/YF4fnzH74vNJeXrvrLZUoQ9gXXotpB2NZd8Zv3XGX/fMzfNuzul9t5/LyVRgAA6iYIl5CT7MRToilRlbjKvPb6G5OPfRHVnnaczQqvoVn2PYS53Q7Am22FMCt9fb9Z9P889S9XV8PKlFXBnQzCRVb48ts980tuip0IwvJbQ3P8oX2yTRACADCPIFxCLsEscdYOqxKH7eBr67u/L7xyfzl+975Fgqx7zHzM7fK8N2MQ9l0yeubfP2hOn/n35oONjckKYibbovxtwlX0BeFQkEXCrfzB+WIoCHMZ56xjl2DMamC257LVdkDm/m6M9k37MQAAIAh3wCpB2JWwyqWoTz51YLJvPs76I/F9QTYUc8XNFoRDv1RmllV+qUzRF4R90dWeRVYIS8zleEXfc/UF4lDcZb/s3z4mAAB0CcJtSLCV9+ltJwjbcdWOtsTZUBT2BdlOBWFZpezOur2HsPwZiaE/SN+V/RJeq/7ZiXmR1jVvhbBEW15T9xe9dI+d+9v7CEIAAHaCIFxS+7LREnjzgm/W/dnWDq1utOX5+qIw++dx7WDL7NYKYdc6BGHkEtBF3xM4dInpokqkJcKe+8nzkykrgUPTXSHM59mWoCsrg/nYVcJx6DjtICzHWXRmRSwAAHURhAsqUZdg6ir3deOsO90gTOh1A20o2rrb+oJsXsz1HWfRAOxalyDMal8uAx36jaNRVhJX/XMTRYKwRFUibNkVwhKDOxFl7SDsk2NbIQQAYB5BuANKEHaDr+jen4jK6l5fiPUFYWR7orIvSIeUx8yK0hs9CIu8LzDRV/42YS4PLe8xTICt+r7Btlyy2V6pWyYISwzmGCXWZgXdPIIQAICdIAj3WInBbpgVQ0EYOclPvK0ScEMWDcISte24XCZOh+xUEEZWAstvEc1qYPkFMqu+Z7At4bX/sSevxmD0BWG2lVXE9kpgJpeYtvdd9lLPBOVPfvbi1dvd9x225XkEIQAA8wjCNTMrCG9GOxmEAADAcgQhoxKEAAAwHkHIqAQhAACMRxAyKkEIAADjEYSMShACAMB4BCGjEoQAADAeQcioBCEAAIxHEDKay5cvN2++fbzZ2Dw33QIAAOylnIvnnHxsgrBSR9892Zw4eXp6CwAA2Es5F885+dgEYaVOn9mYLFFbJQQAgL2Vc/Cci+ecfGyCsFK5bPTEqdOTH8T860R+KHMdszHGGGOMMWZ3JufcOfeenINfORfPOfnYBGHF8gOYf5XIUnWuX84PpjHGGGOMMWZ3JufcOffOOfg6xGAIQgAAgEoJQgAAgEoJQgAAgEoJQgAAgEoJQgAAgEoJQgAAgEoJQgAAgEoJQgAAgEoJQgAAgEoJQgAAgEoJQgAAgEoJQgAAgEoJQgAAgEoJQgAAgEoJQgAAgEoJQgAAgEoJQgAAgEoJQgAAgEoJQgAAgEoJQgAAgEoJQgAAgEoJQgAAgEoJQiYubm1NPwMAAGohCCt3+sxG886xE83rbx1rfvfGUWOMMcYYY8wuzltv/6E5dvxUc/7CxekZ+bgEYaW2ti41J06daV5781hz4uTpZmPzXLN59rwxxhhjjDG7Nu+f/mASRe+d3qhyTr2/0Rz/4/uTc/C33/nj9Mx8XIKwUlkZzP+MCUEAANgLicLJOejZC9VPovDouyen35nxCMJKZZk6K4MAALBXBOG1yUrhG0fenX5nxiMIK5X3DFodBABgLwnCa5PLR3NOPjZBWKn8j5j/IQEAYK8IwmuT9xTmezE2QVgpQQgAwF4ThNdGEDIqQQgAwF4ThNdGEDIqQQgAwF4ThNdGEDIqQQgAwF4ThNdGEDIqQQgAwF4ThNdGEO6CHzzyaPOle77cbG6enW7p98KLv2huu/3zzalT70237K5Zz/faa683n739c5OPe0kQAgCw1wThtRGES0rsJaxmWTQIv3Hf/ZPJ/h/7+C3XTcLtyacO9G5fNSB3Igh3Ohy3E4QXL15sHn3sh82t/+Uzk+/NZ2778+bAj59uLl26NN0DAAA+aq+D8KWHv9n81ddXm289faz3mDs1gvCKrVdfbTbvuKO5dPz4dEu/BN63H/y7SXwkrnI74dcOtlnzyU99+mpIJcoSZzlONyCHwq29PcfJ8brPMStEtxuEidc8x7PPHuo9xipWDcLLly83//s7f998/E/+rPnG39zf/PMzB5t7/+Ivm0/86Z9NIhEAAIaszwrhy8339iD6Zk3VQbj18svN2bvvbi7s39+cveuu5vy+fc3mlY9bhw9P9+iXMGrHXdciK4TtOFs1CLsBN+95Vw3CsoKZr3unrRqEb711ZLIy+NB3vz+Jw8iK4d9882+bz9z2ueb4nLgHAKBegvDa1L1CeOFCc/HQoUkUbtx6a3P2nnsmt7N9lgTXV776tUk8ZfpW6vqmHVT5fLeC8KHv7ut9/u5k/6LveGVFcDdCsFg1CJ986se9Uf6v/3q4+ZNb/nPzwguzL+sFAKBegvDaVH/J6KUjR5rNO+9szt577+TjpaPb/2bMW6lLxCRm2kHYjbXcn0Drbl8kCLe7QlheT/bfbasG4Tf/9lu9X8u77x5v/utn/lvz8D89Mt0CAADXE4TXpvogvHDgQHPugQeayxsbzbn77msuHjw4ved6iazEVgmzWatm88Isj/3CF++8Lgjb+293hXC7QbiXVg3CfA//+91XIn5zc7rlQ/na8jXu5qomAAA3NkF4bfxSmRUkNjJlJW2Z+faD35nEYH6D6FAQLiLh1nepajlOjtmNopspCP/H1/+693smCAEAmGcvg3A7v2G0zPd+2X/snRhBuIIShKtIlJVpB2Ff2OX+7vbyvrm+gGuHZX4TaPbN8xTdIMxj+6JymclzbseqQZjvvxVCAABWsTYrhL/c/2H0Pfxy//17MIJwBd0gzOd9sdSedohFNwi7q135PNvawdV+zLwgLLfbz9sNwrah4w3tv1NWDULvIQQAYFXrEoST1cMH9zffuzIv9dy/FyMIV9AXhO3bXX0hNi8Io729G4iLBGF5TJ4rlg3C7Jf9y3PuhlWDcNZvGf3En36y+dnPn59uAQCA661FEL59sPnW9HLQI0//w2jvIxSEK+gLwr5VwfbMC8Lu/gm5d44eneyTfbsxt0gQdi0bhJHH9IXXTlk1CP0dQgAAVrUOQfjh6uDB5sjkdn65zD80T7790f12ewThCvqCsH27qy/E2ttmhVw7FvOYYq+CMPK1DT1uu1YNwq2treZbDzzY/MdP/Kfm6//zb5p/fuZgc+9f/GXziT/9s+aR/Y9djUQAAOgaOwizIvhX3QDM+wmvBuLejSBcQQnABFJWqPJ5e3Wvb1YNwgRaVui6q3Rle/d5diMIc7wcdzeicNUgjPPnzzf7H318slKYr/0zt/15c+DHTzeXLl2a7gEAAB81ZhB+GIP9vzl0ct8eR6EgXEEJwBJpJRCH9IXYvCAsEZbnyb5lpbA8T1/AzVshzP3LBGGeK48pyted17NTthOEAACwirGC8MM/QTH70tAPg3HvfsmMIFxS32rZTgdhib92jEV57kXf05fnyHHaMxRzJQjz9xHLymP3+aMccygslyUIAQDYa3sehOXPSyy6+rfs/tsYQbikhFP+sHw7hvqCsKymlZkVjOsgX1cJwUVeawnD7X5dghAAgL22l0G4yKrg0JQ/ar+bv4FUEDKR1cCdWvVbhiAEAGCv7fkK4RqPIGRUghAAgL0mCK+NIGRUghAAgL0mCK+NIGRUghAAgL0mCK+NIGRUghAAgL0mCK+NIGRUghAAgL0mCK+NIGRUghAAgL0mCK+NIGRUr791rNnYPDe9BQAAu08QXptT729MzsnHJggrdez4qebEydPTWwAAsPsE4bU5/sf3mzeOvDv9zoxHEFbq9JkPl6itEgIAsFcE4bV57c1jzdF3T06/M+MRhJXa2rrUnDh1ZvKDmJXChGH+BzXGGGOMMWa35v3TH0yCMO+fq3FymWhWBnMO/vY7f5yemY9LEFYuK4XvHDsxuX45/3MaY4wxxhhjdm/eevsPk7dvnTt/YXpGPi5BCAAAUClBCAAAUClBCAAAUClBCAAAUClBCAAAUClBCAAAUClBCAAAUClBCAAAUClBCAAAUClBCAAAUClBCAAAUClBCAAAUClBCAAAUClBCAAAUClBCAAAUClBCAAAUClBCAAAUClBCAAAUClBCAAAUClBCAAAUClBCAAAUClByMTFra3pZwAAwG5Yx3NuQVi502c2mneOnWhef+tY87s3jhpjjDHGGGN2aXLOnXPvnIOvC0FYqa2tS82JU2ea19481pw4ebrZ2DzXbJ49b4wxxhhjjNmlyTl3zr0n5+BXzsVzTj42QVip/KtE/pUiP5QAAMDeyTl4zsXXYaVQEFbq2PFTk3+dAAAA9l7OxXNOPjZBWKlcv2x1EAAAxpFz8ZyTj00QVipL1LmOGQAA2Hs5F885+dgEYaUEIQAAjEcQMipBCAAA4xGEjEoQAgDAeAQhoxKEAAAwHkHIoBde/EXzyU99unnttdenW3bebgbh5ubZ5vEf/bj52fMvTbf0e+XVf2sefuSJ5tR770+3XK8cZ9/DjzdvHfn9dCsAANz4BOEu+MEjjzZfuufLk5CYJcF12+2fb06dem+6ZWfkefP8eR3bsc5BmK/xwNPPDUZcLBqEuT/7Df33yv2JwYcf+dHkOefJa0pgJjQBAGCdCcIlJbISSrMsGoTfuO/+yWT/j338lusmofjkUwd6tycg87jufcvOvGBc5yA89u4fmv2PPXl1ZS8rd4m2h/btX2jaAZjIGwq9ctzEXT5PFM5bJczree4nz1tRBABg7QnCJSQgvv3g301iKrGU2wm/bmgNTTuuEnWJuxynG5DZ1rdyOLS9q7yuecE3zzoHYZSVuKHVvWybtUKY7X2xWOKwxGD78fl81uWlbcvsCwAAYxCEK8jq3KxQWmSFsB132wnCPLYvPmdNjlOUeOzbb95sNzhjO0EYibYnnnpm8nUMBV7flMs5h1b9+mIwSmTOusS0KPt2jwEAAOtCEK4gJ/pf+erXJkGYSRz2BVN3EpJFPt+pIOzGZz7Ptm6w5XF5fF8Q9sVd9usL31mPWdZ2g3CWvM55QZb7unGXWEw0PvLYkx8JyUwuVc3Mi8Ly/C4dBQBgXQnCXdAXaW0lIttB2I3H3P/Z2z/3ke19QdjdZ97c6EFYVu9KoA398pYSZLOCMJeH5v7yMcdaNODymFlR2H6dQ+9RBACAMQnCBZUIKlHVXu3rmheEeewXvnjndUHY3r9vJTD6tvc9V3mt3WDL4/L4Gz0Ii/Iewl8ffmUSZiUQF5mE2iuv/r/J4xOBJQijG5yZblTmMfPeH5jHlOMv8stoAABgrwnCFSToMgmi9srbIvPtB78zicH8BtGhINyuZYLtZgjCoRXCedpR1w3CXBJaYq/cl9sJz3ycF4T5HmXfPLb9OQAArBNBuIIShKtIZJVpB2E3HBNcub+7vR1oeQ3d+xeZ9mu/mYKw3G6v7PVNCbNEXt/9+ZMR2w3C3N++9LR7GwAA1oEgXEE3CBcJs+6lnt0gTGAltIq+6Go/ZpZZwdZ97WXfvtc8b9Y1CMvtPom7vpW6En0xdMnookGY72l3RbBvGwAAjE0QrqAvCNu3u/pCbl4QRnt7CbcSYXm+vkhbZnKM7nHbbvYVwrZuEG5nhTD79q0G5rb3EgIAsE4E4Qq6AbhInM0Lwu7+Ca53jh6d7JN9+6JyyKxg6772mzEIV10hLMGYS0ZXXSEsq4slLruyPcfI9xAAAMYmCFfQF4Tt2119MdcNwgRWXyS0YzGPWUSNQZh58aV/ndxuh1zflCBsR2CmRNyqK4Tl9fQFZ5HvnUtHAQBYF4JwBSWqEnMPfff7k8/bq3t9s2oQJsYSZX1htsjz9s3NFoSJuUTWsXf/cDUQhyTE+mKsRF8MBWFbNwjLa1lk9a/s2z0mAADsNUG4ghJiJZZyux1ZXe34K+YFYYmuPE/2zT7dmBsyK9i6r3XWvusehOXyzBJ4JbT2IghzuwRheR3LXArafe0AADAGQbikEkPtwNvpICzx1w2u8tx9kda2TLCVffN8y87YQZgoawdVXxCWbe1LQ/uCsS8Inzn408n+Cbds6x4r+5dt3WBcRHnsMiEJAAA7SRAuKSGWPyzfjru+IMztdjzNCsadkNeVUCzP1w3QIcvEY7HKY4ZsJwgBAIDtEYSMShACAMB4BCGjEoQAADAeQcioBCEAAIxHEDIqQQgAAOMRhIxKEAIAwHgEIaMShAAAMB5ByKgEIQAAjEcQMipBCAAA4xGEjEoQAgDAeAQhoxKEAAAwHkHIqAQhAACMRxAyKkEIAADjEYSMShACAMB4BCGjEoQAADAeQcioBCEAAIxHEDIqQQgAAOMRhIxKEAIAwHgEIaMShAAAMB5ByKgEIQAAjEcQMipBCAAA4xGEjEoQAgDAeAQhoxKEAAAwHkHIqAQhAACMRxAyKkEIAADjEYSMShACAMB4BCGjEoQAADAeQcioBCEAAIxHEDIqQQgAAOMRhIxKEAIAwHgEIaMShAAAMB5ByKgEIQAAjEcQMipBCAAA4xGEjEoQAgDAeAQhoxKEAAAwHkHIqAQhAACMRxAyKkEIAADjEYSMShACAMB4BCGjEoQAADAeQcioBCEAAIxHEDIqQQgAAOMRhIxKEAIAwHgEIaMShAAAMB5ByKgEIQAAjEcQMipBCADAjeCfHnm8+auvf3My93/rO83775+e3jPsmYOHJjNPjt2337znfOutt5u/vu9bV/dZ5Lm6BCGjEoQAAKy7hFY7yBJqf/+P32/Onj03ud0n933v+49Mom2WEn3dmJv3nNme+8vjShwe/s2rk9uLEoSMShACALDOSni1Q6tvW1cCLUE4FI3lGIm4+//XtbCLRZ4z+3ejtG/bPIKQUQlCAADWWcIuwdZd6Ru6zLNIuGWfIXls7k+8JeLax1rkOfN59/jZ/9vf+cdJPC5KEDIqQQgAwDpL2GVlrhtZfUHWlvtmrSAWfUE47zn7HhNDITmLIGRUghAAgHW2ShBm3wTbIit1gvBDgrBSghAAgHW2ShAmyGa9f7BNEH5IEFZKEAIAsM6GIith1g2yItuH7uvqi7tFnrPEYVv29x5CbiiCEACAdZa4ympdVu2Kvm1FAm+RPzdR9AXhIs+Z/fO4PL7o2zaPIGRUghAAgHWX0GpfwpmVuaHwyj65f9Eo6wvCmPecJRDL4xKgy/wdwltuuWUygpBRCUIAAG4ECbL8AflMO9S6EmTdSzlnGQrCmPecJQLLPn3H6FNiUBAyOkEIAAB7p4TgwYMHJ7cFIaMShAAAsDe6MRiCkFEJQgAA2H19MRiCkFEJQgAA2F19MVi2CUJGc/ny5ebNt483G5uL/1pcAABgcbNiMJNz8ZyTj00QVurouyebEycX/8OZAADAYmbFYNmWc/Gck49NEFbq9JmNyRK1VUIAANg5i8TgxYtbk3PxnJOPTRBWKpeNnjh1evKDmH+dSBjmOmZjjDHGGGPM9ubjn/iTyceLW5eu25Zz7rPnPnzvYM7Fc04+NkFYsfwA5l8lslSd65fzg2mMMcYYY4zZnck5d869cw6+DjEYghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBSghAAAKBKTfP/Aas8RHe2qAL8AAAAAElFTkSuQmCC", self.location).href,
        json
      }];
    });
    onUnmounted(() => {
      window.onresize = null;
    });
    return {
      globalConfig,
      designerMain,
      designerHeight,
      state,
      initFormData,
      detailFormData,
      locale,
      panelHeight,
      formHeight,
      layoutType,
      isEmptyData,
      changeLayoutType,
      onChangeWidgetList,
      dialogJSON,
      jsonContent,
      jsonRawContent,
      exportJson,
      handleCopyJSON,
      previewRef,
      dialogPreview,
      isH5,
      dialogTitle,
      submitPreview,
      resetPreview,
      clear,
      getFormTemplates,
      changeFormTemplates,
      renderChange
    };
  }
};
const _hoisted_1$3 = { class: "left-toolbar" };
const _hoisted_2$3 = /* @__PURE__ */ createElementVNode("span", null, "PC", -1);
const _hoisted_3$3 = /* @__PURE__ */ createElementVNode("span", null, "Pad", -1);
const _hoisted_4$2 = /* @__PURE__ */ createElementVNode("span", null, "H5", -1);
const _hoisted_5$2 = { class: "right-toolbar" };
const _hoisted_6$1 = /* @__PURE__ */ createElementVNode("span", null, "导出JSON", -1);
const _hoisted_7 = /* @__PURE__ */ createElementVNode("span", null, "预览", -1);
const _hoisted_8 = /* @__PURE__ */ createElementVNode("span", null, "清空", -1);
const _hoisted_9 = { class: "dialog-footer" };
const _hoisted_10 = { class: "dialog-footer" };
function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_widget_panel = resolveComponent("widget-panel");
  const _component_el_aside = resolveComponent("el-aside");
  const _component_Monitor = resolveComponent("Monitor");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_Cellphone = resolveComponent("Cellphone");
  const _component_Iphone = resolveComponent("Iphone");
  const _component_el_tooltip = resolveComponent("el-tooltip");
  const _component_el_button_group = resolveComponent("el-button-group");
  const _component_View = resolveComponent("View");
  const _component_Delete = resolveComponent("Delete");
  const _component_el_row = resolveComponent("el-row");
  const _component_el_card = resolveComponent("el-card");
  const _component_el_header = resolveComponent("el-header");
  const _component_widget_form = resolveComponent("widget-form");
  const _component_el_main = resolveComponent("el-main");
  const _component_el_container = resolveComponent("el-container");
  const _component_setting_panel = resolveComponent("setting-panel");
  const _component_code_editor = resolveComponent("code-editor");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_render_form = resolveComponent("render-form");
  const _component_el_scrollbar = resolveComponent("el-scrollbar");
  const _component_el_switch = resolveComponent("el-switch");
  const _component_el_config_provider = resolveComponent("el-config-provider");
  return openBlock(), createBlock(_component_el_config_provider, { locale: $setup.locale }, {
    default: withCtx(() => [
      withDirectives(createVNode(_component_el_container, {
        ref: "designerMain",
        class: normalizeClass(["ep-designer-container", [$setup.layoutType + "-layout"]])
      }, {
        default: withCtx(() => [
          createVNode(_component_el_aside, { width: "250px" }, {
            default: withCtx(() => [
              createVNode(_component_widget_panel, {
                "widget-list": $setup.state.widgetList,
                "onUpdate:widgetList": _cache[0] || (_cache[0] = ($event) => $setup.state.widgetList = $event),
                selected: $setup.state.selected,
                "onUpdate:selected": _cache[1] || (_cache[1] = ($event) => $setup.state.selected = $event),
                height: $setup.panelHeight,
                "hide-fields": $props.hideFields,
                "custom-show": $setup.globalConfig.customShow,
                "form-config": $setup.state.formConfig,
                "form-templates": $setup.getFormTemplates,
                onChange: $setup.changeFormTemplates
              }, null, 8, ["widget-list", "selected", "height", "hide-fields", "custom-show", "form-config", "form-templates", "onChange"])
            ]),
            _: 1
          }),
          createVNode(_component_el_container, null, {
            default: withCtx(() => [
              createVNode(_component_el_header, { height: "52px" }, {
                default: withCtx(() => [
                  createVNode(_component_el_card, { shadow: "never" }, {
                    default: withCtx(() => [
                      createVNode(_component_el_row, { justify: "space-between" }, {
                        default: withCtx(() => [
                          createElementVNode("div", _hoisted_1$3, [
                            createVNode(_component_el_button_group, null, {
                              default: withCtx(() => [
                                createVNode(_component_el_button, {
                                  type: $setup.layoutType === "PC" ? "info" : "",
                                  onClick: _cache[2] || (_cache[2] = ($event) => $setup.changeLayoutType("PC"))
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_el_icon, { class: "m-icon" }, {
                                      default: withCtx(() => [
                                        createVNode(_component_Monitor)
                                      ]),
                                      _: 1
                                    }),
                                    _hoisted_2$3
                                  ]),
                                  _: 1
                                }, 8, ["type"]),
                                createVNode(_component_el_button, {
                                  type: $setup.layoutType === "Pad" ? "info" : "",
                                  onClick: _cache[3] || (_cache[3] = ($event) => $setup.changeLayoutType("Pad"))
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_el_icon, { class: "m-icon" }, {
                                      default: withCtx(() => [
                                        createVNode(_component_Cellphone)
                                      ]),
                                      _: 1
                                    }),
                                    _hoisted_3$3
                                  ]),
                                  _: 1
                                }, 8, ["type"]),
                                createVNode(_component_el_tooltip, {
                                  class: "box-item",
                                  effect: "light",
                                  content: "H5移动端UI组件预览中查看",
                                  placement: "bottom-start"
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_el_button, {
                                      type: $setup.layoutType === "H5" ? "info" : "",
                                      onClick: _cache[4] || (_cache[4] = ($event) => $setup.changeLayoutType("H5"))
                                    }, {
                                      default: withCtx(() => [
                                        createVNode(_component_el_icon, { class: "m-icon" }, {
                                          default: withCtx(() => [
                                            createVNode(_component_Iphone)
                                          ]),
                                          _: 1
                                        }),
                                        _hoisted_4$2
                                      ]),
                                      _: 1
                                    }, 8, ["type"])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })
                          ]),
                          createElementVNode("div", _hoisted_5$2, [
                            $setup.globalConfig.exportJsonButtonShow ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              type: "primary",
                              link: "",
                              size: "default",
                              onClick: $setup.exportJson
                            }, {
                              default: withCtx(() => [
                                _hoisted_6$1
                              ]),
                              _: 1
                            }, 8, ["onClick"])) : createCommentVNode("", true),
                            $setup.globalConfig.previewButtonShow ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              type: "primary",
                              link: "",
                              size: "default",
                              disabled: $setup.isEmptyData,
                              onClick: _cache[5] || (_cache[5] = ($event) => $setup.dialogPreview = true)
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_el_icon, { class: "m-icon" }, {
                                  default: withCtx(() => [
                                    createVNode(_component_View)
                                  ]),
                                  _: 1
                                }),
                                _hoisted_7
                              ]),
                              _: 1
                            }, 8, ["disabled"])) : createCommentVNode("", true),
                            $setup.globalConfig.clearButtonShow ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              type: "primary",
                              link: "",
                              size: "default",
                              disabled: $setup.isEmptyData,
                              onClick: $setup.clear
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_el_icon, { class: "m-icon" }, {
                                  default: withCtx(() => [
                                    createVNode(_component_Delete)
                                  ]),
                                  _: 1
                                }),
                                _hoisted_8
                              ]),
                              _: 1
                            }, 8, ["disabled", "onClick"])) : createCommentVNode("", true)
                          ])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              createVNode(_component_el_main, null, {
                default: withCtx(() => [
                  createVNode(_component_widget_form, {
                    selected: $setup.state.selected,
                    list: $setup.state.widgetList,
                    "form-config": $setup.state.formConfig,
                    "layout-type": $setup.layoutType,
                    height: $setup.formHeight,
                    "change-func": $setup.onChangeWidgetList
                  }, null, 8, ["selected", "list", "form-config", "layout-type", "height", "change-func"])
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          createVNode(_component_el_aside, { width: "350px" }, {
            default: withCtx(() => [
              createVNode(_component_setting_panel, {
                "form-config": $setup.state.formConfig,
                selected: $setup.state.selected,
                "layout-type": $setup.layoutType,
                height: $setup.panelHeight,
                "name-readonly": $setup.globalConfig.nameReadonly,
                "used-condition-ids": $props.usedConditionIds,
                "correlation-options": $props.correlationOptions
              }, null, 8, ["form-config", "selected", "layout-type", "height", "name-readonly", "used-condition-ids", "correlation-options"])
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["class"]), [
        [vShow, $props.show]
      ]),
      createVNode(_component_el_dialog, {
        modelValue: $setup.dialogJSON,
        "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => $setup.dialogJSON = $event),
        title: "导出JSON",
        "close-on-click-modal": false,
        "close-on-press-escape": false,
        "destroy-on-close": ""
      }, {
        footer: withCtx(() => [
          createElementVNode("span", _hoisted_9, [
            createVNode(_component_el_button, {
              type: "primary",
              onClick: $setup.handleCopyJSON
            }, {
              default: withCtx(() => [
                createTextVNode("复制JSON")
              ]),
              _: 1
            }, 8, ["onClick"]),
            createVNode(_component_el_button, {
              type: "primary",
              onClick: _cache[7] || (_cache[7] = ($event) => $setup.dialogJSON = false)
            }, {
              default: withCtx(() => [
                createTextVNode("关闭")
              ]),
              _: 1
            })
          ])
        ]),
        default: withCtx(() => [
          createVNode(_component_code_editor, {
            modelValue: $setup.jsonContent,
            "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => $setup.jsonContent = $event),
            mode: "json"
          }, null, 8, ["modelValue"])
        ]),
        _: 1
      }, 8, ["modelValue"]),
      createVNode(_component_el_dialog, {
        modelValue: $setup.dialogPreview,
        "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => $setup.dialogPreview = $event),
        title: $setup.dialogTitle,
        width: $setup.isH5 ? "375px" : "50%",
        "close-on-click-modal": false,
        "close-on-press-escape": false,
        class: normalizeClass($setup.isH5 ? "ep-dialog-H5" : "ep-dialog-PC"),
        "destroy-on-close": ""
      }, {
        footer: withCtx(() => [
          createElementVNode("span", _hoisted_10, [
            createVNode(_component_el_switch, {
              modelValue: $setup.isH5,
              "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => $setup.isH5 = $event),
              "inactive-text": "H5",
              style: { "margin-right": "20px" }
            }, null, 8, ["modelValue"]),
            createVNode(_component_el_button, { onClick: $setup.resetPreview }, {
              default: withCtx(() => [
                createTextVNode("重置")
              ]),
              _: 1
            }, 8, ["onClick"]),
            createVNode(_component_el_button, {
              type: "primary",
              onClick: $setup.submitPreview
            }, {
              default: withCtx(() => [
                createTextVNode("提交")
              ]),
              _: 1
            }, 8, ["onClick"])
          ])
        ]),
        default: withCtx(() => [
          createVNode(_component_el_scrollbar, null, {
            default: withCtx(() => [
              createVNode(_component_render_form, {
                ref: "previewRef",
                "json-object": $setup.state,
                h5: $setup.isH5,
                "form-data": $setup.initFormData,
                onChange: $setup.renderChange
              }, null, 8, ["json-object", "h5", "form-data", "onChange"])
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["modelValue", "title", "width", "class"])
    ]),
    _: 1
  }, 8, ["locale"]);
}
const Designer = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["render", _sfc_render$2]]);
const index_vue_vue_type_style_index_0_scoped_59801fd8_lang = "";
const _sfc_main$2 = {
  name: "DetailForm",
  props: {
    /** 是否渲染H5 UI组件 */
    h5: {
      type: Boolean,
      default: false
    },
    /** 表单组件列表 */
    widgetList: {
      type: Object,
      required: true
    },
    /** 表单展示数据 */
    formData: {
      type: Object,
      required: true
    },
    /** 字体颜色 */
    color: {
      type: String,
      default: null
    },
    /** 字体大小 */
    fontSize: {
      type: [String, Number],
      default: null
    },
    /** 标题颜色 */
    labelColor: {
      type: String,
      default: null
    },
    /** 标题大小 */
    labelFontSize: {
      type: [String, Number],
      default: null
    },
    /** 标题宽度 */
    labelWidth: {
      type: [String, Number],
      default: null
    },
    /** 附加样式 */
    cellClass: {
      type: String,
      default: ""
    },
    /** 隐藏el-form字段 */
    hideElform: {
      type: Boolean,
      default: false
    }
  },
  setup(props2) {
    getCurrentInstance();
    const cellStype = computed(() => {
      const style = {};
      if (props2.color) {
        style.color = props2.color;
      }
      if (props2.fontSize) {
        if (typeof props2.fontSize === "number") {
          style.fontSize = props2.fontSize + "px";
        }
        if (typeof props2.fontSize === "string") {
          style.fontSize = props2.fontSize;
        }
      }
      return style;
    });
    const formLabelWidth = computed(() => {
      if (props2.labelWidth) {
        if (typeof props2.labelWidth === "number") {
          return props2.labelWidth + "px";
        }
        if (typeof props2.labelWidth === "string") {
          return props2.labelWidth;
        }
      }
      return "80px";
    });
    const detailCells = computed(() => {
      const list = [];
      props2.widgetList.forEach((item) => {
        if (item.type === "card") {
          item.components.forEach((e) => {
            list.push(addItem(e));
          });
        } else {
          list.push(addItem(item));
        }
      });
      if (props2.hideElform) {
        return list.filter((x) => !x.widget);
      }
      return list;
    });
    const addItem = (item) => {
      const { name, label: title } = item.options;
      const obj = {
        name,
        title,
        value: props2.formData[name]
      };
      if (item.type === "input" && item.options.append) {
        obj.append = item.options.append;
      }
      if (item.type === "select") {
        const { optionItems, _optionItems } = item.options;
        if (_optionItems) {
          const first = _optionItems.find((m) => String(m.value) === String(obj.value));
          if (first) {
            obj.value = first.label;
          }
        } else {
          const first = optionItems.find((m) => String(m.value) === String(obj.value));
          if (first) {
            obj.value = first.label;
          }
        }
      }
      if (item.type === "fileupload" || item.type === "correlation") {
        obj.widget = item;
      }
      return obj;
    };
    onMounted(() => {
      props2.widgetList.forEach((item) => {
        if (item.type === "select") {
          const { source, action } = item.options;
          if (source === "dynamic") {
            axios.get(action).then(function(res) {
              console.log("res :>> ", res);
              item.options["_optionItems"] = res.data.result || res.data;
            }).catch(function(error) {
              console.log("error :>> ", error);
            });
          }
        }
      });
    });
    return {
      cellStype,
      formLabelWidth,
      detailCells
    };
  }
};
const _hoisted_1$2 = { class: "detail-cell__title" };
const _hoisted_2$2 = { class: "detail-cell__value" };
const _hoisted_3$2 = {
  key: 0,
  class: "detail-cell__append"
};
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_m_fileupload = resolveComponent("m-fileupload");
  const _component_m_correlation = resolveComponent("m-correlation");
  const _component_el_form = resolveComponent("el-form");
  return openBlock(), createElementBlock("div", {
    class: normalizeClass(["detail-form", $props.h5 ? "h5-container" : "ep-container"])
  }, [
    (openBlock(true), createElementBlock(Fragment, null, renderList($setup.detailCells, (item, index2) => {
      return openBlock(), createElementBlock("div", {
        key: index2,
        class: normalizeClass(["detail-cell", $props.cellClass]),
        style: normalizeStyle($setup.cellStype)
      }, [
        item.widget ? (openBlock(), createBlock(_component_el_form, {
          key: 0,
          class: "detail-cell__filelist",
          "validate-on-rule-change": false,
          "hide-required-asterisk": false,
          "label-position": "right",
          "label-width": $setup.formLabelWidth
        }, {
          default: withCtx(() => [
            item.widget.type === "fileupload" ? (openBlock(), createBlock(_component_m_fileupload, {
              key: 0,
              "model-value": item.value,
              item: item.widget,
              index: 0,
              h5: $props.h5,
              detail: ""
            }, null, 8, ["model-value", "item", "h5"])) : createCommentVNode("", true),
            item.widget.type === "correlation" ? (openBlock(), createBlock(_component_m_correlation, {
              key: 1,
              "model-value": item.value,
              item: item.widget,
              index: 0,
              h5: $props.h5,
              detail: ""
            }, createSlots({ _: 2 }, [
              _ctx.$slots.correlation ? {
                name: "default",
                fn: withCtx(({ item: correlationItem }) => [
                  renderSlot(_ctx.$slots, "correlation", { item: correlationItem }, void 0, true)
                ]),
                key: "0"
              } : void 0
            ]), 1032, ["model-value", "item", "h5"])) : createCommentVNode("", true)
          ]),
          _: 2
        }, 1032, ["label-width"])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
          createElementVNode("div", _hoisted_1$2, toDisplayString(item.title), 1),
          createElementVNode("div", _hoisted_2$2, [
            createTextVNode(toDisplayString(item.value) + " ", 1),
            item.append ? (openBlock(), createElementBlock("span", _hoisted_3$2, toDisplayString(item.append), 1)) : createCommentVNode("", true)
          ])
        ], 64))
      ], 6);
    }), 128))
  ], 2);
}
const DetailForm = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$1], ["__scopeId", "data-v-59801fd8"]]);
const index_vue_vue_type_style_index_0_lang = "";
const _sfc_main$1 = {
  name: "RenderForm",
  components: { ...fields },
  props: {
    /** 是否渲染H5 UI组件 */
    h5: {
      type: Boolean,
      default: false
    },
    /** Json表单配置 */
    jsonObject: {
      type: Object,
      required: true
    },
    /** 表单数据 */
    formData: {
      type: Object,
      default: null
    },
    /** 多语言 */
    language: {
      type: String,
      default: "zh-cn"
    }
  },
  emits: ["change"],
  setup(props2, { emit }) {
    const itemStype = (width) => {
      if (!props2.jsonObject.formConfig.flex) {
        return { width: "100%" };
      }
      return {
        width: width + "%",
        paddingLeft: props2.jsonObject.formConfig.paddingLeft + "px",
        paddingRight: props2.jsonObject.formConfig.paddingRight + "px"
      };
    };
    const locale = computed(() => props2.language === "zh-cn" ? zhCn : en);
    const labelPosition = computed(() => {
      const positon = props2.jsonObject.formConfig && props2.jsonObject.formConfig.labelPosition || "left";
      if (props2.h5) {
        return "left";
      }
      return positon;
    });
    const inputPosition = computed(() => {
      if (props2.h5) {
        return props2.jsonObject.formConfig && props2.jsonObject.formConfig.inputPosition || "right";
      }
      return "left";
    });
    const labelWidth = computed(() => props2.jsonObject.formConfig && props2.jsonObject.formConfig.labelWidth || "100px");
    const size = computed(() => props2.jsonObject.formConfig && props2.jsonObject.formConfig.size || "default");
    const flex = computed(() => props2.jsonObject.formConfig && props2.jsonObject.formConfig.flex || false);
    const widgetFormRef = ref(null);
    const widgetTypes = ["input", "textarea", "number", "radio", "checkbox", "select"];
    const formModel = ref({});
    watch(() => props2.formData, (val) => {
      formModel.value = _.cloneDeep(val);
    }, { immediate: true });
    watch(() => _.cloneDeep(formModel.value), (val, oldVal) => {
      const { widgetList } = props2.jsonObject;
      if (widgetList) {
        const filter = widgetList.filter((m) => widgetTypes.includes(m.type) && m.options && m.options.required);
        const names = filter.map((p) => p.options.name);
        const change = Object.keys(val).some((k) => names.includes(k) && val[k] !== oldVal[k]);
        if (change) {
          emit("change", val);
        }
      }
    });
    const getFormModel = () => {
      return new Promise((resolve, reject) => {
        widgetFormRef.value.validate().then(() => {
          resolve(formModel.value);
        }).catch((error) => {
          reject(error);
        });
      });
    };
    const clearFormModel = () => {
      if (props2.h5) {
        formModel.value = _.cloneDeep(props2.formData || {});
        widgetFormRef.value.resetValidation();
      } else {
        widgetFormRef.value.resetFields();
      }
    };
    return {
      itemStype,
      locale,
      labelPosition,
      inputPosition,
      labelWidth,
      size,
      flex,
      widgetFormRef,
      formModel,
      getFormModel,
      clearFormModel
    };
  }
};
const _hoisted_1$1 = { class: "render-form-container" };
const _hoisted_2$1 = { key: 0 };
const _hoisted_3$1 = { key: 1 };
const _hoisted_4$1 = { key: 0 };
const _hoisted_5$1 = { key: 1 };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_van_cell_group = resolveComponent("van-cell-group");
  const _component_van_form = resolveComponent("van-form");
  const _component_van_config_provider = resolveComponent("van-config-provider");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_config_provider = resolveComponent("el-config-provider");
  return openBlock(), createElementBlock("div", _hoisted_1$1, [
    $props.h5 ? (openBlock(), createBlock(_component_van_config_provider, {
      key: 0,
      "z-index": 3e3
    }, {
      default: withCtx(() => [
        createVNode(_component_van_form, {
          ref: "widgetFormRef",
          "label-align": $setup.labelPosition,
          "input-align": $setup.inputPosition,
          "error-message-align": "right",
          "validate-first": "",
          "scroll-to-error": "",
          "show-error": ""
        }, {
          default: withCtx(() => [
            createVNode(_component_van_cell_group, { inset: "" }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList($props.jsonObject.widgetList, (widget, index2) => {
                  return openBlock(), createElementBlock(Fragment, { key: index2 }, [
                    widget.type === "card" ? (openBlock(), createElementBlock("div", _hoisted_2$1, [
                      (openBlock(), createBlock(resolveDynamicComponent(`m-${widget.type}`), {
                        "form-data": $setup.formModel,
                        item: widget,
                        index: index2,
                        h5: true
                      }, {
                        default: withCtx(({ components: components2 }) => [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(components2, (row, i) => {
                            return openBlock(), createElementBlock("div", {
                              key: i,
                              style: { "width": "100%" }
                            }, [
                              (openBlock(), createBlock(resolveDynamicComponent(`m-${row.type}`), {
                                modelValue: $setup.formModel[row.options.name],
                                "onUpdate:modelValue": ($event) => $setup.formModel[row.options.name] = $event,
                                "form-data": $setup.formModel,
                                item: row,
                                index: i,
                                "card-index": index2,
                                h5: true
                              }, null, 8, ["modelValue", "onUpdate:modelValue", "form-data", "item", "index", "card-index"]))
                            ]);
                          }), 128))
                        ]),
                        _: 2
                      }, 1032, ["form-data", "item", "index"]))
                    ])) : widget.type === "correlation" ? (openBlock(), createElementBlock("div", _hoisted_3$1, [
                      (openBlock(), createBlock(resolveDynamicComponent(`m-${widget.type}`), {
                        modelValue: $setup.formModel[widget.options.name],
                        "onUpdate:modelValue": ($event) => $setup.formModel[widget.options.name] = $event,
                        "form-data": $setup.formModel,
                        item: widget,
                        index: index2,
                        h5: true
                      }, createSlots({ _: 2 }, [
                        _ctx.$slots.correlation ? {
                          name: "default",
                          fn: withCtx(({ item, remove }) => [
                            renderSlot(_ctx.$slots, "correlation", {
                              item,
                              remove
                            })
                          ]),
                          key: "0"
                        } : void 0,
                        _ctx.$slots.correlationDialog ? {
                          name: "dialog",
                          fn: withCtx(({ options: options2, callback, save }) => [
                            renderSlot(_ctx.$slots, "correlationDialog", {
                              options: options2,
                              callback,
                              save
                            })
                          ]),
                          key: "1"
                        } : void 0
                      ]), 1032, ["modelValue", "onUpdate:modelValue", "form-data", "item", "index"]))
                    ])) : (openBlock(), createBlock(resolveDynamicComponent(`m-${widget.type}`), {
                      key: 2,
                      modelValue: $setup.formModel[widget.options.name],
                      "onUpdate:modelValue": ($event) => $setup.formModel[widget.options.name] = $event,
                      "form-data": $setup.formModel,
                      item: widget,
                      index: index2,
                      h5: true
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "form-data", "item", "index"]))
                  ], 64);
                }), 128))
              ]),
              _: 3
            })
          ]),
          _: 3
        }, 8, ["label-align", "input-align"])
      ]),
      _: 3
    })) : (openBlock(), createBlock(_component_el_config_provider, {
      key: 1,
      locale: $setup.locale
    }, {
      default: withCtx(() => [
        createVNode(_component_el_form, {
          ref: "widgetFormRef",
          class: normalizeClass(["ep-form-widget-list", [{ flex: $setup.flex }]]),
          model: $setup.formModel,
          "validate-on-rule-change": false,
          "hide-required-asterisk": false,
          "label-position": $setup.labelPosition,
          "label-width": $setup.labelWidth,
          size: $setup.size
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList($props.jsonObject.widgetList, (widget, index2) => {
              return openBlock(), createElementBlock("div", {
                key: index2,
                style: normalizeStyle($setup.itemStype(widget.options.width))
              }, [
                widget.type === "card" ? (openBlock(), createElementBlock("div", _hoisted_4$1, [
                  (openBlock(), createBlock(resolveDynamicComponent(`m-${widget.type}`), {
                    "form-data": $setup.formModel,
                    item: widget,
                    index: index2
                  }, {
                    default: withCtx(({ components: components2 }) => [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(components2, (row, i) => {
                        return openBlock(), createElementBlock("div", {
                          key: i,
                          style: { "width": "100%" }
                        }, [
                          (openBlock(), createBlock(resolveDynamicComponent(`m-${row.type}`), {
                            modelValue: $setup.formModel[row.options.name],
                            "onUpdate:modelValue": ($event) => $setup.formModel[row.options.name] = $event,
                            "form-data": $setup.formModel,
                            item: row,
                            index: i,
                            "card-index": index2
                          }, null, 8, ["modelValue", "onUpdate:modelValue", "form-data", "item", "index", "card-index"]))
                        ]);
                      }), 128))
                    ]),
                    _: 2
                  }, 1032, ["form-data", "item", "index"]))
                ])) : widget.type === "correlation" ? (openBlock(), createElementBlock("div", _hoisted_5$1, [
                  (openBlock(), createBlock(resolveDynamicComponent(`m-${widget.type}`), {
                    modelValue: $setup.formModel[widget.options.name],
                    "onUpdate:modelValue": ($event) => $setup.formModel[widget.options.name] = $event,
                    "form-data": $setup.formModel,
                    item: widget,
                    index: index2
                  }, createSlots({ _: 2 }, [
                    _ctx.$slots.correlation ? {
                      name: "default",
                      fn: withCtx(({ item, remove }) => [
                        renderSlot(_ctx.$slots, "correlation", {
                          item,
                          remove
                        })
                      ]),
                      key: "0"
                    } : void 0,
                    _ctx.$slots.correlationDialog ? {
                      name: "dialog",
                      fn: withCtx(({ options: options2, callback }) => [
                        renderSlot(_ctx.$slots, "correlationDialog", {
                          options: options2,
                          callback
                        })
                      ]),
                      key: "1"
                    } : void 0
                  ]), 1032, ["modelValue", "onUpdate:modelValue", "form-data", "item", "index"]))
                ])) : (openBlock(), createBlock(resolveDynamicComponent(`m-${widget.type}`), {
                  key: 2,
                  modelValue: $setup.formModel[widget.options.name],
                  "onUpdate:modelValue": ($event) => $setup.formModel[widget.options.name] = $event,
                  "form-data": $setup.formModel,
                  item: widget,
                  index: index2
                }, null, 8, ["modelValue", "onUpdate:modelValue", "form-data", "item", "index"]))
              ], 4);
            }), 128))
          ]),
          _: 3
        }, 8, ["class", "model", "label-position", "label-width", "size"])
      ]),
      _: 3
    }, 8, ["locale"]))
  ]);
}
const RenderForm = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render]]);
var freeGlobal = typeof global == "object" && global && global.Object === Object && global;
const freeGlobal$1 = freeGlobal;
var freeSelf = typeof self == "object" && self && self.Object === Object && self;
var root = freeGlobal$1 || freeSelf || Function("return this")();
const root$1 = root;
var Symbol$1 = root$1.Symbol;
const Symbol$2 = Symbol$1;
var objectProto$1 = Object.prototype;
var hasOwnProperty = objectProto$1.hasOwnProperty;
var nativeObjectToString$1 = objectProto$1.toString;
var symToStringTag$1 = Symbol$2 ? Symbol$2.toStringTag : void 0;
function getRawTag(value) {
  var isOwn = hasOwnProperty.call(value, symToStringTag$1), tag = value[symToStringTag$1];
  try {
    value[symToStringTag$1] = void 0;
    var unmasked = true;
  } catch (e) {
  }
  var result = nativeObjectToString$1.call(value);
  if (unmasked) {
    if (isOwn) {
      value[symToStringTag$1] = tag;
    } else {
      delete value[symToStringTag$1];
    }
  }
  return result;
}
var objectProto = Object.prototype;
var nativeObjectToString = objectProto.toString;
function objectToString$1(value) {
  return nativeObjectToString.call(value);
}
var nullTag = "[object Null]", undefinedTag = "[object Undefined]";
var symToStringTag = Symbol$2 ? Symbol$2.toStringTag : void 0;
function baseGetTag(value) {
  if (value == null) {
    return value === void 0 ? undefinedTag : nullTag;
  }
  return symToStringTag && symToStringTag in Object(value) ? getRawTag(value) : objectToString$1(value);
}
function isObjectLike(value) {
  return value != null && typeof value == "object";
}
var symbolTag = "[object Symbol]";
function isSymbol$1(value) {
  return typeof value == "symbol" || isObjectLike(value) && baseGetTag(value) == symbolTag;
}
var reWhitespace = /\s/;
function trimmedEndIndex(string) {
  var index2 = string.length;
  while (index2-- && reWhitespace.test(string.charAt(index2))) {
  }
  return index2;
}
var reTrimStart = /^\s+/;
function baseTrim(string) {
  return string ? string.slice(0, trimmedEndIndex(string) + 1).replace(reTrimStart, "") : string;
}
function isObject(value) {
  var type = typeof value;
  return value != null && (type == "object" || type == "function");
}
var NAN = 0 / 0;
var reIsBadHex = /^[-+]0x[0-9a-f]+$/i;
var reIsBinary = /^0b[01]+$/i;
var reIsOctal = /^0o[0-7]+$/i;
var freeParseInt = parseInt;
function toNumber(value) {
  if (typeof value == "number") {
    return value;
  }
  if (isSymbol$1(value)) {
    return NAN;
  }
  if (isObject(value)) {
    var other = typeof value.valueOf == "function" ? value.valueOf() : value;
    value = isObject(other) ? other + "" : other;
  }
  if (typeof value != "string") {
    return value === 0 ? value : +value;
  }
  value = baseTrim(value);
  var isBinary = reIsBinary.test(value);
  return isBinary || reIsOctal.test(value) ? freeParseInt(value.slice(2), isBinary ? 2 : 8) : reIsBadHex.test(value) ? NAN : +value;
}
var now = function() {
  return root$1.Date.now();
};
const now$1 = now;
var FUNC_ERROR_TEXT$1 = "Expected a function";
var nativeMax = Math.max, nativeMin = Math.min;
function debounce(func, wait, options2) {
  var lastArgs, lastThis, maxWait, result, timerId, lastCallTime, lastInvokeTime = 0, leading = false, maxing = false, trailing = true;
  if (typeof func != "function") {
    throw new TypeError(FUNC_ERROR_TEXT$1);
  }
  wait = toNumber(wait) || 0;
  if (isObject(options2)) {
    leading = !!options2.leading;
    maxing = "maxWait" in options2;
    maxWait = maxing ? nativeMax(toNumber(options2.maxWait) || 0, wait) : maxWait;
    trailing = "trailing" in options2 ? !!options2.trailing : trailing;
  }
  function invokeFunc(time) {
    var args = lastArgs, thisArg = lastThis;
    lastArgs = lastThis = void 0;
    lastInvokeTime = time;
    result = func.apply(thisArg, args);
    return result;
  }
  function leadingEdge(time) {
    lastInvokeTime = time;
    timerId = setTimeout(timerExpired, wait);
    return leading ? invokeFunc(time) : result;
  }
  function remainingWait(time) {
    var timeSinceLastCall = time - lastCallTime, timeSinceLastInvoke = time - lastInvokeTime, timeWaiting = wait - timeSinceLastCall;
    return maxing ? nativeMin(timeWaiting, maxWait - timeSinceLastInvoke) : timeWaiting;
  }
  function shouldInvoke(time) {
    var timeSinceLastCall = time - lastCallTime, timeSinceLastInvoke = time - lastInvokeTime;
    return lastCallTime === void 0 || timeSinceLastCall >= wait || timeSinceLastCall < 0 || maxing && timeSinceLastInvoke >= maxWait;
  }
  function timerExpired() {
    var time = now$1();
    if (shouldInvoke(time)) {
      return trailingEdge(time);
    }
    timerId = setTimeout(timerExpired, remainingWait(time));
  }
  function trailingEdge(time) {
    timerId = void 0;
    if (trailing && lastArgs) {
      return invokeFunc(time);
    }
    lastArgs = lastThis = void 0;
    return result;
  }
  function cancel() {
    if (timerId !== void 0) {
      clearTimeout(timerId);
    }
    lastInvokeTime = 0;
    lastArgs = lastCallTime = lastThis = timerId = void 0;
  }
  function flush() {
    return timerId === void 0 ? result : trailingEdge(now$1());
  }
  function debounced() {
    var time = now$1(), isInvoking = shouldInvoke(time);
    lastArgs = arguments;
    lastThis = this;
    lastCallTime = time;
    if (isInvoking) {
      if (timerId === void 0) {
        return leadingEdge(lastCallTime);
      }
      if (maxing) {
        clearTimeout(timerId);
        timerId = setTimeout(timerExpired, wait);
        return invokeFunc(lastCallTime);
      }
    }
    if (timerId === void 0) {
      timerId = setTimeout(timerExpired, wait);
    }
    return result;
  }
  debounced.cancel = cancel;
  debounced.flush = flush;
  return debounced;
}
var FUNC_ERROR_TEXT = "Expected a function";
function throttle(func, wait, options2) {
  var leading = true, trailing = true;
  if (typeof func != "function") {
    throw new TypeError(FUNC_ERROR_TEXT);
  }
  if (isObject(options2)) {
    leading = "leading" in options2 ? !!options2.leading : leading;
    trailing = "trailing" in options2 ? !!options2.trailing : trailing;
  }
  return debounce(func, wait, {
    "leading": leading,
    "maxWait": wait,
    "trailing": trailing
  });
}
var _a;
const isClient = typeof window !== "undefined";
const isString$1 = (val) => typeof val === "string";
const noop = () => {
};
isClient && ((_a = window == null ? void 0 : window.navigator) == null ? void 0 : _a.userAgent) && /iP(ad|hone|od)/.test(window.navigator.userAgent);
function resolveUnref(r) {
  return typeof r === "function" ? r() : unref(r);
}
function identity(arg) {
  return arg;
}
function tryOnScopeDispose(fn) {
  if (getCurrentScope()) {
    onScopeDispose(fn);
    return true;
  }
  return false;
}
function unrefElement(elRef) {
  var _a2;
  const plain = resolveUnref(elRef);
  return (_a2 = plain == null ? void 0 : plain.$el) != null ? _a2 : plain;
}
const defaultWindow = isClient ? window : void 0;
function useEventListener(...args) {
  let target;
  let events;
  let listeners;
  let options2;
  if (isString$1(args[0]) || Array.isArray(args[0])) {
    [events, listeners, options2] = args;
    target = defaultWindow;
  } else {
    [target, events, listeners, options2] = args;
  }
  if (!target)
    return noop;
  if (!Array.isArray(events))
    events = [events];
  if (!Array.isArray(listeners))
    listeners = [listeners];
  const cleanups = [];
  const cleanup = () => {
    cleanups.forEach((fn) => fn());
    cleanups.length = 0;
  };
  const register = (el, event, listener, options22) => {
    el.addEventListener(event, listener, options22);
    return () => el.removeEventListener(event, listener, options22);
  };
  const stopWatch = watch(() => [unrefElement(target), resolveUnref(options2)], ([el, options22]) => {
    cleanup();
    if (!el)
      return;
    cleanups.push(...events.flatMap((event) => {
      return listeners.map((listener) => register(el, event, listener, options22));
    }));
  }, { immediate: true, flush: "post" });
  const stop = () => {
    stopWatch();
    cleanup();
  };
  tryOnScopeDispose(stop);
  return stop;
}
const _global = typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : {};
const globalKey = "__vueuse_ssr_handlers__";
_global[globalKey] = _global[globalKey] || {};
var SwipeDirection;
(function(SwipeDirection2) {
  SwipeDirection2["UP"] = "UP";
  SwipeDirection2["RIGHT"] = "RIGHT";
  SwipeDirection2["DOWN"] = "DOWN";
  SwipeDirection2["LEFT"] = "LEFT";
  SwipeDirection2["NONE"] = "NONE";
})(SwipeDirection || (SwipeDirection = {}));
var __defProp = Object.defineProperty;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
const _TransitionPresets = {
  easeInSine: [0.12, 0, 0.39, 0],
  easeOutSine: [0.61, 1, 0.88, 1],
  easeInOutSine: [0.37, 0, 0.63, 1],
  easeInQuad: [0.11, 0, 0.5, 0],
  easeOutQuad: [0.5, 1, 0.89, 1],
  easeInOutQuad: [0.45, 0, 0.55, 1],
  easeInCubic: [0.32, 0, 0.67, 0],
  easeOutCubic: [0.33, 1, 0.68, 1],
  easeInOutCubic: [0.65, 0, 0.35, 1],
  easeInQuart: [0.5, 0, 0.75, 0],
  easeOutQuart: [0.25, 1, 0.5, 1],
  easeInOutQuart: [0.76, 0, 0.24, 1],
  easeInQuint: [0.64, 0, 0.78, 0],
  easeOutQuint: [0.22, 1, 0.36, 1],
  easeInOutQuint: [0.83, 0, 0.17, 1],
  easeInExpo: [0.7, 0, 0.84, 0],
  easeOutExpo: [0.16, 1, 0.3, 1],
  easeInOutExpo: [0.87, 0, 0.13, 1],
  easeInCirc: [0.55, 0, 1, 0.45],
  easeOutCirc: [0, 0.55, 0.45, 1],
  easeInOutCirc: [0.85, 0, 0.15, 1],
  easeInBack: [0.36, 0, 0.66, -0.56],
  easeOutBack: [0.34, 1.56, 0.64, 1],
  easeInOutBack: [0.68, -0.6, 0.32, 1.6]
};
__spreadValues({
  linear: identity
}, _TransitionPresets);
const index_vue_vue_type_style_index_0_scoped_dbe26efb_lang = "";
const _withScopeId = (n) => (pushScopeId("data-v-dbe26efb"), n = n(), popScopeId(), n);
const _hoisted_1 = { class: "el-image-viewer__btn el-image-viewer__actions" };
const _hoisted_2 = { class: "el-image-viewer__actions__inner" };
const _hoisted_3 = /* @__PURE__ */ _withScopeId(() => /* @__PURE__ */ createElementVNode("i", { class: "el-image-viewer__actions__divider" }, null, -1));
const _hoisted_4 = /* @__PURE__ */ _withScopeId(() => /* @__PURE__ */ createElementVNode("i", { class: "el-image-viewer__actions__divider" }, null, -1));
const _hoisted_5 = { class: "el-image-viewer__canvas" };
const _hoisted_6 = ["src"];
const _sfc_main = {
  __name: "index",
  props: {
    /** 用于预览的图片链接列表 */
    urlList: {
      type: Array,
      default: () => []
    },
    /** 预览时遮罩层的 z-index */
    zIndex: {
      type: Number,
      default: null
    },
    /** 初始预览图像索引，小于 url-list 的长度 */
    initialIndex: {
      type: Number,
      default: 0
    },
    /** 是否可以无限循环预览 */
    infinite: {
      type: Boolean,
      default: true
    },
    /** 是否可以通过点击遮罩层关闭 */
    hideOnClickModal: {
      type: Boolean,
      default: false
    },
    /** image-viewer 是否插入至 body 元素上 */
    teleported: {
      type: Boolean,
      default: false
    },
    /** 是否可以通过按下 ESC 关闭 Image Viewer */
    closeOnPressEscape: {
      type: Boolean,
      default: true
    },
    zoomRate: {
      type: Number,
      default: 1.2
    }
  },
  emits: ["close", "switch"],
  setup(__props, { emit: __emit }) {
    const props2 = __props;
    const emit = __emit;
    const scopeEventListener = effectScope();
    const isSingle = computed(() => {
      const { urlList } = props2;
      return urlList.length <= 1;
    });
    const modes = {
      CONTAIN: {
        name: "contain"
      },
      ORIGINAL: {
        name: "original"
      }
    };
    const EVENT_CODE = {
      tab: "Tab",
      enter: "Enter",
      space: "Space",
      left: "ArrowLeft",
      // 37
      up: "ArrowUp",
      // 38
      right: "ArrowRight",
      // 39
      down: "ArrowDown",
      // 40
      esc: "Escape",
      delete: "Delete",
      backspace: "Backspace",
      numpadEnter: "NumpadEnter",
      pageUp: "PageUp",
      pageDown: "PageDown",
      home: "Home",
      end: "End"
    };
    const wrapper = ref();
    const imgRefs = ref([]);
    const loading = ref(true);
    const activeIndex = ref(props2.initialIndex);
    const mode = shallowRef(modes.CONTAIN);
    const transform = ref({
      scale: 1,
      deg: 0,
      offsetX: 0,
      offsetY: 0,
      enableTransition: false
    });
    const isFirst = computed(() => {
      return activeIndex.value === 0;
    });
    const isLast = computed(() => {
      return activeIndex.value === props2.urlList.length - 1;
    });
    const currentImg = computed(() => {
      return props2.urlList[activeIndex.value];
    });
    const imgStyle = computed(() => {
      const { scale, deg, offsetX, offsetY, enableTransition } = transform.value;
      let translateX = offsetX / scale;
      let translateY = offsetY / scale;
      switch (deg % 360) {
        case 90:
        case -270:
          [translateX, translateY] = [translateY, -translateX];
          break;
        case 180:
        case -180:
          [translateX, translateY] = [-translateX, -translateY];
          break;
        case 270:
        case -90:
          [translateX, translateY] = [-translateY, translateX];
          break;
      }
      const style = {
        transform: `scale(${scale}) rotate(${deg}deg) translate(${translateX}px, ${translateY}px)`,
        transition: enableTransition ? "transform .3s" : ""
      };
      if (mode.value.name === modes.CONTAIN.name) {
        style.maxWidth = style.maxHeight = "100%";
      }
      return style;
    });
    const computedZIndex = computed(() => {
      return typeof props2.zIndex === "number" ? props2.zIndex : 9999;
    });
    function hide() {
      unregisterEventListener();
      emit("close");
    }
    function registerEventListener() {
      const keydownHandler = throttle((e) => {
        switch (e.code) {
          case EVENT_CODE.esc:
            props2.closeOnPressEscape && hide();
            break;
          case EVENT_CODE.space:
            toggleMode();
            break;
          case EVENT_CODE.left:
            prev();
            break;
          case EVENT_CODE.up:
            handleActions("zoomIn");
            break;
          case EVENT_CODE.right:
            next();
            break;
          case EVENT_CODE.down:
            handleActions("zoomOut");
            break;
        }
      });
      const mousewheelHandler = throttle((e) => {
        const delta = e.deltaY || e.deltaX;
        handleActions(delta < 0 ? "zoomIn" : "zoomOut", {
          zoomRate: props2.zoomRate,
          enableTransition: false
        });
      });
      scopeEventListener.run(() => {
        useEventListener(document, "keydown", keydownHandler);
        useEventListener(document, "wheel", mousewheelHandler);
      });
    }
    function unregisterEventListener() {
      scopeEventListener.stop();
    }
    function handleImgLoad() {
      loading.value = false;
    }
    function handleImgError(e) {
      loading.value = false;
      e.target.alt = "图片加载失败..";
    }
    function handleMouseDown(e) {
      if (loading.value || e.button !== 0 || !wrapper.value)
        return;
      transform.value.enableTransition = false;
      const { offsetX, offsetY } = transform.value;
      const startX = e.pageX;
      const startY = e.pageY;
      const dragHandler = throttle((ev) => {
        transform.value = {
          ...transform.value,
          offsetX: offsetX + ev.pageX - startX,
          offsetY: offsetY + ev.pageY - startY
        };
      });
      const removeMousemove = useEventListener(document, "mousemove", dragHandler);
      useEventListener(document, "mouseup", () => {
        removeMousemove();
      });
      e.preventDefault();
    }
    function reset() {
      transform.value = {
        scale: 1,
        deg: 0,
        offsetX: 0,
        offsetY: 0,
        enableTransition: false
      };
    }
    function toggleMode() {
      if (loading.value)
        return;
      const modeNames = Object.keys(modes);
      const modeValues = Object.values(modes);
      const currentMode = mode.value.name;
      const index2 = modeValues.findIndex((i) => i.name === currentMode);
      const nextIndex = (index2 + 1) % modeNames.length;
      mode.value = modes[modeNames[nextIndex]];
      reset();
    }
    function setActiveItem(index2) {
      const len = props2.urlList.length;
      activeIndex.value = (index2 + len) % len;
    }
    function prev() {
      if (isFirst.value && !props2.infinite)
        return;
      setActiveItem(activeIndex.value - 1);
    }
    function next() {
      if (isLast.value && !props2.infinite)
        return;
      setActiveItem(activeIndex.value + 1);
    }
    function handleActions(action, options2 = {}) {
      if (loading.value)
        return;
      const { zoomRate, rotateDeg, enableTransition } = {
        zoomRate: props2.zoomRate,
        rotateDeg: 90,
        enableTransition: true,
        ...options2
      };
      switch (action) {
        case "zoomOut":
          if (transform.value.scale > 0.2) {
            transform.value.scale = Number.parseFloat(
              (transform.value.scale / zoomRate).toFixed(3)
            );
          }
          break;
        case "zoomIn":
          if (transform.value.scale < 7) {
            transform.value.scale = Number.parseFloat(
              (transform.value.scale * zoomRate).toFixed(3)
            );
          }
          break;
        case "clockwise":
          transform.value.deg += rotateDeg;
          break;
        case "anticlockwise":
          transform.value.deg -= rotateDeg;
          break;
        case "download":
          downloadByBlob(currentImg.value, "download");
          break;
      }
      transform.value.enableTransition = enableTransition;
    }
    watch(currentImg, () => {
      nextTick(() => {
        const $img = imgRefs.value[0];
        if (!($img == null ? void 0 : $img.complete)) {
          loading.value = true;
        }
      });
    });
    watch(activeIndex, (val) => {
      reset();
      emit("switch", val);
    });
    onMounted(() => {
      var _a2, _b;
      registerEventListener();
      (_b = (_a2 = wrapper.value) == null ? void 0 : _a2.focus) == null ? void 0 : _b.call(_a2);
    });
    return (_ctx, _cache) => {
      const _component_Close = resolveComponent("Close");
      const _component_el_icon = resolveComponent("el-icon");
      const _component_ArrowLeft = resolveComponent("ArrowLeft");
      const _component_ArrowRight = resolveComponent("ArrowRight");
      const _component_ZoomOut = resolveComponent("ZoomOut");
      const _component_ZoomIn = resolveComponent("ZoomIn");
      const _component_FullScreen = resolveComponent("FullScreen");
      const _component_ScaleToOriginal = resolveComponent("ScaleToOriginal");
      const _component_Download = resolveComponent("Download");
      const _component_RefreshLeft = resolveComponent("RefreshLeft");
      const _component_RefreshRight = resolveComponent("RefreshRight");
      return openBlock(), createBlock(Teleport, {
        to: "body",
        disabled: !__props.teleported
      }, [
        createVNode(Transition, {
          name: "viewer-fade",
          appear: ""
        }, {
          default: withCtx(() => [
            createElementVNode("div", {
              ref_key: "wrapper",
              ref: wrapper,
              tabindex: -1,
              class: "el-image-viewer__wrapper",
              style: normalizeStyle({ zIndex: computedZIndex.value })
            }, [
              createElementVNode("div", {
                class: "el-image-viewer__mask",
                onClick: _cache[0] || (_cache[0] = withModifiers(($event) => __props.hideOnClickModal && hide(), ["self"]))
              }),
              createElementVNode("span", {
                class: "el-image-viewer__btn el-image-viewer__close",
                onClick: hide
              }, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(_component_Close)
                  ]),
                  _: 1
                })
              ]),
              !isSingle.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                createElementVNode("span", {
                  class: normalizeClass([
                    "el-image-viewer__btn",
                    "el-image-viewer__prev",
                    { "el-image-viewer__disabled": !__props.infinite && isFirst.value }
                  ]),
                  onClick: prev
                }, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(_component_ArrowLeft)
                    ]),
                    _: 1
                  })
                ], 2),
                createElementVNode("span", {
                  class: normalizeClass([
                    "el-image-viewer__btn",
                    "el-image-viewer__next",
                    { "el-image-viewer__disabled": !__props.infinite && isLast.value }
                  ]),
                  onClick: next
                }, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(_component_ArrowRight)
                    ]),
                    _: 1
                  })
                ], 2)
              ], 64)) : createCommentVNode("", true),
              createElementVNode("div", _hoisted_1, [
                createElementVNode("div", _hoisted_2, [
                  createVNode(_component_el_icon, {
                    onClick: _cache[1] || (_cache[1] = ($event) => handleActions("zoomOut"))
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_ZoomOut)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_icon, {
                    onClick: _cache[2] || (_cache[2] = ($event) => handleActions("zoomIn"))
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_ZoomIn)
                    ]),
                    _: 1
                  }),
                  _hoisted_3,
                  createVNode(_component_el_icon, { onClick: toggleMode }, {
                    default: withCtx(() => [
                      withDirectives(createVNode(_component_FullScreen, null, null, 512), [
                        [vShow, mode.value.name === "contain"]
                      ]),
                      withDirectives(createVNode(_component_ScaleToOriginal, null, null, 512), [
                        [vShow, mode.value.name === "original"]
                      ])
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_icon, {
                    onClick: _cache[3] || (_cache[3] = ($event) => handleActions("download"))
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_Download)
                    ]),
                    _: 1
                  }),
                  _hoisted_4,
                  createVNode(_component_el_icon, {
                    onClick: _cache[4] || (_cache[4] = ($event) => handleActions("anticlockwise"))
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_RefreshLeft)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_icon, {
                    onClick: _cache[5] || (_cache[5] = ($event) => handleActions("clockwise"))
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_RefreshRight)
                    ]),
                    _: 1
                  })
                ])
              ]),
              createElementVNode("div", _hoisted_5, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(__props.urlList, (url, i) => {
                  return withDirectives((openBlock(), createElementBlock("img", {
                    ref_for: true,
                    ref: (el) => imgRefs.value[i] = el,
                    key: url,
                    src: url,
                    style: normalizeStyle(imgStyle.value),
                    class: "el-image-viewer__img",
                    onLoad: handleImgLoad,
                    onError: handleImgError,
                    onMousedown: handleMouseDown
                  }, null, 44, _hoisted_6)), [
                    [vShow, i === activeIndex.value]
                  ]);
                }), 128))
              ])
            ], 4)
          ]),
          _: 1
        })
      ], 8, ["disabled"]);
    };
  }
};
const ImageViewer = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-dbe26efb"]]);
const components = [
  { name: "CodeEditor", component: CodeEditor },
  { name: "EpFormMaking", component: Designer },
  { name: "DetailForm", component: DetailForm },
  { name: "ImageViewer", component: ImageViewer },
  { name: "RenderForm", component: RenderForm },
  { name: "SettingPanel", component: SettingPanel },
  { name: "SvgIcon", component: SvgIcon },
  { name: "WidgetForm", component: WidgetForm },
  { name: "WidgetFormItem", component: WidgetFormItem },
  { name: "WidgetPanel", component: WidgetPanel }
];
const components$1 = (App) => {
  components.forEach((m) => {
    App.component(m.name, m.component);
  });
};
const duration = 2500;
function useMessage() {
  const message = (message2, type, onClose) => {
    return ElMessage({
      message: message2,
      type,
      showClose: true,
      duration,
      onClose
    });
  };
  const success = (msg, onClose) => {
    return message(msg, "success", onClose);
  };
  const warning = (msg, onClose) => {
    return message(msg, "warning", onClose);
  };
  const error = (msg, onClose) => {
    return message(msg, "error", onClose);
  };
  const confirm = (msg, title, options2) => {
    return ElMessageBox.confirm(
      msg,
      title || "警告",
      Object.assign(
        {
          confirmButtonText: "确认",
          cancelButtonText: "取消",
          type: "warning"
        },
        options2
      )
    );
  };
  return { success, warning, error, confirm };
}
var commonjsGlobal = typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : {};
function getDefaultExportFromCjs(x) {
  return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, "default") ? x["default"] : x;
}
function getAugmentedNamespace(n) {
  if (n.__esModule)
    return n;
  var f = n.default;
  if (typeof f == "function") {
    var a = function a2() {
      if (this instanceof a2) {
        return Reflect.construct(f, arguments, this.constructor);
      }
      return f.apply(this, arguments);
    };
    a.prototype = f.prototype;
  } else
    a = {};
  Object.defineProperty(a, "__esModule", { value: true });
  Object.keys(n).forEach(function(k) {
    var d = Object.getOwnPropertyDescriptor(n, k);
    Object.defineProperty(a, k, d.get ? d : {
      enumerable: true,
      get: function() {
        return n[k];
      }
    });
  });
  return a;
}
var combineURLs = function combineURLs2(baseURL, relativeURL) {
  return relativeURL ? baseURL.replace(/\/+$/, "") + "/" + relativeURL.replace(/^\/+/, "") : baseURL;
};
const combineURLs$1 = /* @__PURE__ */ getDefaultExportFromCjs(combineURLs);
var shams = function hasSymbols() {
  if (typeof Symbol !== "function" || typeof Object.getOwnPropertySymbols !== "function") {
    return false;
  }
  if (typeof Symbol.iterator === "symbol") {
    return true;
  }
  var obj = {};
  var sym = Symbol("test");
  var symObj = Object(sym);
  if (typeof sym === "string") {
    return false;
  }
  if (Object.prototype.toString.call(sym) !== "[object Symbol]") {
    return false;
  }
  if (Object.prototype.toString.call(symObj) !== "[object Symbol]") {
    return false;
  }
  var symVal = 42;
  obj[sym] = symVal;
  for (sym in obj) {
    return false;
  }
  if (typeof Object.keys === "function" && Object.keys(obj).length !== 0) {
    return false;
  }
  if (typeof Object.getOwnPropertyNames === "function" && Object.getOwnPropertyNames(obj).length !== 0) {
    return false;
  }
  var syms = Object.getOwnPropertySymbols(obj);
  if (syms.length !== 1 || syms[0] !== sym) {
    return false;
  }
  if (!Object.prototype.propertyIsEnumerable.call(obj, sym)) {
    return false;
  }
  if (typeof Object.getOwnPropertyDescriptor === "function") {
    var descriptor = Object.getOwnPropertyDescriptor(obj, sym);
    if (descriptor.value !== symVal || descriptor.enumerable !== true) {
      return false;
    }
  }
  return true;
};
var origSymbol = typeof Symbol !== "undefined" && Symbol;
var hasSymbolSham = shams;
var hasSymbols$1 = function hasNativeSymbols() {
  if (typeof origSymbol !== "function") {
    return false;
  }
  if (typeof Symbol !== "function") {
    return false;
  }
  if (typeof origSymbol("foo") !== "symbol") {
    return false;
  }
  if (typeof Symbol("bar") !== "symbol") {
    return false;
  }
  return hasSymbolSham();
};
var test = {
  foo: {}
};
var $Object = Object;
var hasProto$1 = function hasProto() {
  return { __proto__: test }.foo === test.foo && !({ __proto__: null } instanceof $Object);
};
var ERROR_MESSAGE = "Function.prototype.bind called on incompatible ";
var toStr$1 = Object.prototype.toString;
var max = Math.max;
var funcType = "[object Function]";
var concatty = function concatty2(a, b) {
  var arr = [];
  for (var i = 0; i < a.length; i += 1) {
    arr[i] = a[i];
  }
  for (var j = 0; j < b.length; j += 1) {
    arr[j + a.length] = b[j];
  }
  return arr;
};
var slicy = function slicy2(arrLike, offset) {
  var arr = [];
  for (var i = offset || 0, j = 0; i < arrLike.length; i += 1, j += 1) {
    arr[j] = arrLike[i];
  }
  return arr;
};
var joiny = function(arr, joiner) {
  var str = "";
  for (var i = 0; i < arr.length; i += 1) {
    str += arr[i];
    if (i + 1 < arr.length) {
      str += joiner;
    }
  }
  return str;
};
var implementation$1 = function bind(that) {
  var target = this;
  if (typeof target !== "function" || toStr$1.apply(target) !== funcType) {
    throw new TypeError(ERROR_MESSAGE + target);
  }
  var args = slicy(arguments, 1);
  var bound;
  var binder = function() {
    if (this instanceof bound) {
      var result = target.apply(
        this,
        concatty(args, arguments)
      );
      if (Object(result) === result) {
        return result;
      }
      return this;
    }
    return target.apply(
      that,
      concatty(args, arguments)
    );
  };
  var boundLength = max(0, target.length - args.length);
  var boundArgs = [];
  for (var i = 0; i < boundLength; i++) {
    boundArgs[i] = "$" + i;
  }
  bound = Function("binder", "return function (" + joiny(boundArgs, ",") + "){ return binder.apply(this,arguments); }")(binder);
  if (target.prototype) {
    var Empty = function Empty2() {
    };
    Empty.prototype = target.prototype;
    bound.prototype = new Empty();
    Empty.prototype = null;
  }
  return bound;
};
var implementation = implementation$1;
var functionBind = Function.prototype.bind || implementation;
var call = Function.prototype.call;
var $hasOwn = Object.prototype.hasOwnProperty;
var bind$1 = functionBind;
var hasown = bind$1.call(call, $hasOwn);
var undefined$1;
var $SyntaxError$1 = SyntaxError;
var $Function = Function;
var $TypeError$3 = TypeError;
var getEvalledConstructor = function(expressionSyntax) {
  try {
    return $Function('"use strict"; return (' + expressionSyntax + ").constructor;")();
  } catch (e) {
  }
};
var $gOPD$1 = Object.getOwnPropertyDescriptor;
if ($gOPD$1) {
  try {
    $gOPD$1({}, "");
  } catch (e) {
    $gOPD$1 = null;
  }
}
var throwTypeError = function() {
  throw new $TypeError$3();
};
var ThrowTypeError = $gOPD$1 ? function() {
  try {
    arguments.callee;
    return throwTypeError;
  } catch (calleeThrows) {
    try {
      return $gOPD$1(arguments, "callee").get;
    } catch (gOPDthrows) {
      return throwTypeError;
    }
  }
}() : throwTypeError;
var hasSymbols2 = hasSymbols$1();
var hasProto2 = hasProto$1();
var getProto = Object.getPrototypeOf || (hasProto2 ? function(x) {
  return x.__proto__;
} : null);
var needsEval = {};
var TypedArray = typeof Uint8Array === "undefined" || !getProto ? undefined$1 : getProto(Uint8Array);
var INTRINSICS = {
  "%AggregateError%": typeof AggregateError === "undefined" ? undefined$1 : AggregateError,
  "%Array%": Array,
  "%ArrayBuffer%": typeof ArrayBuffer === "undefined" ? undefined$1 : ArrayBuffer,
  "%ArrayIteratorPrototype%": hasSymbols2 && getProto ? getProto([][Symbol.iterator]()) : undefined$1,
  "%AsyncFromSyncIteratorPrototype%": undefined$1,
  "%AsyncFunction%": needsEval,
  "%AsyncGenerator%": needsEval,
  "%AsyncGeneratorFunction%": needsEval,
  "%AsyncIteratorPrototype%": needsEval,
  "%Atomics%": typeof Atomics === "undefined" ? undefined$1 : Atomics,
  "%BigInt%": typeof BigInt === "undefined" ? undefined$1 : BigInt,
  "%BigInt64Array%": typeof BigInt64Array === "undefined" ? undefined$1 : BigInt64Array,
  "%BigUint64Array%": typeof BigUint64Array === "undefined" ? undefined$1 : BigUint64Array,
  "%Boolean%": Boolean,
  "%DataView%": typeof DataView === "undefined" ? undefined$1 : DataView,
  "%Date%": Date,
  "%decodeURI%": decodeURI,
  "%decodeURIComponent%": decodeURIComponent,
  "%encodeURI%": encodeURI,
  "%encodeURIComponent%": encodeURIComponent,
  "%Error%": Error,
  "%eval%": eval,
  // eslint-disable-line no-eval
  "%EvalError%": EvalError,
  "%Float32Array%": typeof Float32Array === "undefined" ? undefined$1 : Float32Array,
  "%Float64Array%": typeof Float64Array === "undefined" ? undefined$1 : Float64Array,
  "%FinalizationRegistry%": typeof FinalizationRegistry === "undefined" ? undefined$1 : FinalizationRegistry,
  "%Function%": $Function,
  "%GeneratorFunction%": needsEval,
  "%Int8Array%": typeof Int8Array === "undefined" ? undefined$1 : Int8Array,
  "%Int16Array%": typeof Int16Array === "undefined" ? undefined$1 : Int16Array,
  "%Int32Array%": typeof Int32Array === "undefined" ? undefined$1 : Int32Array,
  "%isFinite%": isFinite,
  "%isNaN%": isNaN,
  "%IteratorPrototype%": hasSymbols2 && getProto ? getProto(getProto([][Symbol.iterator]())) : undefined$1,
  "%JSON%": typeof JSON === "object" ? JSON : undefined$1,
  "%Map%": typeof Map === "undefined" ? undefined$1 : Map,
  "%MapIteratorPrototype%": typeof Map === "undefined" || !hasSymbols2 || !getProto ? undefined$1 : getProto((/* @__PURE__ */ new Map())[Symbol.iterator]()),
  "%Math%": Math,
  "%Number%": Number,
  "%Object%": Object,
  "%parseFloat%": parseFloat,
  "%parseInt%": parseInt,
  "%Promise%": typeof Promise === "undefined" ? undefined$1 : Promise,
  "%Proxy%": typeof Proxy === "undefined" ? undefined$1 : Proxy,
  "%RangeError%": RangeError,
  "%ReferenceError%": ReferenceError,
  "%Reflect%": typeof Reflect === "undefined" ? undefined$1 : Reflect,
  "%RegExp%": RegExp,
  "%Set%": typeof Set === "undefined" ? undefined$1 : Set,
  "%SetIteratorPrototype%": typeof Set === "undefined" || !hasSymbols2 || !getProto ? undefined$1 : getProto((/* @__PURE__ */ new Set())[Symbol.iterator]()),
  "%SharedArrayBuffer%": typeof SharedArrayBuffer === "undefined" ? undefined$1 : SharedArrayBuffer,
  "%String%": String,
  "%StringIteratorPrototype%": hasSymbols2 && getProto ? getProto(""[Symbol.iterator]()) : undefined$1,
  "%Symbol%": hasSymbols2 ? Symbol : undefined$1,
  "%SyntaxError%": $SyntaxError$1,
  "%ThrowTypeError%": ThrowTypeError,
  "%TypedArray%": TypedArray,
  "%TypeError%": $TypeError$3,
  "%Uint8Array%": typeof Uint8Array === "undefined" ? undefined$1 : Uint8Array,
  "%Uint8ClampedArray%": typeof Uint8ClampedArray === "undefined" ? undefined$1 : Uint8ClampedArray,
  "%Uint16Array%": typeof Uint16Array === "undefined" ? undefined$1 : Uint16Array,
  "%Uint32Array%": typeof Uint32Array === "undefined" ? undefined$1 : Uint32Array,
  "%URIError%": URIError,
  "%WeakMap%": typeof WeakMap === "undefined" ? undefined$1 : WeakMap,
  "%WeakRef%": typeof WeakRef === "undefined" ? undefined$1 : WeakRef,
  "%WeakSet%": typeof WeakSet === "undefined" ? undefined$1 : WeakSet
};
if (getProto) {
  try {
    null.error;
  } catch (e) {
    var errorProto = getProto(getProto(e));
    INTRINSICS["%Error.prototype%"] = errorProto;
  }
}
var doEval = function doEval2(name) {
  var value;
  if (name === "%AsyncFunction%") {
    value = getEvalledConstructor("async function () {}");
  } else if (name === "%GeneratorFunction%") {
    value = getEvalledConstructor("function* () {}");
  } else if (name === "%AsyncGeneratorFunction%") {
    value = getEvalledConstructor("async function* () {}");
  } else if (name === "%AsyncGenerator%") {
    var fn = doEval2("%AsyncGeneratorFunction%");
    if (fn) {
      value = fn.prototype;
    }
  } else if (name === "%AsyncIteratorPrototype%") {
    var gen = doEval2("%AsyncGenerator%");
    if (gen && getProto) {
      value = getProto(gen.prototype);
    }
  }
  INTRINSICS[name] = value;
  return value;
};
var LEGACY_ALIASES = {
  "%ArrayBufferPrototype%": ["ArrayBuffer", "prototype"],
  "%ArrayPrototype%": ["Array", "prototype"],
  "%ArrayProto_entries%": ["Array", "prototype", "entries"],
  "%ArrayProto_forEach%": ["Array", "prototype", "forEach"],
  "%ArrayProto_keys%": ["Array", "prototype", "keys"],
  "%ArrayProto_values%": ["Array", "prototype", "values"],
  "%AsyncFunctionPrototype%": ["AsyncFunction", "prototype"],
  "%AsyncGenerator%": ["AsyncGeneratorFunction", "prototype"],
  "%AsyncGeneratorPrototype%": ["AsyncGeneratorFunction", "prototype", "prototype"],
  "%BooleanPrototype%": ["Boolean", "prototype"],
  "%DataViewPrototype%": ["DataView", "prototype"],
  "%DatePrototype%": ["Date", "prototype"],
  "%ErrorPrototype%": ["Error", "prototype"],
  "%EvalErrorPrototype%": ["EvalError", "prototype"],
  "%Float32ArrayPrototype%": ["Float32Array", "prototype"],
  "%Float64ArrayPrototype%": ["Float64Array", "prototype"],
  "%FunctionPrototype%": ["Function", "prototype"],
  "%Generator%": ["GeneratorFunction", "prototype"],
  "%GeneratorPrototype%": ["GeneratorFunction", "prototype", "prototype"],
  "%Int8ArrayPrototype%": ["Int8Array", "prototype"],
  "%Int16ArrayPrototype%": ["Int16Array", "prototype"],
  "%Int32ArrayPrototype%": ["Int32Array", "prototype"],
  "%JSONParse%": ["JSON", "parse"],
  "%JSONStringify%": ["JSON", "stringify"],
  "%MapPrototype%": ["Map", "prototype"],
  "%NumberPrototype%": ["Number", "prototype"],
  "%ObjectPrototype%": ["Object", "prototype"],
  "%ObjProto_toString%": ["Object", "prototype", "toString"],
  "%ObjProto_valueOf%": ["Object", "prototype", "valueOf"],
  "%PromisePrototype%": ["Promise", "prototype"],
  "%PromiseProto_then%": ["Promise", "prototype", "then"],
  "%Promise_all%": ["Promise", "all"],
  "%Promise_reject%": ["Promise", "reject"],
  "%Promise_resolve%": ["Promise", "resolve"],
  "%RangeErrorPrototype%": ["RangeError", "prototype"],
  "%ReferenceErrorPrototype%": ["ReferenceError", "prototype"],
  "%RegExpPrototype%": ["RegExp", "prototype"],
  "%SetPrototype%": ["Set", "prototype"],
  "%SharedArrayBufferPrototype%": ["SharedArrayBuffer", "prototype"],
  "%StringPrototype%": ["String", "prototype"],
  "%SymbolPrototype%": ["Symbol", "prototype"],
  "%SyntaxErrorPrototype%": ["SyntaxError", "prototype"],
  "%TypedArrayPrototype%": ["TypedArray", "prototype"],
  "%TypeErrorPrototype%": ["TypeError", "prototype"],
  "%Uint8ArrayPrototype%": ["Uint8Array", "prototype"],
  "%Uint8ClampedArrayPrototype%": ["Uint8ClampedArray", "prototype"],
  "%Uint16ArrayPrototype%": ["Uint16Array", "prototype"],
  "%Uint32ArrayPrototype%": ["Uint32Array", "prototype"],
  "%URIErrorPrototype%": ["URIError", "prototype"],
  "%WeakMapPrototype%": ["WeakMap", "prototype"],
  "%WeakSetPrototype%": ["WeakSet", "prototype"]
};
var bind2 = functionBind;
var hasOwn$1 = hasown;
var $concat$1 = bind2.call(Function.call, Array.prototype.concat);
var $spliceApply = bind2.call(Function.apply, Array.prototype.splice);
var $replace$1 = bind2.call(Function.call, String.prototype.replace);
var $strSlice = bind2.call(Function.call, String.prototype.slice);
var $exec = bind2.call(Function.call, RegExp.prototype.exec);
var rePropName = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g;
var reEscapeChar = /\\(\\)?/g;
var stringToPath = function stringToPath2(string) {
  var first = $strSlice(string, 0, 1);
  var last = $strSlice(string, -1);
  if (first === "%" && last !== "%") {
    throw new $SyntaxError$1("invalid intrinsic syntax, expected closing `%`");
  } else if (last === "%" && first !== "%") {
    throw new $SyntaxError$1("invalid intrinsic syntax, expected opening `%`");
  }
  var result = [];
  $replace$1(string, rePropName, function(match, number, quote2, subString) {
    result[result.length] = quote2 ? $replace$1(subString, reEscapeChar, "$1") : number || match;
  });
  return result;
};
var getBaseIntrinsic = function getBaseIntrinsic2(name, allowMissing) {
  var intrinsicName = name;
  var alias;
  if (hasOwn$1(LEGACY_ALIASES, intrinsicName)) {
    alias = LEGACY_ALIASES[intrinsicName];
    intrinsicName = "%" + alias[0] + "%";
  }
  if (hasOwn$1(INTRINSICS, intrinsicName)) {
    var value = INTRINSICS[intrinsicName];
    if (value === needsEval) {
      value = doEval(intrinsicName);
    }
    if (typeof value === "undefined" && !allowMissing) {
      throw new $TypeError$3("intrinsic " + name + " exists, but is not available. Please file an issue!");
    }
    return {
      alias,
      name: intrinsicName,
      value
    };
  }
  throw new $SyntaxError$1("intrinsic " + name + " does not exist!");
};
var getIntrinsic = function GetIntrinsic(name, allowMissing) {
  if (typeof name !== "string" || name.length === 0) {
    throw new $TypeError$3("intrinsic name must be a non-empty string");
  }
  if (arguments.length > 1 && typeof allowMissing !== "boolean") {
    throw new $TypeError$3('"allowMissing" argument must be a boolean');
  }
  if ($exec(/^%?[^%]*%?$/, name) === null) {
    throw new $SyntaxError$1("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
  }
  var parts = stringToPath(name);
  var intrinsicBaseName = parts.length > 0 ? parts[0] : "";
  var intrinsic = getBaseIntrinsic("%" + intrinsicBaseName + "%", allowMissing);
  var intrinsicRealName = intrinsic.name;
  var value = intrinsic.value;
  var skipFurtherCaching = false;
  var alias = intrinsic.alias;
  if (alias) {
    intrinsicBaseName = alias[0];
    $spliceApply(parts, $concat$1([0, 1], alias));
  }
  for (var i = 1, isOwn = true; i < parts.length; i += 1) {
    var part = parts[i];
    var first = $strSlice(part, 0, 1);
    var last = $strSlice(part, -1);
    if ((first === '"' || first === "'" || first === "`" || (last === '"' || last === "'" || last === "`")) && first !== last) {
      throw new $SyntaxError$1("property names with quotes must have matching quotes");
    }
    if (part === "constructor" || !isOwn) {
      skipFurtherCaching = true;
    }
    intrinsicBaseName += "." + part;
    intrinsicRealName = "%" + intrinsicBaseName + "%";
    if (hasOwn$1(INTRINSICS, intrinsicRealName)) {
      value = INTRINSICS[intrinsicRealName];
    } else if (value != null) {
      if (!(part in value)) {
        if (!allowMissing) {
          throw new $TypeError$3("base intrinsic for " + name + " exists, but the property is not available.");
        }
        return void 0;
      }
      if ($gOPD$1 && i + 1 >= parts.length) {
        var desc = $gOPD$1(value, part);
        isOwn = !!desc;
        if (isOwn && "get" in desc && !("originalValue" in desc.get)) {
          value = desc.get;
        } else {
          value = value[part];
        }
      } else {
        isOwn = hasOwn$1(value, part);
        value = value[part];
      }
      if (isOwn && !skipFurtherCaching) {
        INTRINSICS[intrinsicRealName] = value;
      }
    }
  }
  return value;
};
var callBind$1 = { exports: {} };
var GetIntrinsic$5 = getIntrinsic;
var $defineProperty$1 = GetIntrinsic$5("%Object.defineProperty%", true);
var hasPropertyDescriptors$1 = function hasPropertyDescriptors() {
  if ($defineProperty$1) {
    try {
      $defineProperty$1({}, "a", { value: 1 });
      return true;
    } catch (e) {
      return false;
    }
  }
  return false;
};
hasPropertyDescriptors$1.hasArrayLengthDefineBug = function hasArrayLengthDefineBug() {
  if (!hasPropertyDescriptors$1()) {
    return null;
  }
  try {
    return $defineProperty$1([], "length", { value: 1 }).length !== 1;
  } catch (e) {
    return true;
  }
};
var hasPropertyDescriptors_1 = hasPropertyDescriptors$1;
var GetIntrinsic$4 = getIntrinsic;
var $gOPD = GetIntrinsic$4("%Object.getOwnPropertyDescriptor%", true);
if ($gOPD) {
  try {
    $gOPD([], "length");
  } catch (e) {
    $gOPD = null;
  }
}
var gopd$1 = $gOPD;
var hasPropertyDescriptors2 = hasPropertyDescriptors_1();
var GetIntrinsic$3 = getIntrinsic;
var $defineProperty = hasPropertyDescriptors2 && GetIntrinsic$3("%Object.defineProperty%", true);
if ($defineProperty) {
  try {
    $defineProperty({}, "a", { value: 1 });
  } catch (e) {
    $defineProperty = false;
  }
}
var $SyntaxError = GetIntrinsic$3("%SyntaxError%");
var $TypeError$2 = GetIntrinsic$3("%TypeError%");
var gopd = gopd$1;
var defineDataProperty = function defineDataProperty2(obj, property, value) {
  if (!obj || typeof obj !== "object" && typeof obj !== "function") {
    throw new $TypeError$2("`obj` must be an object or a function`");
  }
  if (typeof property !== "string" && typeof property !== "symbol") {
    throw new $TypeError$2("`property` must be a string or a symbol`");
  }
  if (arguments.length > 3 && typeof arguments[3] !== "boolean" && arguments[3] !== null) {
    throw new $TypeError$2("`nonEnumerable`, if provided, must be a boolean or null");
  }
  if (arguments.length > 4 && typeof arguments[4] !== "boolean" && arguments[4] !== null) {
    throw new $TypeError$2("`nonWritable`, if provided, must be a boolean or null");
  }
  if (arguments.length > 5 && typeof arguments[5] !== "boolean" && arguments[5] !== null) {
    throw new $TypeError$2("`nonConfigurable`, if provided, must be a boolean or null");
  }
  if (arguments.length > 6 && typeof arguments[6] !== "boolean") {
    throw new $TypeError$2("`loose`, if provided, must be a boolean");
  }
  var nonEnumerable = arguments.length > 3 ? arguments[3] : null;
  var nonWritable = arguments.length > 4 ? arguments[4] : null;
  var nonConfigurable = arguments.length > 5 ? arguments[5] : null;
  var loose = arguments.length > 6 ? arguments[6] : false;
  var desc = !!gopd && gopd(obj, property);
  if ($defineProperty) {
    $defineProperty(obj, property, {
      configurable: nonConfigurable === null && desc ? desc.configurable : !nonConfigurable,
      enumerable: nonEnumerable === null && desc ? desc.enumerable : !nonEnumerable,
      value,
      writable: nonWritable === null && desc ? desc.writable : !nonWritable
    });
  } else if (loose || !nonEnumerable && !nonWritable && !nonConfigurable) {
    obj[property] = value;
  } else {
    throw new $SyntaxError("This environment does not support defining a property as non-configurable, non-writable, or non-enumerable.");
  }
};
var GetIntrinsic$2 = getIntrinsic;
var define = defineDataProperty;
var hasDescriptors = hasPropertyDescriptors_1();
var gOPD = gopd$1;
var $TypeError$1 = GetIntrinsic$2("%TypeError%");
var $floor$1 = GetIntrinsic$2("%Math.floor%");
var setFunctionLength = function setFunctionLength2(fn, length) {
  if (typeof fn !== "function") {
    throw new $TypeError$1("`fn` is not a function");
  }
  if (typeof length !== "number" || length < 0 || length > 4294967295 || $floor$1(length) !== length) {
    throw new $TypeError$1("`length` must be a positive 32-bit integer");
  }
  var loose = arguments.length > 2 && !!arguments[2];
  var functionLengthIsConfigurable = true;
  var functionLengthIsWritable = true;
  if ("length" in fn && gOPD) {
    var desc = gOPD(fn, "length");
    if (desc && !desc.configurable) {
      functionLengthIsConfigurable = false;
    }
    if (desc && !desc.writable) {
      functionLengthIsWritable = false;
    }
  }
  if (functionLengthIsConfigurable || functionLengthIsWritable || !loose) {
    if (hasDescriptors) {
      define(fn, "length", length, true, true);
    } else {
      define(fn, "length", length);
    }
  }
  return fn;
};
(function(module) {
  var bind3 = functionBind;
  var GetIntrinsic3 = getIntrinsic;
  var setFunctionLength$1 = setFunctionLength;
  var $TypeError2 = GetIntrinsic3("%TypeError%");
  var $apply = GetIntrinsic3("%Function.prototype.apply%");
  var $call = GetIntrinsic3("%Function.prototype.call%");
  var $reflectApply = GetIntrinsic3("%Reflect.apply%", true) || bind3.call($call, $apply);
  var $defineProperty2 = GetIntrinsic3("%Object.defineProperty%", true);
  var $max = GetIntrinsic3("%Math.max%");
  if ($defineProperty2) {
    try {
      $defineProperty2({}, "a", { value: 1 });
    } catch (e) {
      $defineProperty2 = null;
    }
  }
  module.exports = function callBind2(originalFunction) {
    if (typeof originalFunction !== "function") {
      throw new $TypeError2("a function is required");
    }
    var func = $reflectApply(bind3, $call, arguments);
    return setFunctionLength$1(
      func,
      1 + $max(0, originalFunction.length - (arguments.length - 1)),
      true
    );
  };
  var applyBind = function applyBind2() {
    return $reflectApply(bind3, $apply, arguments);
  };
  if ($defineProperty2) {
    $defineProperty2(module.exports, "apply", { value: applyBind });
  } else {
    module.exports.apply = applyBind;
  }
})(callBind$1);
var callBindExports = callBind$1.exports;
var GetIntrinsic$1 = getIntrinsic;
var callBind = callBindExports;
var $indexOf = callBind(GetIntrinsic$1("String.prototype.indexOf"));
var callBound$1 = function callBoundIntrinsic(name, allowMissing) {
  var intrinsic = GetIntrinsic$1(name, !!allowMissing);
  if (typeof intrinsic === "function" && $indexOf(name, ".prototype.") > -1) {
    return callBind(intrinsic);
  }
  return intrinsic;
};
const __viteBrowserExternal = {};
const __viteBrowserExternal$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: __viteBrowserExternal
}, Symbol.toStringTag, { value: "Module" }));
const require$$0 = /* @__PURE__ */ getAugmentedNamespace(__viteBrowserExternal$1);
var hasMap = typeof Map === "function" && Map.prototype;
var mapSizeDescriptor = Object.getOwnPropertyDescriptor && hasMap ? Object.getOwnPropertyDescriptor(Map.prototype, "size") : null;
var mapSize = hasMap && mapSizeDescriptor && typeof mapSizeDescriptor.get === "function" ? mapSizeDescriptor.get : null;
var mapForEach = hasMap && Map.prototype.forEach;
var hasSet = typeof Set === "function" && Set.prototype;
var setSizeDescriptor = Object.getOwnPropertyDescriptor && hasSet ? Object.getOwnPropertyDescriptor(Set.prototype, "size") : null;
var setSize = hasSet && setSizeDescriptor && typeof setSizeDescriptor.get === "function" ? setSizeDescriptor.get : null;
var setForEach = hasSet && Set.prototype.forEach;
var hasWeakMap = typeof WeakMap === "function" && WeakMap.prototype;
var weakMapHas = hasWeakMap ? WeakMap.prototype.has : null;
var hasWeakSet = typeof WeakSet === "function" && WeakSet.prototype;
var weakSetHas = hasWeakSet ? WeakSet.prototype.has : null;
var hasWeakRef = typeof WeakRef === "function" && WeakRef.prototype;
var weakRefDeref = hasWeakRef ? WeakRef.prototype.deref : null;
var booleanValueOf = Boolean.prototype.valueOf;
var objectToString = Object.prototype.toString;
var functionToString = Function.prototype.toString;
var $match = String.prototype.match;
var $slice = String.prototype.slice;
var $replace = String.prototype.replace;
var $toUpperCase = String.prototype.toUpperCase;
var $toLowerCase = String.prototype.toLowerCase;
var $test = RegExp.prototype.test;
var $concat = Array.prototype.concat;
var $join = Array.prototype.join;
var $arrSlice = Array.prototype.slice;
var $floor = Math.floor;
var bigIntValueOf = typeof BigInt === "function" ? BigInt.prototype.valueOf : null;
var gOPS = Object.getOwnPropertySymbols;
var symToString = typeof Symbol === "function" && typeof Symbol.iterator === "symbol" ? Symbol.prototype.toString : null;
var hasShammedSymbols = typeof Symbol === "function" && typeof Symbol.iterator === "object";
var toStringTag = typeof Symbol === "function" && Symbol.toStringTag && (typeof Symbol.toStringTag === hasShammedSymbols ? "object" : "symbol") ? Symbol.toStringTag : null;
var isEnumerable = Object.prototype.propertyIsEnumerable;
var gPO = (typeof Reflect === "function" ? Reflect.getPrototypeOf : Object.getPrototypeOf) || ([].__proto__ === Array.prototype ? function(O) {
  return O.__proto__;
} : null);
function addNumericSeparator(num, str) {
  if (num === Infinity || num === -Infinity || num !== num || num && num > -1e3 && num < 1e3 || $test.call(/e/, str)) {
    return str;
  }
  var sepRegex = /[0-9](?=(?:[0-9]{3})+(?![0-9]))/g;
  if (typeof num === "number") {
    var int = num < 0 ? -$floor(-num) : $floor(num);
    if (int !== num) {
      var intStr = String(int);
      var dec = $slice.call(str, intStr.length + 1);
      return $replace.call(intStr, sepRegex, "$&_") + "." + $replace.call($replace.call(dec, /([0-9]{3})/g, "$&_"), /_$/, "");
    }
  }
  return $replace.call(str, sepRegex, "$&_");
}
var utilInspect = require$$0;
var inspectCustom = utilInspect.custom;
var inspectSymbol = isSymbol(inspectCustom) ? inspectCustom : null;
var objectInspect = function inspect_(obj, options2, depth, seen) {
  var opts = options2 || {};
  if (has$3(opts, "quoteStyle") && (opts.quoteStyle !== "single" && opts.quoteStyle !== "double")) {
    throw new TypeError('option "quoteStyle" must be "single" or "double"');
  }
  if (has$3(opts, "maxStringLength") && (typeof opts.maxStringLength === "number" ? opts.maxStringLength < 0 && opts.maxStringLength !== Infinity : opts.maxStringLength !== null)) {
    throw new TypeError('option "maxStringLength", if provided, must be a positive integer, Infinity, or `null`');
  }
  var customInspect = has$3(opts, "customInspect") ? opts.customInspect : true;
  if (typeof customInspect !== "boolean" && customInspect !== "symbol") {
    throw new TypeError("option \"customInspect\", if provided, must be `true`, `false`, or `'symbol'`");
  }
  if (has$3(opts, "indent") && opts.indent !== null && opts.indent !== "	" && !(parseInt(opts.indent, 10) === opts.indent && opts.indent > 0)) {
    throw new TypeError('option "indent" must be "\\t", an integer > 0, or `null`');
  }
  if (has$3(opts, "numericSeparator") && typeof opts.numericSeparator !== "boolean") {
    throw new TypeError('option "numericSeparator", if provided, must be `true` or `false`');
  }
  var numericSeparator = opts.numericSeparator;
  if (typeof obj === "undefined") {
    return "undefined";
  }
  if (obj === null) {
    return "null";
  }
  if (typeof obj === "boolean") {
    return obj ? "true" : "false";
  }
  if (typeof obj === "string") {
    return inspectString(obj, opts);
  }
  if (typeof obj === "number") {
    if (obj === 0) {
      return Infinity / obj > 0 ? "0" : "-0";
    }
    var str = String(obj);
    return numericSeparator ? addNumericSeparator(obj, str) : str;
  }
  if (typeof obj === "bigint") {
    var bigIntStr = String(obj) + "n";
    return numericSeparator ? addNumericSeparator(obj, bigIntStr) : bigIntStr;
  }
  var maxDepth = typeof opts.depth === "undefined" ? 5 : opts.depth;
  if (typeof depth === "undefined") {
    depth = 0;
  }
  if (depth >= maxDepth && maxDepth > 0 && typeof obj === "object") {
    return isArray$3(obj) ? "[Array]" : "[Object]";
  }
  var indent = getIndent(opts, depth);
  if (typeof seen === "undefined") {
    seen = [];
  } else if (indexOf(seen, obj) >= 0) {
    return "[Circular]";
  }
  function inspect2(value, from, noIndent) {
    if (from) {
      seen = $arrSlice.call(seen);
      seen.push(from);
    }
    if (noIndent) {
      var newOpts = {
        depth: opts.depth
      };
      if (has$3(opts, "quoteStyle")) {
        newOpts.quoteStyle = opts.quoteStyle;
      }
      return inspect_(value, newOpts, depth + 1, seen);
    }
    return inspect_(value, opts, depth + 1, seen);
  }
  if (typeof obj === "function" && !isRegExp$1(obj)) {
    var name = nameOf(obj);
    var keys = arrObjKeys(obj, inspect2);
    return "[Function" + (name ? ": " + name : " (anonymous)") + "]" + (keys.length > 0 ? " { " + $join.call(keys, ", ") + " }" : "");
  }
  if (isSymbol(obj)) {
    var symString = hasShammedSymbols ? $replace.call(String(obj), /^(Symbol\(.*\))_[^)]*$/, "$1") : symToString.call(obj);
    return typeof obj === "object" && !hasShammedSymbols ? markBoxed(symString) : symString;
  }
  if (isElement(obj)) {
    var s = "<" + $toLowerCase.call(String(obj.nodeName));
    var attrs = obj.attributes || [];
    for (var i = 0; i < attrs.length; i++) {
      s += " " + attrs[i].name + "=" + wrapQuotes(quote(attrs[i].value), "double", opts);
    }
    s += ">";
    if (obj.childNodes && obj.childNodes.length) {
      s += "...";
    }
    s += "</" + $toLowerCase.call(String(obj.nodeName)) + ">";
    return s;
  }
  if (isArray$3(obj)) {
    if (obj.length === 0) {
      return "[]";
    }
    var xs = arrObjKeys(obj, inspect2);
    if (indent && !singleLineValues(xs)) {
      return "[" + indentedJoin(xs, indent) + "]";
    }
    return "[ " + $join.call(xs, ", ") + " ]";
  }
  if (isError(obj)) {
    var parts = arrObjKeys(obj, inspect2);
    if (!("cause" in Error.prototype) && "cause" in obj && !isEnumerable.call(obj, "cause")) {
      return "{ [" + String(obj) + "] " + $join.call($concat.call("[cause]: " + inspect2(obj.cause), parts), ", ") + " }";
    }
    if (parts.length === 0) {
      return "[" + String(obj) + "]";
    }
    return "{ [" + String(obj) + "] " + $join.call(parts, ", ") + " }";
  }
  if (typeof obj === "object" && customInspect) {
    if (inspectSymbol && typeof obj[inspectSymbol] === "function" && utilInspect) {
      return utilInspect(obj, { depth: maxDepth - depth });
    } else if (customInspect !== "symbol" && typeof obj.inspect === "function") {
      return obj.inspect();
    }
  }
  if (isMap(obj)) {
    var mapParts = [];
    if (mapForEach) {
      mapForEach.call(obj, function(value, key) {
        mapParts.push(inspect2(key, obj, true) + " => " + inspect2(value, obj));
      });
    }
    return collectionOf("Map", mapSize.call(obj), mapParts, indent);
  }
  if (isSet(obj)) {
    var setParts = [];
    if (setForEach) {
      setForEach.call(obj, function(value) {
        setParts.push(inspect2(value, obj));
      });
    }
    return collectionOf("Set", setSize.call(obj), setParts, indent);
  }
  if (isWeakMap(obj)) {
    return weakCollectionOf("WeakMap");
  }
  if (isWeakSet(obj)) {
    return weakCollectionOf("WeakSet");
  }
  if (isWeakRef(obj)) {
    return weakCollectionOf("WeakRef");
  }
  if (isNumber(obj)) {
    return markBoxed(inspect2(Number(obj)));
  }
  if (isBigInt(obj)) {
    return markBoxed(inspect2(bigIntValueOf.call(obj)));
  }
  if (isBoolean(obj)) {
    return markBoxed(booleanValueOf.call(obj));
  }
  if (isString(obj)) {
    return markBoxed(inspect2(String(obj)));
  }
  if (typeof window !== "undefined" && obj === window) {
    return "{ [object Window] }";
  }
  if (obj === commonjsGlobal) {
    return "{ [object globalThis] }";
  }
  if (!isDate(obj) && !isRegExp$1(obj)) {
    var ys = arrObjKeys(obj, inspect2);
    var isPlainObject = gPO ? gPO(obj) === Object.prototype : obj instanceof Object || obj.constructor === Object;
    var protoTag = obj instanceof Object ? "" : "null prototype";
    var stringTag = !isPlainObject && toStringTag && Object(obj) === obj && toStringTag in obj ? $slice.call(toStr(obj), 8, -1) : protoTag ? "Object" : "";
    var constructorTag = isPlainObject || typeof obj.constructor !== "function" ? "" : obj.constructor.name ? obj.constructor.name + " " : "";
    var tag = constructorTag + (stringTag || protoTag ? "[" + $join.call($concat.call([], stringTag || [], protoTag || []), ": ") + "] " : "");
    if (ys.length === 0) {
      return tag + "{}";
    }
    if (indent) {
      return tag + "{" + indentedJoin(ys, indent) + "}";
    }
    return tag + "{ " + $join.call(ys, ", ") + " }";
  }
  return String(obj);
};
function wrapQuotes(s, defaultStyle, opts) {
  var quoteChar = (opts.quoteStyle || defaultStyle) === "double" ? '"' : "'";
  return quoteChar + s + quoteChar;
}
function quote(s) {
  return $replace.call(String(s), /"/g, "&quot;");
}
function isArray$3(obj) {
  return toStr(obj) === "[object Array]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
}
function isDate(obj) {
  return toStr(obj) === "[object Date]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
}
function isRegExp$1(obj) {
  return toStr(obj) === "[object RegExp]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
}
function isError(obj) {
  return toStr(obj) === "[object Error]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
}
function isString(obj) {
  return toStr(obj) === "[object String]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
}
function isNumber(obj) {
  return toStr(obj) === "[object Number]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
}
function isBoolean(obj) {
  return toStr(obj) === "[object Boolean]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
}
function isSymbol(obj) {
  if (hasShammedSymbols) {
    return obj && typeof obj === "object" && obj instanceof Symbol;
  }
  if (typeof obj === "symbol") {
    return true;
  }
  if (!obj || typeof obj !== "object" || !symToString) {
    return false;
  }
  try {
    symToString.call(obj);
    return true;
  } catch (e) {
  }
  return false;
}
function isBigInt(obj) {
  if (!obj || typeof obj !== "object" || !bigIntValueOf) {
    return false;
  }
  try {
    bigIntValueOf.call(obj);
    return true;
  } catch (e) {
  }
  return false;
}
var hasOwn = Object.prototype.hasOwnProperty || function(key) {
  return key in this;
};
function has$3(obj, key) {
  return hasOwn.call(obj, key);
}
function toStr(obj) {
  return objectToString.call(obj);
}
function nameOf(f) {
  if (f.name) {
    return f.name;
  }
  var m = $match.call(functionToString.call(f), /^function\s*([\w$]+)/);
  if (m) {
    return m[1];
  }
  return null;
}
function indexOf(xs, x) {
  if (xs.indexOf) {
    return xs.indexOf(x);
  }
  for (var i = 0, l = xs.length; i < l; i++) {
    if (xs[i] === x) {
      return i;
    }
  }
  return -1;
}
function isMap(x) {
  if (!mapSize || !x || typeof x !== "object") {
    return false;
  }
  try {
    mapSize.call(x);
    try {
      setSize.call(x);
    } catch (s) {
      return true;
    }
    return x instanceof Map;
  } catch (e) {
  }
  return false;
}
function isWeakMap(x) {
  if (!weakMapHas || !x || typeof x !== "object") {
    return false;
  }
  try {
    weakMapHas.call(x, weakMapHas);
    try {
      weakSetHas.call(x, weakSetHas);
    } catch (s) {
      return true;
    }
    return x instanceof WeakMap;
  } catch (e) {
  }
  return false;
}
function isWeakRef(x) {
  if (!weakRefDeref || !x || typeof x !== "object") {
    return false;
  }
  try {
    weakRefDeref.call(x);
    return true;
  } catch (e) {
  }
  return false;
}
function isSet(x) {
  if (!setSize || !x || typeof x !== "object") {
    return false;
  }
  try {
    setSize.call(x);
    try {
      mapSize.call(x);
    } catch (m) {
      return true;
    }
    return x instanceof Set;
  } catch (e) {
  }
  return false;
}
function isWeakSet(x) {
  if (!weakSetHas || !x || typeof x !== "object") {
    return false;
  }
  try {
    weakSetHas.call(x, weakSetHas);
    try {
      weakMapHas.call(x, weakMapHas);
    } catch (s) {
      return true;
    }
    return x instanceof WeakSet;
  } catch (e) {
  }
  return false;
}
function isElement(x) {
  if (!x || typeof x !== "object") {
    return false;
  }
  if (typeof HTMLElement !== "undefined" && x instanceof HTMLElement) {
    return true;
  }
  return typeof x.nodeName === "string" && typeof x.getAttribute === "function";
}
function inspectString(str, opts) {
  if (str.length > opts.maxStringLength) {
    var remaining = str.length - opts.maxStringLength;
    var trailer = "... " + remaining + " more character" + (remaining > 1 ? "s" : "");
    return inspectString($slice.call(str, 0, opts.maxStringLength), opts) + trailer;
  }
  var s = $replace.call($replace.call(str, /(['\\])/g, "\\$1"), /[\x00-\x1f]/g, lowbyte);
  return wrapQuotes(s, "single", opts);
}
function lowbyte(c) {
  var n = c.charCodeAt(0);
  var x = {
    8: "b",
    9: "t",
    10: "n",
    12: "f",
    13: "r"
  }[n];
  if (x) {
    return "\\" + x;
  }
  return "\\x" + (n < 16 ? "0" : "") + $toUpperCase.call(n.toString(16));
}
function markBoxed(str) {
  return "Object(" + str + ")";
}
function weakCollectionOf(type) {
  return type + " { ? }";
}
function collectionOf(type, size, entries, indent) {
  var joinedEntries = indent ? indentedJoin(entries, indent) : $join.call(entries, ", ");
  return type + " (" + size + ") {" + joinedEntries + "}";
}
function singleLineValues(xs) {
  for (var i = 0; i < xs.length; i++) {
    if (indexOf(xs[i], "\n") >= 0) {
      return false;
    }
  }
  return true;
}
function getIndent(opts, depth) {
  var baseIndent;
  if (opts.indent === "	") {
    baseIndent = "	";
  } else if (typeof opts.indent === "number" && opts.indent > 0) {
    baseIndent = $join.call(Array(opts.indent + 1), " ");
  } else {
    return null;
  }
  return {
    base: baseIndent,
    prev: $join.call(Array(depth + 1), baseIndent)
  };
}
function indentedJoin(xs, indent) {
  if (xs.length === 0) {
    return "";
  }
  var lineJoiner = "\n" + indent.prev + indent.base;
  return lineJoiner + $join.call(xs, "," + lineJoiner) + "\n" + indent.prev;
}
function arrObjKeys(obj, inspect2) {
  var isArr = isArray$3(obj);
  var xs = [];
  if (isArr) {
    xs.length = obj.length;
    for (var i = 0; i < obj.length; i++) {
      xs[i] = has$3(obj, i) ? inspect2(obj[i], obj) : "";
    }
  }
  var syms = typeof gOPS === "function" ? gOPS(obj) : [];
  var symMap;
  if (hasShammedSymbols) {
    symMap = {};
    for (var k = 0; k < syms.length; k++) {
      symMap["$" + syms[k]] = syms[k];
    }
  }
  for (var key in obj) {
    if (!has$3(obj, key)) {
      continue;
    }
    if (isArr && String(Number(key)) === key && key < obj.length) {
      continue;
    }
    if (hasShammedSymbols && symMap["$" + key] instanceof Symbol) {
      continue;
    } else if ($test.call(/[^\w$]/, key)) {
      xs.push(inspect2(key, obj) + ": " + inspect2(obj[key], obj));
    } else {
      xs.push(key + ": " + inspect2(obj[key], obj));
    }
  }
  if (typeof gOPS === "function") {
    for (var j = 0; j < syms.length; j++) {
      if (isEnumerable.call(obj, syms[j])) {
        xs.push("[" + inspect2(syms[j]) + "]: " + inspect2(obj[syms[j]], obj));
      }
    }
  }
  return xs;
}
var GetIntrinsic2 = getIntrinsic;
var callBound = callBound$1;
var inspect = objectInspect;
var $TypeError = GetIntrinsic2("%TypeError%");
var $WeakMap = GetIntrinsic2("%WeakMap%", true);
var $Map = GetIntrinsic2("%Map%", true);
var $weakMapGet = callBound("WeakMap.prototype.get", true);
var $weakMapSet = callBound("WeakMap.prototype.set", true);
var $weakMapHas = callBound("WeakMap.prototype.has", true);
var $mapGet = callBound("Map.prototype.get", true);
var $mapSet = callBound("Map.prototype.set", true);
var $mapHas = callBound("Map.prototype.has", true);
var listGetNode = function(list, key) {
  for (var prev = list, curr; (curr = prev.next) !== null; prev = curr) {
    if (curr.key === key) {
      prev.next = curr.next;
      curr.next = list.next;
      list.next = curr;
      return curr;
    }
  }
};
var listGet = function(objects, key) {
  var node = listGetNode(objects, key);
  return node && node.value;
};
var listSet = function(objects, key, value) {
  var node = listGetNode(objects, key);
  if (node) {
    node.value = value;
  } else {
    objects.next = {
      // eslint-disable-line no-param-reassign
      key,
      next: objects.next,
      value
    };
  }
};
var listHas = function(objects, key) {
  return !!listGetNode(objects, key);
};
var sideChannel = function getSideChannel() {
  var $wm;
  var $m;
  var $o;
  var channel = {
    assert: function(key) {
      if (!channel.has(key)) {
        throw new $TypeError("Side channel does not contain " + inspect(key));
      }
    },
    get: function(key) {
      if ($WeakMap && key && (typeof key === "object" || typeof key === "function")) {
        if ($wm) {
          return $weakMapGet($wm, key);
        }
      } else if ($Map) {
        if ($m) {
          return $mapGet($m, key);
        }
      } else {
        if ($o) {
          return listGet($o, key);
        }
      }
    },
    has: function(key) {
      if ($WeakMap && key && (typeof key === "object" || typeof key === "function")) {
        if ($wm) {
          return $weakMapHas($wm, key);
        }
      } else if ($Map) {
        if ($m) {
          return $mapHas($m, key);
        }
      } else {
        if ($o) {
          return listHas($o, key);
        }
      }
      return false;
    },
    set: function(key, value) {
      if ($WeakMap && key && (typeof key === "object" || typeof key === "function")) {
        if (!$wm) {
          $wm = new $WeakMap();
        }
        $weakMapSet($wm, key, value);
      } else if ($Map) {
        if (!$m) {
          $m = new $Map();
        }
        $mapSet($m, key, value);
      } else {
        if (!$o) {
          $o = { key: {}, next: null };
        }
        listSet($o, key, value);
      }
    }
  };
  return channel;
};
var replace = String.prototype.replace;
var percentTwenties = /%20/g;
var Format = {
  RFC1738: "RFC1738",
  RFC3986: "RFC3986"
};
var formats$3 = {
  "default": Format.RFC3986,
  formatters: {
    RFC1738: function(value) {
      return replace.call(value, percentTwenties, "+");
    },
    RFC3986: function(value) {
      return String(value);
    }
  },
  RFC1738: Format.RFC1738,
  RFC3986: Format.RFC3986
};
var formats$2 = formats$3;
var has$2 = Object.prototype.hasOwnProperty;
var isArray$2 = Array.isArray;
var hexTable = function() {
  var array = [];
  for (var i = 0; i < 256; ++i) {
    array.push("%" + ((i < 16 ? "0" : "") + i.toString(16)).toUpperCase());
  }
  return array;
}();
var compactQueue = function compactQueue2(queue) {
  while (queue.length > 1) {
    var item = queue.pop();
    var obj = item.obj[item.prop];
    if (isArray$2(obj)) {
      var compacted = [];
      for (var j = 0; j < obj.length; ++j) {
        if (typeof obj[j] !== "undefined") {
          compacted.push(obj[j]);
        }
      }
      item.obj[item.prop] = compacted;
    }
  }
};
var arrayToObject = function arrayToObject2(source, options2) {
  var obj = options2 && options2.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
  for (var i = 0; i < source.length; ++i) {
    if (typeof source[i] !== "undefined") {
      obj[i] = source[i];
    }
  }
  return obj;
};
var merge = function merge2(target, source, options2) {
  if (!source) {
    return target;
  }
  if (typeof source !== "object") {
    if (isArray$2(target)) {
      target.push(source);
    } else if (target && typeof target === "object") {
      if (options2 && (options2.plainObjects || options2.allowPrototypes) || !has$2.call(Object.prototype, source)) {
        target[source] = true;
      }
    } else {
      return [target, source];
    }
    return target;
  }
  if (!target || typeof target !== "object") {
    return [target].concat(source);
  }
  var mergeTarget = target;
  if (isArray$2(target) && !isArray$2(source)) {
    mergeTarget = arrayToObject(target, options2);
  }
  if (isArray$2(target) && isArray$2(source)) {
    source.forEach(function(item, i) {
      if (has$2.call(target, i)) {
        var targetItem = target[i];
        if (targetItem && typeof targetItem === "object" && item && typeof item === "object") {
          target[i] = merge2(targetItem, item, options2);
        } else {
          target.push(item);
        }
      } else {
        target[i] = item;
      }
    });
    return target;
  }
  return Object.keys(source).reduce(function(acc, key) {
    var value = source[key];
    if (has$2.call(acc, key)) {
      acc[key] = merge2(acc[key], value, options2);
    } else {
      acc[key] = value;
    }
    return acc;
  }, mergeTarget);
};
var assign = function assignSingleSource(target, source) {
  return Object.keys(source).reduce(function(acc, key) {
    acc[key] = source[key];
    return acc;
  }, target);
};
var decode = function(str, decoder, charset) {
  var strWithoutPlus = str.replace(/\+/g, " ");
  if (charset === "iso-8859-1") {
    return strWithoutPlus.replace(/%[0-9a-f]{2}/gi, unescape);
  }
  try {
    return decodeURIComponent(strWithoutPlus);
  } catch (e) {
    return strWithoutPlus;
  }
};
var encode = function encode2(str, defaultEncoder, charset, kind, format) {
  if (str.length === 0) {
    return str;
  }
  var string = str;
  if (typeof str === "symbol") {
    string = Symbol.prototype.toString.call(str);
  } else if (typeof str !== "string") {
    string = String(str);
  }
  if (charset === "iso-8859-1") {
    return escape(string).replace(/%u[0-9a-f]{4}/gi, function($0) {
      return "%26%23" + parseInt($0.slice(2), 16) + "%3B";
    });
  }
  var out = "";
  for (var i = 0; i < string.length; ++i) {
    var c = string.charCodeAt(i);
    if (c === 45 || c === 46 || c === 95 || c === 126 || c >= 48 && c <= 57 || c >= 65 && c <= 90 || c >= 97 && c <= 122 || format === formats$2.RFC1738 && (c === 40 || c === 41)) {
      out += string.charAt(i);
      continue;
    }
    if (c < 128) {
      out = out + hexTable[c];
      continue;
    }
    if (c < 2048) {
      out = out + (hexTable[192 | c >> 6] + hexTable[128 | c & 63]);
      continue;
    }
    if (c < 55296 || c >= 57344) {
      out = out + (hexTable[224 | c >> 12] + hexTable[128 | c >> 6 & 63] + hexTable[128 | c & 63]);
      continue;
    }
    i += 1;
    c = 65536 + ((c & 1023) << 10 | string.charCodeAt(i) & 1023);
    out += hexTable[240 | c >> 18] + hexTable[128 | c >> 12 & 63] + hexTable[128 | c >> 6 & 63] + hexTable[128 | c & 63];
  }
  return out;
};
var compact = function compact2(value) {
  var queue = [{ obj: { o: value }, prop: "o" }];
  var refs = [];
  for (var i = 0; i < queue.length; ++i) {
    var item = queue[i];
    var obj = item.obj[item.prop];
    var keys = Object.keys(obj);
    for (var j = 0; j < keys.length; ++j) {
      var key = keys[j];
      var val = obj[key];
      if (typeof val === "object" && val !== null && refs.indexOf(val) === -1) {
        queue.push({ obj, prop: key });
        refs.push(val);
      }
    }
  }
  compactQueue(queue);
  return value;
};
var isRegExp = function isRegExp2(obj) {
  return Object.prototype.toString.call(obj) === "[object RegExp]";
};
var isBuffer = function isBuffer2(obj) {
  if (!obj || typeof obj !== "object") {
    return false;
  }
  return !!(obj.constructor && obj.constructor.isBuffer && obj.constructor.isBuffer(obj));
};
var combine = function combine2(a, b) {
  return [].concat(a, b);
};
var maybeMap = function maybeMap2(val, fn) {
  if (isArray$2(val)) {
    var mapped = [];
    for (var i = 0; i < val.length; i += 1) {
      mapped.push(fn(val[i]));
    }
    return mapped;
  }
  return fn(val);
};
var utils$2 = {
  arrayToObject,
  assign,
  combine,
  compact,
  decode,
  encode,
  isBuffer,
  isRegExp,
  maybeMap,
  merge
};
var getSideChannel2 = sideChannel;
var utils$1 = utils$2;
var formats$1 = formats$3;
var has$1 = Object.prototype.hasOwnProperty;
var arrayPrefixGenerators = {
  brackets: function brackets(prefix) {
    return prefix + "[]";
  },
  comma: "comma",
  indices: function indices(prefix, key) {
    return prefix + "[" + key + "]";
  },
  repeat: function repeat(prefix) {
    return prefix;
  }
};
var isArray$1 = Array.isArray;
var push = Array.prototype.push;
var pushToArray = function(arr, valueOrArray) {
  push.apply(arr, isArray$1(valueOrArray) ? valueOrArray : [valueOrArray]);
};
var toISO = Date.prototype.toISOString;
var defaultFormat = formats$1["default"];
var defaults$1 = {
  addQueryPrefix: false,
  allowDots: false,
  charset: "utf-8",
  charsetSentinel: false,
  delimiter: "&",
  encode: true,
  encoder: utils$1.encode,
  encodeValuesOnly: false,
  format: defaultFormat,
  formatter: formats$1.formatters[defaultFormat],
  // deprecated
  indices: false,
  serializeDate: function serializeDate(date) {
    return toISO.call(date);
  },
  skipNulls: false,
  strictNullHandling: false
};
var isNonNullishPrimitive = function isNonNullishPrimitive2(v) {
  return typeof v === "string" || typeof v === "number" || typeof v === "boolean" || typeof v === "symbol" || typeof v === "bigint";
};
var sentinel = {};
var stringify$1 = function stringify(object, prefix, generateArrayPrefix, commaRoundTrip, strictNullHandling, skipNulls, encoder, filter, sort, allowDots, serializeDate2, format, formatter, encodeValuesOnly, charset, sideChannel2) {
  var obj = object;
  var tmpSc = sideChannel2;
  var step = 0;
  var findFlag = false;
  while ((tmpSc = tmpSc.get(sentinel)) !== void 0 && !findFlag) {
    var pos = tmpSc.get(object);
    step += 1;
    if (typeof pos !== "undefined") {
      if (pos === step) {
        throw new RangeError("Cyclic object value");
      } else {
        findFlag = true;
      }
    }
    if (typeof tmpSc.get(sentinel) === "undefined") {
      step = 0;
    }
  }
  if (typeof filter === "function") {
    obj = filter(prefix, obj);
  } else if (obj instanceof Date) {
    obj = serializeDate2(obj);
  } else if (generateArrayPrefix === "comma" && isArray$1(obj)) {
    obj = utils$1.maybeMap(obj, function(value2) {
      if (value2 instanceof Date) {
        return serializeDate2(value2);
      }
      return value2;
    });
  }
  if (obj === null) {
    if (strictNullHandling) {
      return encoder && !encodeValuesOnly ? encoder(prefix, defaults$1.encoder, charset, "key", format) : prefix;
    }
    obj = "";
  }
  if (isNonNullishPrimitive(obj) || utils$1.isBuffer(obj)) {
    if (encoder) {
      var keyValue = encodeValuesOnly ? prefix : encoder(prefix, defaults$1.encoder, charset, "key", format);
      return [formatter(keyValue) + "=" + formatter(encoder(obj, defaults$1.encoder, charset, "value", format))];
    }
    return [formatter(prefix) + "=" + formatter(String(obj))];
  }
  var values = [];
  if (typeof obj === "undefined") {
    return values;
  }
  var objKeys;
  if (generateArrayPrefix === "comma" && isArray$1(obj)) {
    if (encodeValuesOnly && encoder) {
      obj = utils$1.maybeMap(obj, encoder);
    }
    objKeys = [{ value: obj.length > 0 ? obj.join(",") || null : void 0 }];
  } else if (isArray$1(filter)) {
    objKeys = filter;
  } else {
    var keys = Object.keys(obj);
    objKeys = sort ? keys.sort(sort) : keys;
  }
  var adjustedPrefix = commaRoundTrip && isArray$1(obj) && obj.length === 1 ? prefix + "[]" : prefix;
  for (var j = 0; j < objKeys.length; ++j) {
    var key = objKeys[j];
    var value = typeof key === "object" && typeof key.value !== "undefined" ? key.value : obj[key];
    if (skipNulls && value === null) {
      continue;
    }
    var keyPrefix = isArray$1(obj) ? typeof generateArrayPrefix === "function" ? generateArrayPrefix(adjustedPrefix, key) : adjustedPrefix : adjustedPrefix + (allowDots ? "." + key : "[" + key + "]");
    sideChannel2.set(object, step);
    var valueSideChannel = getSideChannel2();
    valueSideChannel.set(sentinel, sideChannel2);
    pushToArray(values, stringify(
      value,
      keyPrefix,
      generateArrayPrefix,
      commaRoundTrip,
      strictNullHandling,
      skipNulls,
      generateArrayPrefix === "comma" && encodeValuesOnly && isArray$1(obj) ? null : encoder,
      filter,
      sort,
      allowDots,
      serializeDate2,
      format,
      formatter,
      encodeValuesOnly,
      charset,
      valueSideChannel
    ));
  }
  return values;
};
var normalizeStringifyOptions = function normalizeStringifyOptions2(opts) {
  if (!opts) {
    return defaults$1;
  }
  if (opts.encoder !== null && typeof opts.encoder !== "undefined" && typeof opts.encoder !== "function") {
    throw new TypeError("Encoder has to be a function.");
  }
  var charset = opts.charset || defaults$1.charset;
  if (typeof opts.charset !== "undefined" && opts.charset !== "utf-8" && opts.charset !== "iso-8859-1") {
    throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
  }
  var format = formats$1["default"];
  if (typeof opts.format !== "undefined") {
    if (!has$1.call(formats$1.formatters, opts.format)) {
      throw new TypeError("Unknown format option provided.");
    }
    format = opts.format;
  }
  var formatter = formats$1.formatters[format];
  var filter = defaults$1.filter;
  if (typeof opts.filter === "function" || isArray$1(opts.filter)) {
    filter = opts.filter;
  }
  return {
    addQueryPrefix: typeof opts.addQueryPrefix === "boolean" ? opts.addQueryPrefix : defaults$1.addQueryPrefix,
    allowDots: typeof opts.allowDots === "undefined" ? defaults$1.allowDots : !!opts.allowDots,
    charset,
    charsetSentinel: typeof opts.charsetSentinel === "boolean" ? opts.charsetSentinel : defaults$1.charsetSentinel,
    delimiter: typeof opts.delimiter === "undefined" ? defaults$1.delimiter : opts.delimiter,
    encode: typeof opts.encode === "boolean" ? opts.encode : defaults$1.encode,
    encoder: typeof opts.encoder === "function" ? opts.encoder : defaults$1.encoder,
    encodeValuesOnly: typeof opts.encodeValuesOnly === "boolean" ? opts.encodeValuesOnly : defaults$1.encodeValuesOnly,
    filter,
    format,
    formatter,
    serializeDate: typeof opts.serializeDate === "function" ? opts.serializeDate : defaults$1.serializeDate,
    skipNulls: typeof opts.skipNulls === "boolean" ? opts.skipNulls : defaults$1.skipNulls,
    sort: typeof opts.sort === "function" ? opts.sort : null,
    strictNullHandling: typeof opts.strictNullHandling === "boolean" ? opts.strictNullHandling : defaults$1.strictNullHandling
  };
};
var stringify_1 = function(object, opts) {
  var obj = object;
  var options2 = normalizeStringifyOptions(opts);
  var objKeys;
  var filter;
  if (typeof options2.filter === "function") {
    filter = options2.filter;
    obj = filter("", obj);
  } else if (isArray$1(options2.filter)) {
    filter = options2.filter;
    objKeys = filter;
  }
  var keys = [];
  if (typeof obj !== "object" || obj === null) {
    return "";
  }
  var arrayFormat;
  if (opts && opts.arrayFormat in arrayPrefixGenerators) {
    arrayFormat = opts.arrayFormat;
  } else if (opts && "indices" in opts) {
    arrayFormat = opts.indices ? "indices" : "repeat";
  } else {
    arrayFormat = "indices";
  }
  var generateArrayPrefix = arrayPrefixGenerators[arrayFormat];
  if (opts && "commaRoundTrip" in opts && typeof opts.commaRoundTrip !== "boolean") {
    throw new TypeError("`commaRoundTrip` must be a boolean, or absent");
  }
  var commaRoundTrip = generateArrayPrefix === "comma" && opts && opts.commaRoundTrip;
  if (!objKeys) {
    objKeys = Object.keys(obj);
  }
  if (options2.sort) {
    objKeys.sort(options2.sort);
  }
  var sideChannel2 = getSideChannel2();
  for (var i = 0; i < objKeys.length; ++i) {
    var key = objKeys[i];
    if (options2.skipNulls && obj[key] === null) {
      continue;
    }
    pushToArray(keys, stringify$1(
      obj[key],
      key,
      generateArrayPrefix,
      commaRoundTrip,
      options2.strictNullHandling,
      options2.skipNulls,
      options2.encode ? options2.encoder : null,
      options2.filter,
      options2.sort,
      options2.allowDots,
      options2.serializeDate,
      options2.format,
      options2.formatter,
      options2.encodeValuesOnly,
      options2.charset,
      sideChannel2
    ));
  }
  var joined = keys.join(options2.delimiter);
  var prefix = options2.addQueryPrefix === true ? "?" : "";
  if (options2.charsetSentinel) {
    if (options2.charset === "iso-8859-1") {
      prefix += "utf8=%26%2310003%3B&";
    } else {
      prefix += "utf8=%E2%9C%93&";
    }
  }
  return joined.length > 0 ? prefix + joined : "";
};
var utils = utils$2;
var has = Object.prototype.hasOwnProperty;
var isArray = Array.isArray;
var defaults = {
  allowDots: false,
  allowPrototypes: false,
  allowSparse: false,
  arrayLimit: 20,
  charset: "utf-8",
  charsetSentinel: false,
  comma: false,
  decoder: utils.decode,
  delimiter: "&",
  depth: 5,
  ignoreQueryPrefix: false,
  interpretNumericEntities: false,
  parameterLimit: 1e3,
  parseArrays: true,
  plainObjects: false,
  strictNullHandling: false
};
var interpretNumericEntities = function(str) {
  return str.replace(/&#(\d+);/g, function($0, numberStr) {
    return String.fromCharCode(parseInt(numberStr, 10));
  });
};
var parseArrayValue = function(val, options2) {
  if (val && typeof val === "string" && options2.comma && val.indexOf(",") > -1) {
    return val.split(",");
  }
  return val;
};
var isoSentinel = "utf8=%26%2310003%3B";
var charsetSentinel = "utf8=%E2%9C%93";
var parseValues = function parseQueryStringValues(str, options2) {
  var obj = { __proto__: null };
  var cleanStr = options2.ignoreQueryPrefix ? str.replace(/^\?/, "") : str;
  var limit = options2.parameterLimit === Infinity ? void 0 : options2.parameterLimit;
  var parts = cleanStr.split(options2.delimiter, limit);
  var skipIndex = -1;
  var i;
  var charset = options2.charset;
  if (options2.charsetSentinel) {
    for (i = 0; i < parts.length; ++i) {
      if (parts[i].indexOf("utf8=") === 0) {
        if (parts[i] === charsetSentinel) {
          charset = "utf-8";
        } else if (parts[i] === isoSentinel) {
          charset = "iso-8859-1";
        }
        skipIndex = i;
        i = parts.length;
      }
    }
  }
  for (i = 0; i < parts.length; ++i) {
    if (i === skipIndex) {
      continue;
    }
    var part = parts[i];
    var bracketEqualsPos = part.indexOf("]=");
    var pos = bracketEqualsPos === -1 ? part.indexOf("=") : bracketEqualsPos + 1;
    var key, val;
    if (pos === -1) {
      key = options2.decoder(part, defaults.decoder, charset, "key");
      val = options2.strictNullHandling ? null : "";
    } else {
      key = options2.decoder(part.slice(0, pos), defaults.decoder, charset, "key");
      val = utils.maybeMap(
        parseArrayValue(part.slice(pos + 1), options2),
        function(encodedVal) {
          return options2.decoder(encodedVal, defaults.decoder, charset, "value");
        }
      );
    }
    if (val && options2.interpretNumericEntities && charset === "iso-8859-1") {
      val = interpretNumericEntities(val);
    }
    if (part.indexOf("[]=") > -1) {
      val = isArray(val) ? [val] : val;
    }
    if (has.call(obj, key)) {
      obj[key] = utils.combine(obj[key], val);
    } else {
      obj[key] = val;
    }
  }
  return obj;
};
var parseObject = function(chain, val, options2, valuesParsed) {
  var leaf = valuesParsed ? val : parseArrayValue(val, options2);
  for (var i = chain.length - 1; i >= 0; --i) {
    var obj;
    var root2 = chain[i];
    if (root2 === "[]" && options2.parseArrays) {
      obj = [].concat(leaf);
    } else {
      obj = options2.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
      var cleanRoot = root2.charAt(0) === "[" && root2.charAt(root2.length - 1) === "]" ? root2.slice(1, -1) : root2;
      var index2 = parseInt(cleanRoot, 10);
      if (!options2.parseArrays && cleanRoot === "") {
        obj = { 0: leaf };
      } else if (!isNaN(index2) && root2 !== cleanRoot && String(index2) === cleanRoot && index2 >= 0 && (options2.parseArrays && index2 <= options2.arrayLimit)) {
        obj = [];
        obj[index2] = leaf;
      } else if (cleanRoot !== "__proto__") {
        obj[cleanRoot] = leaf;
      }
    }
    leaf = obj;
  }
  return leaf;
};
var parseKeys = function parseQueryStringKeys(givenKey, val, options2, valuesParsed) {
  if (!givenKey) {
    return;
  }
  var key = options2.allowDots ? givenKey.replace(/\.([^.[]+)/g, "[$1]") : givenKey;
  var brackets2 = /(\[[^[\]]*])/;
  var child = /(\[[^[\]]*])/g;
  var segment = options2.depth > 0 && brackets2.exec(key);
  var parent = segment ? key.slice(0, segment.index) : key;
  var keys = [];
  if (parent) {
    if (!options2.plainObjects && has.call(Object.prototype, parent)) {
      if (!options2.allowPrototypes) {
        return;
      }
    }
    keys.push(parent);
  }
  var i = 0;
  while (options2.depth > 0 && (segment = child.exec(key)) !== null && i < options2.depth) {
    i += 1;
    if (!options2.plainObjects && has.call(Object.prototype, segment[1].slice(1, -1))) {
      if (!options2.allowPrototypes) {
        return;
      }
    }
    keys.push(segment[1]);
  }
  if (segment) {
    keys.push("[" + key.slice(segment.index) + "]");
  }
  return parseObject(keys, val, options2, valuesParsed);
};
var normalizeParseOptions = function normalizeParseOptions2(opts) {
  if (!opts) {
    return defaults;
  }
  if (opts.decoder !== null && opts.decoder !== void 0 && typeof opts.decoder !== "function") {
    throw new TypeError("Decoder has to be a function.");
  }
  if (typeof opts.charset !== "undefined" && opts.charset !== "utf-8" && opts.charset !== "iso-8859-1") {
    throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
  }
  var charset = typeof opts.charset === "undefined" ? defaults.charset : opts.charset;
  return {
    allowDots: typeof opts.allowDots === "undefined" ? defaults.allowDots : !!opts.allowDots,
    allowPrototypes: typeof opts.allowPrototypes === "boolean" ? opts.allowPrototypes : defaults.allowPrototypes,
    allowSparse: typeof opts.allowSparse === "boolean" ? opts.allowSparse : defaults.allowSparse,
    arrayLimit: typeof opts.arrayLimit === "number" ? opts.arrayLimit : defaults.arrayLimit,
    charset,
    charsetSentinel: typeof opts.charsetSentinel === "boolean" ? opts.charsetSentinel : defaults.charsetSentinel,
    comma: typeof opts.comma === "boolean" ? opts.comma : defaults.comma,
    decoder: typeof opts.decoder === "function" ? opts.decoder : defaults.decoder,
    delimiter: typeof opts.delimiter === "string" || utils.isRegExp(opts.delimiter) ? opts.delimiter : defaults.delimiter,
    // eslint-disable-next-line no-implicit-coercion, no-extra-parens
    depth: typeof opts.depth === "number" || opts.depth === false ? +opts.depth : defaults.depth,
    ignoreQueryPrefix: opts.ignoreQueryPrefix === true,
    interpretNumericEntities: typeof opts.interpretNumericEntities === "boolean" ? opts.interpretNumericEntities : defaults.interpretNumericEntities,
    parameterLimit: typeof opts.parameterLimit === "number" ? opts.parameterLimit : defaults.parameterLimit,
    parseArrays: opts.parseArrays !== false,
    plainObjects: typeof opts.plainObjects === "boolean" ? opts.plainObjects : defaults.plainObjects,
    strictNullHandling: typeof opts.strictNullHandling === "boolean" ? opts.strictNullHandling : defaults.strictNullHandling
  };
};
var parse$1 = function(str, opts) {
  var options2 = normalizeParseOptions(opts);
  if (str === "" || str === null || typeof str === "undefined") {
    return options2.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
  }
  var tempObj = typeof str === "string" ? parseValues(str, options2) : str;
  var obj = options2.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
  var keys = Object.keys(tempObj);
  for (var i = 0; i < keys.length; ++i) {
    var key = keys[i];
    var newObj = parseKeys(key, tempObj[key], options2, typeof str === "string");
    obj = utils.merge(obj, newObj, options2);
  }
  if (options2.allowSparse === true) {
    return obj;
  }
  return utils.compact(obj);
};
var stringify2 = stringify_1;
var parse = parse$1;
var formats = formats$3;
var lib = {
  formats,
  parse,
  stringify: stringify2
};
const qs = /* @__PURE__ */ getDefaultExportFromCjs(lib);
function Http(options2) {
  const _axios = axios.create(options2);
  _axios.defaults.headers.post["Content-Type"] = "application/json";
  _axios.defaults.headers.put["Content-Type"] = "application/json";
  _axios.interceptors.request.use(
    (config) => {
      config.headers["grant_type"] = "service_code";
      config.headers["appCode"] = "workflow";
      config.headers["schoolId"] = "3a0481ab-9313-a3a2-6d48-835e78b0327a";
      return config;
    },
    (error) => {
      console.error(error);
      return Promise.reject(error);
    }
  );
  _axios.interceptors.response.use(
    (response) => {
      const {
        config
      } = response;
      if (config.responseType && config.responseType === "blob") {
        const url = window.URL.createObjectURL(response.data);
        if (response.config.headers["xzx_preview"])
          return url;
      } else if (response.data.success) {
        return response.data.result || { success: true };
      } else if (!response.data.success) {
        return Promise.reject(response.data.message);
      } else {
        return response.data;
      }
    },
    (error) => {
      if (error && error.response) {
        return Promise.reject(error);
      }
      return Promise.reject(error);
    }
  );
  this._axios = _axios;
}
Http.prototype.post = function(url, params, config) {
  return this._axios.post(url, params, config);
};
Http.prototype.get = function(url, params, config) {
  const config_ = Object.assign({}, config, {
    // 参数
    params,
    // 修改参数序列化方法
    paramsSerializer: (p) => {
      return qs.stringify(p, {
        allowDots: true
      });
    }
  });
  return this._axios.get(url, config_);
};
Http.prototype.download = function(url, params, config) {
  const config_ = Object.assign({ responseType: "blob" }, config, {
    // 参数
    params,
    // 修改参数序列化方法
    paramsSerializer: (p) => {
      return qs.stringify(p, {
        allowDots: true
      });
    }
  });
  return this._axios.get(url, config_);
};
Http.prototype.preview = function(url, params, config) {
  const config_ = Object.assign({ responseType: "blob", headers: { xzx_preview: true } }, config, {
    // 参数
    params,
    // 修改参数序列化方法
    paramsSerializer: (p) => {
      return qs.stringify(p, {
        allowDots: true
      });
    }
  });
  return this._axios.get(url, config_);
};
Http.prototype.getUrl = function(url) {
  return combineURLs$1(this._axios.defaults.baseURL, url);
};
const request = new Http({
  baseURL: "http://localhost:44397",
  // 本地测试用
  timeout: 3e4
});
const index = "";
const install = function(app, request$1 = request, message = useMessage) {
  app.use(components$1);
  app.config.globalProperties.$message = message();
  app.config.globalProperties.$axios = request$1;
};
const install$1 = {
  install
};
export {
  DetailForm,
  ImageViewer,
  RenderForm,
  install$1 as default
};
import './style.css';