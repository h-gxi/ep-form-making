import _ from "lodash";
import { inject, resolveComponent, openBlock, createElementBlock, normalizeClass, renderSlot, createBlock, withModifiers, withCtx, createVNode, createCommentVNode, computed, watch, reactive, ref, Fragment, renderList, normalizeStyle, createTextVNode, toDisplayString, getCurrentInstance, TransitionGroup, withDirectives, createElementVNode, vShow, unref, getCurrentScope, onScopeDispose, effectScope, shallowRef, nextTick, onMounted, Teleport, Transition, pushScopeId, popScopeId, createSlots, resolveDynamicComponent } from "vue";
import { Toast, ImagePreview } from "vant";
import moment from "moment";
import axios from "axios";
import { ElMessageBox, ElMessage } from "element-plus";
const index_vue_vue_type_style_index_0_lang$1 = "";
const _export_sfc = (sfc, props2) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props2) {
    target[key] = val;
  }
  return target;
};
const _sfc_main$h = {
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
const _hoisted_1$6 = { class: "ep-widget-form-item-container" };
const _hoisted_2$6 = {
  key: 2,
  class: "drag-handler"
};
const _hoisted_3$5 = {
  key: 3,
  class: "drag-action"
};
function _sfc_render$g(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_Rank = resolveComponent("Rank");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_Top = resolveComponent("Top");
  const _component_Bottom = resolveComponent("Bottom");
  const _component_Delete = resolveComponent("Delete");
  return openBlock(), createElementBlock("div", _hoisted_1$6, [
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
    $props.designer && $props.selected && $props.cardIndex < 0 ? (openBlock(), createElementBlock("div", _hoisted_2$6, [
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
const __unplugin_components_0$2 = /* @__PURE__ */ _export_sfc(_sfc_main$h, [["render", _sfc_render$g]]);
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
    required: props2.item.options.required,
    message: props2.h5 ? "" : props2.item.options.requiredMessage,
    trigger: "change"
  }]);
  const events = computed(() => props2.item.events || {});
  const { onChange, onFocus, onBlur, onValidate } = events.value;
  if (onValidate) {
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
const _sfc_main$g = {
  name: "MCard",
  props,
  emits: ["update:modelValue"],
  setup(props2, { emit }) {
    return init(props2, emit);
  }
};
function _sfc_render$f(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_widget_form_item = __unplugin_components_0$2;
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
const mCard = /* @__PURE__ */ _export_sfc(_sfc_main$g, [["render", _sfc_render$f]]);
const __vite_glob_0_0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: mCard
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$f = {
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
function _sfc_render$e(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_van_field = resolveComponent("van-field");
  const _component_el_cascader = resolveComponent("el-cascader");
  const _component_widget_form_item = __unplugin_components_0$2;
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
const mCascader = /* @__PURE__ */ _export_sfc(_sfc_main$f, [["render", _sfc_render$e]]);
const __vite_glob_0_1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: mCascader
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$e = {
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
function _sfc_render$d(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_van_checkbox = resolveComponent("van-checkbox");
  const _component_van_checkbox_group = resolveComponent("van-checkbox-group");
  const _component_van_field = resolveComponent("van-field");
  const _component_el_checkbox_button = resolveComponent("el-checkbox-button");
  const _component_el_checkbox = resolveComponent("el-checkbox");
  const _component_el_checkbox_group = resolveComponent("el-checkbox-group");
  const _component_widget_form_item = __unplugin_components_0$2;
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
const mCheckbox = /* @__PURE__ */ _export_sfc(_sfc_main$e, [["render", _sfc_render$d]]);
const __vite_glob_0_2 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: mCheckbox
}, Symbol.toStringTag, { value: "Module" }));
const mCorrelation_vue_vue_type_style_index_0_scoped_44ffc62b_lang = "";
const _sfc_main$d = {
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
const _hoisted_1$5 = {
  key: 0,
  class: "van-correlation__tip"
};
const _hoisted_2$5 = ["tabindex"];
const _hoisted_3$4 = {
  key: 0,
  class: "footer"
};
const _hoisted_4$3 = ["tabindex"];
const _hoisted_5$3 = {
  key: 0,
  class: "ep-footer"
};
const _hoisted_6$2 = {
  key: 0,
  class: "ep-correlation__tip"
};
const _hoisted_7$1 = { class: "dialog-footer" };
function _sfc_render$c(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_van_button = resolveComponent("van-button");
  const _component_van_field = resolveComponent("van-field");
  const _component_Plus = resolveComponent("Plus");
  const _component_el_button = resolveComponent("el-button");
  const _component_widget_form_item = __unplugin_components_0$2;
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
          _ctx.item.options.tip ? (openBlock(), createElementBlock("div", _hoisted_1$5, toDisplayString(_ctx.item.options.tip), 1)) : createCommentVNode("", true)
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
              ], 8, _hoisted_2$5);
            }), 128))
          ]),
          _: 3
        }),
        !_ctx.detail ? (openBlock(), createElementBlock("div", _hoisted_3$4, [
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
              ], 8, _hoisted_4$3);
            }), 128))
          ]),
          _: 3
        }),
        !_ctx.detail ? (openBlock(), createElementBlock("div", _hoisted_5$3, [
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
            _ctx.item.options.tip ? (openBlock(), createElementBlock("div", _hoisted_6$2, toDisplayString(_ctx.item.options.tip), 1)) : createCommentVNode("", true)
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
        createElementVNode("span", _hoisted_7$1, [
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
const __unplugin_components_1 = /* @__PURE__ */ _export_sfc(_sfc_main$d, [["render", _sfc_render$c], ["__scopeId", "data-v-44ffc62b"]]);
const __vite_glob_0_3 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: __unplugin_components_1
}, Symbol.toStringTag, { value: "Module" }));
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
const _sfc_main$c = {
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
function _sfc_render$b(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_van_field = resolveComponent("van-field");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_widget_form_item = __unplugin_components_0$2;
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
const mDate = /* @__PURE__ */ _export_sfc(_sfc_main$c, [["render", _sfc_render$b]]);
const __vite_glob_0_4 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: mDate
}, Symbol.toStringTag, { value: "Module" }));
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
function debounce(func, wait, options) {
  var lastArgs, lastThis, maxWait, result, timerId, lastCallTime, lastInvokeTime = 0, leading = false, maxing = false, trailing = true;
  if (typeof func != "function") {
    throw new TypeError(FUNC_ERROR_TEXT$1);
  }
  wait = toNumber(wait) || 0;
  if (isObject(options)) {
    leading = !!options.leading;
    maxing = "maxWait" in options;
    maxWait = maxing ? nativeMax(toNumber(options.maxWait) || 0, wait) : maxWait;
    trailing = "trailing" in options ? !!options.trailing : trailing;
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
function throttle(func, wait, options) {
  var leading = true, trailing = true;
  if (typeof func != "function") {
    throw new TypeError(FUNC_ERROR_TEXT);
  }
  if (isObject(options)) {
    leading = "leading" in options ? !!options.leading : leading;
    trailing = "trailing" in options ? !!options.trailing : trailing;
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
  let options;
  if (isString$1(args[0]) || Array.isArray(args[0])) {
    [events, listeners, options] = args;
    target = defaultWindow;
  } else {
    [target, events, listeners, options] = args;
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
  const register = (el, event, listener, options2) => {
    el.addEventListener(event, listener, options2);
    return () => el.removeEventListener(event, listener, options2);
  };
  const stopWatch = watch(() => [unrefElement(target), resolveUnref(options)], ([el, options2]) => {
    cleanup();
    if (!el)
      return;
    cleanups.push(...events.flatMap((event) => {
      return listeners.map((listener) => register(el, event, listener, options2));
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
    return "file-doc";
  }
  if (type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
    return "file-docx";
  }
  if (type === "application/vnd.ms-excel") {
    return "file-xls";
  }
  if (type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet") {
    return "file-xlsx";
  }
  if (type === "application/vnd.ms-powerpoint") {
    return "file-ppt";
  }
  if (type === "application/vnd.openxmlformats-officedocument.presentationml.presentation") {
    return "file-ppt";
  }
  if (type === "application/x-zip-compressed") {
    return "file-zip";
  }
  return "file-unknown";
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
const index_vue_vue_type_style_index_0_scoped_dbe26efb_lang = "";
const _withScopeId = (n) => (pushScopeId("data-v-dbe26efb"), n = n(), popScopeId(), n);
const _hoisted_1$4 = { class: "el-image-viewer__btn el-image-viewer__actions" };
const _hoisted_2$4 = { class: "el-image-viewer__actions__inner" };
const _hoisted_3$3 = /* @__PURE__ */ _withScopeId(() => /* @__PURE__ */ createElementVNode("i", { class: "el-image-viewer__actions__divider" }, null, -1));
const _hoisted_4$2 = /* @__PURE__ */ _withScopeId(() => /* @__PURE__ */ createElementVNode("i", { class: "el-image-viewer__actions__divider" }, null, -1));
const _hoisted_5$2 = { class: "el-image-viewer__canvas" };
const _hoisted_6$1 = ["src"];
const _sfc_main$b = {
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
    function handleActions(action, options = {}) {
      if (loading.value)
        return;
      const { zoomRate, rotateDeg, enableTransition } = {
        zoomRate: props2.zoomRate,
        rotateDeg: 90,
        enableTransition: true,
        ...options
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
              createElementVNode("div", _hoisted_1$4, [
                createElementVNode("div", _hoisted_2$4, [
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
                  _hoisted_3$3,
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
                  _hoisted_4$2,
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
              createElementVNode("div", _hoisted_5$2, [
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
                  }, null, 44, _hoisted_6$1)), [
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
const ImageViewer = /* @__PURE__ */ _export_sfc(_sfc_main$b, [["__scopeId", "data-v-dbe26efb"]]);
const index_vue_vue_type_style_index_0_scoped_4b2393af_lang = "";
const _sfc_main$a = {
  props: {
    prefix: {
      type: String,
      default: "icon"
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
const _hoisted_1$3 = {
  class: "svg-icon",
  "aria-hidden": "true"
};
const _hoisted_2$3 = ["xlink:href", "fill"];
function _sfc_render$a(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("svg", _hoisted_1$3, [
    createElementVNode("use", {
      "xlink:href": $setup.symbolId,
      fill: $props.color
    }, null, 8, _hoisted_2$3)
  ]);
}
const __unplugin_components_0$1 = /* @__PURE__ */ _export_sfc(_sfc_main$a, [["render", _sfc_render$a], ["__scopeId", "data-v-4b2393af"]]);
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
const mFileupload_vue_vue_type_style_index_0_scoped_607ef605_lang = "";
const _sfc_main$9 = {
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
    const handleHttpRequest = (options) => {
      console.log("options :>> ", options, fileList);
      const file = fileList.value.find((m) => m.uid === options.file.uid);
      file.status = "uploading";
      const config = {
        "Content-Type": "multipart/form-data",
        timeout: 999999,
        onUploadProgress: (progressEvent) => {
          file.percentage = Number((progressEvent.loaded / progressEvent.total * 100).toFixed(2));
        }
      };
      const formdata = new FormData();
      formdata.append("file", options.file);
      proxy.$axios.post(options.action, formdata, config).then((res) => {
        file.progress = "success";
        options.onSuccess(res);
      }).catch((error) => {
        console.log("error :>> ", error);
        file.progress = "warning";
        options.onError(error);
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
const _hoisted_1$2 = { key: 0 };
const _hoisted_2$2 = {
  key: 0,
  style: { "display": "flex", "width": "100%" }
};
const _hoisted_3$2 = ["src"];
const _hoisted_4$1 = { class: "el-upload-list__item-info" };
const _hoisted_5$1 = { class: "el-upload-list__item-name" };
const _hoisted_6 = { class: "el-upload-list__item-file-name" };
const _hoisted_7 = { class: "el-upload-list__item-name" };
const _hoisted_8 = { class: "el-upload-list__item-file-size" };
const _hoisted_9 = {
  key: 2,
  class: "el-upload-list__item-status-label"
};
const _hoisted_10 = {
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
function _sfc_render$9(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_van_uploader = resolveComponent("van-uploader");
  const _component_CameraFilled = resolveComponent("CameraFilled");
  const _component_Plus = resolveComponent("Plus");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_svg_icon = __unplugin_components_0$1;
  const _component_el_progress = resolveComponent("el-progress");
  const _component_Check = resolveComponent("Check");
  const _component_Close = resolveComponent("Close");
  const _component_ZoomIn = resolveComponent("ZoomIn");
  const _component_Download = resolveComponent("Download");
  const _component_Delete = resolveComponent("Delete");
  const _component_el_upload = resolveComponent("el-upload");
  const _component_van_field = resolveComponent("van-field");
  const _component_widget_form_item = __unplugin_components_0$2;
  const _component_image_viewer = ImageViewer;
  return openBlock(), createElementBlock(Fragment, null, [
    _ctx.h5 ? (openBlock(), createElementBlock("div", _hoisted_1$2, [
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
                _ctx.item.options.listType === "picture" ? (openBlock(), createElementBlock("div", _hoisted_2$2, [
                  $setup.getIconByFileType(file) ? (openBlock(), createBlock(_component_svg_icon, {
                    key: 0,
                    class: "el-upload-list__item-thumbnail",
                    name: $setup.getIconByFileType(file)
                  }, null, 8, ["name"])) : (openBlock(), createElementBlock("img", {
                    key: 1,
                    class: "el-upload-list__item-thumbnail",
                    src: file.url,
                    alt: ""
                  }, null, 8, _hoisted_3$2)),
                  createElementVNode("div", _hoisted_4$1, [
                    createElementVNode("a", _hoisted_5$1, [
                      createElementVNode("span", _hoisted_6, toDisplayString(file.name), 1)
                    ]),
                    createElementVNode("a", _hoisted_7, [
                      createElementVNode("span", _hoisted_8, toDisplayString(Number(file.size / 1024 / 1024).toFixed(2) + " MB"), 1)
                    ]),
                    file.status === "uploading" ? (openBlock(), createBlock(_component_el_progress, {
                      key: 0,
                      type: "line",
                      "stroke-width": 2,
                      percentage: Number(file.percentage || 0),
                      style: { "margin-top": "0.5rem" }
                    }, null, 8, ["percentage"])) : createCommentVNode("", true)
                  ]),
                  !_ctx.detail ? (openBlock(), createElementBlock("label", _hoisted_9, [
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
                _ctx.item.options.listType === "picture" ? (openBlock(), createElementBlock("div", _hoisted_10, [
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
const __unplugin_components_0 = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["render", _sfc_render$9], ["__scopeId", "data-v-607ef605"]]);
const __vite_glob_0_5 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: __unplugin_components_0
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$8 = {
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
function _sfc_render$8(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_van_field = resolveComponent("van-field");
  const _component_el_input = resolveComponent("el-input");
  const _component_widget_form_item = __unplugin_components_0$2;
  return _ctx.h5 ? (openBlock(), createBlock(_component_van_field, {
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
  ]), 1032, ["modelValue", "type", "name", "label", "disabled", "readonly", "placeholder", "clearable", "maxlength", "required", "rules", "onFocus"])) : (openBlock(), createBlock(_component_widget_form_item, {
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
  }, 8, ["designer", "rules", "prop", "label", "selected", "index", "card-index"]));
}
const mInput = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["render", _sfc_render$8]]);
const __vite_glob_0_6 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: mInput
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$7 = {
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
function _sfc_render$7(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_van_stepper = resolveComponent("van-stepper");
  const _component_van_field = resolveComponent("van-field");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_widget_form_item = __unplugin_components_0$2;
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
const mNumber = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["render", _sfc_render$7]]);
const __vite_glob_0_7 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: mNumber
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$6 = {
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
function _sfc_render$6(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_van_radio = resolveComponent("van-radio");
  const _component_van_radio_group = resolveComponent("van-radio-group");
  const _component_van_field = resolveComponent("van-field");
  const _component_el_radio_button = resolveComponent("el-radio-button");
  const _component_el_radio = resolveComponent("el-radio");
  const _component_el_radio_group = resolveComponent("el-radio-group");
  const _component_widget_form_item = __unplugin_components_0$2;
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
const mRadio = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["render", _sfc_render$6]]);
const __vite_glob_0_8 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: mRadio
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$5 = {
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
    const options = computed(() => props2.item.options);
    watch(() => props2.modelValue, (val) => {
      if (val) {
        const item = options.value.optionItems.find((p) => p.value === val);
        if (item) {
          valueTxt.value = item.label || "";
        }
      } else {
        valueTxt.value = "";
      }
    }, { immediate: true });
    watch(() => options.value.source, (val) => {
      if (val === "dynamic") {
        emit("update:modelValue", null);
        options.value.defaultValue = null;
      } else {
        options.value.defaultValue = "1";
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
      if (!options.value.readonly && !options.value.disabled) {
        showPicker.value = true;
      }
    };
    const items = ref([]);
    const optionItems = computed(() => {
      if (options.value.source === "static") {
        return options.value.optionItems;
      }
      return items.value;
    });
    if (options.value.source === "dynamic") {
      if (options.value.action) {
        proxy.$axios.get(options.value.action).then(function(res) {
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
function _sfc_render$5(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_van_field = resolveComponent("van-field");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_widget_form_item = __unplugin_components_0$2;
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
const mSelect = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["render", _sfc_render$5]]);
const __vite_glob_0_9 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: mSelect
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$4 = {
  name: "MText",
  props,
  emits: ["update:modelValue"],
  setup(props2, { emit }) {
    return init(props2, emit);
  }
};
function _sfc_render$4(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_widget_form_item = __unplugin_components_0$2;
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
const mText = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["render", _sfc_render$4]]);
const __vite_glob_0_10 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: mText
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$3 = {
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
function _sfc_render$3(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_van_field = resolveComponent("van-field");
  const _component_el_input = resolveComponent("el-input");
  const _component_widget_form_item = __unplugin_components_0$2;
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
const mTextarea = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["render", _sfc_render$3]]);
const __vite_glob_0_11 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: mTextarea
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$2 = {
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
function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_van_field = resolveComponent("van-field");
  const _component_el_time_picker = resolveComponent("el-time-picker");
  const _component_widget_form_item = __unplugin_components_0$2;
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
const mTime = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$2]]);
const __vite_glob_0_12 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: mTime
}, Symbol.toStringTag, { value: "Module" }));
const comps = {};
const modules = /* @__PURE__ */ Object.assign({ "./m-card.vue": __vite_glob_0_0, "./m-cascader.vue": __vite_glob_0_1, "./m-checkbox.vue": __vite_glob_0_2, "./m-correlation.vue": __vite_glob_0_3, "./m-date.vue": __vite_glob_0_4, "./m-fileupload.vue": __vite_glob_0_5, "./m-input.vue": __vite_glob_0_6, "./m-number.vue": __vite_glob_0_7, "./m-radio.vue": __vite_glob_0_8, "./m-select.vue": __vite_glob_0_9, "./m-text.vue": __vite_glob_0_10, "./m-textarea.vue": __vite_glob_0_11, "./m-time.vue": __vite_glob_0_12 });
for (const path in modules) {
  const cname = modules[path].default.name;
  comps[cname] = modules[path].default;
}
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
const index_vue_vue_type_style_index_0_lang = "";
const _sfc_main$1 = {
  name: "RenderForm",
  components: { ...comps },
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
const _hoisted_4 = { key: 0 };
const _hoisted_5 = { key: 1 };
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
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
                        default: withCtx(({ components }) => [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(components, (row, i) => {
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
                          fn: withCtx(({ options, callback, save }) => [
                            renderSlot(_ctx.$slots, "correlationDialog", {
                              options,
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
                widget.type === "card" ? (openBlock(), createElementBlock("div", _hoisted_4, [
                  (openBlock(), createBlock(resolveDynamicComponent(`m-${widget.type}`), {
                    "form-data": $setup.formModel,
                    item: widget,
                    index: index2
                  }, {
                    default: withCtx(({ components }) => [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(components, (row, i) => {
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
                ])) : widget.type === "correlation" ? (openBlock(), createElementBlock("div", _hoisted_5, [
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
                      fn: withCtx(({ options, callback }) => [
                        renderSlot(_ctx.$slots, "correlationDialog", {
                          options,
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
const RenderForm = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1]]);
const index_vue_vue_type_style_index_0_scoped_59801fd8_lang = "";
const _sfc_main = {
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
const _hoisted_1 = { class: "detail-cell__title" };
const _hoisted_2 = { class: "detail-cell__value" };
const _hoisted_3 = {
  key: 0,
  class: "detail-cell__append"
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_m_fileupload = __unplugin_components_0;
  const _component_m_correlation = __unplugin_components_1;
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
          createElementVNode("div", _hoisted_1, toDisplayString(item.title), 1),
          createElementVNode("div", _hoisted_2, [
            createTextVNode(toDisplayString(item.value) + " ", 1),
            item.append ? (openBlock(), createElementBlock("span", _hoisted_3, toDisplayString(item.append), 1)) : createCommentVNode("", true)
          ])
        ], 64))
      ], 6);
    }), 128))
  ], 2);
}
const DetailForm = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-59801fd8"]]);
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
  const confirm = (msg, title, options) => {
    return ElMessageBox.confirm(
      msg,
      title || "警告",
      Object.assign(
        {
          confirmButtonText: "确认",
          cancelButtonText: "取消",
          type: "warning"
        },
        options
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
var objectInspect = function inspect_(obj, options, depth, seen) {
  var opts = options || {};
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
var arrayToObject = function arrayToObject2(source, options) {
  var obj = options && options.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
  for (var i = 0; i < source.length; ++i) {
    if (typeof source[i] !== "undefined") {
      obj[i] = source[i];
    }
  }
  return obj;
};
var merge = function merge2(target, source, options) {
  if (!source) {
    return target;
  }
  if (typeof source !== "object") {
    if (isArray$2(target)) {
      target.push(source);
    } else if (target && typeof target === "object") {
      if (options && (options.plainObjects || options.allowPrototypes) || !has$2.call(Object.prototype, source)) {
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
    mergeTarget = arrayToObject(target, options);
  }
  if (isArray$2(target) && isArray$2(source)) {
    source.forEach(function(item, i) {
      if (has$2.call(target, i)) {
        var targetItem = target[i];
        if (targetItem && typeof targetItem === "object" && item && typeof item === "object") {
          target[i] = merge2(targetItem, item, options);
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
      acc[key] = merge2(acc[key], value, options);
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
  var options = normalizeStringifyOptions(opts);
  var objKeys;
  var filter;
  if (typeof options.filter === "function") {
    filter = options.filter;
    obj = filter("", obj);
  } else if (isArray$1(options.filter)) {
    filter = options.filter;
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
  if (options.sort) {
    objKeys.sort(options.sort);
  }
  var sideChannel2 = getSideChannel2();
  for (var i = 0; i < objKeys.length; ++i) {
    var key = objKeys[i];
    if (options.skipNulls && obj[key] === null) {
      continue;
    }
    pushToArray(keys, stringify$1(
      obj[key],
      key,
      generateArrayPrefix,
      commaRoundTrip,
      options.strictNullHandling,
      options.skipNulls,
      options.encode ? options.encoder : null,
      options.filter,
      options.sort,
      options.allowDots,
      options.serializeDate,
      options.format,
      options.formatter,
      options.encodeValuesOnly,
      options.charset,
      sideChannel2
    ));
  }
  var joined = keys.join(options.delimiter);
  var prefix = options.addQueryPrefix === true ? "?" : "";
  if (options.charsetSentinel) {
    if (options.charset === "iso-8859-1") {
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
var parseArrayValue = function(val, options) {
  if (val && typeof val === "string" && options.comma && val.indexOf(",") > -1) {
    return val.split(",");
  }
  return val;
};
var isoSentinel = "utf8=%26%2310003%3B";
var charsetSentinel = "utf8=%E2%9C%93";
var parseValues = function parseQueryStringValues(str, options) {
  var obj = { __proto__: null };
  var cleanStr = options.ignoreQueryPrefix ? str.replace(/^\?/, "") : str;
  var limit = options.parameterLimit === Infinity ? void 0 : options.parameterLimit;
  var parts = cleanStr.split(options.delimiter, limit);
  var skipIndex = -1;
  var i;
  var charset = options.charset;
  if (options.charsetSentinel) {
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
      key = options.decoder(part, defaults.decoder, charset, "key");
      val = options.strictNullHandling ? null : "";
    } else {
      key = options.decoder(part.slice(0, pos), defaults.decoder, charset, "key");
      val = utils.maybeMap(
        parseArrayValue(part.slice(pos + 1), options),
        function(encodedVal) {
          return options.decoder(encodedVal, defaults.decoder, charset, "value");
        }
      );
    }
    if (val && options.interpretNumericEntities && charset === "iso-8859-1") {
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
var parseObject = function(chain, val, options, valuesParsed) {
  var leaf = valuesParsed ? val : parseArrayValue(val, options);
  for (var i = chain.length - 1; i >= 0; --i) {
    var obj;
    var root2 = chain[i];
    if (root2 === "[]" && options.parseArrays) {
      obj = [].concat(leaf);
    } else {
      obj = options.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
      var cleanRoot = root2.charAt(0) === "[" && root2.charAt(root2.length - 1) === "]" ? root2.slice(1, -1) : root2;
      var index2 = parseInt(cleanRoot, 10);
      if (!options.parseArrays && cleanRoot === "") {
        obj = { 0: leaf };
      } else if (!isNaN(index2) && root2 !== cleanRoot && String(index2) === cleanRoot && index2 >= 0 && (options.parseArrays && index2 <= options.arrayLimit)) {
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
var parseKeys = function parseQueryStringKeys(givenKey, val, options, valuesParsed) {
  if (!givenKey) {
    return;
  }
  var key = options.allowDots ? givenKey.replace(/\.([^.[]+)/g, "[$1]") : givenKey;
  var brackets2 = /(\[[^[\]]*])/;
  var child = /(\[[^[\]]*])/g;
  var segment = options.depth > 0 && brackets2.exec(key);
  var parent = segment ? key.slice(0, segment.index) : key;
  var keys = [];
  if (parent) {
    if (!options.plainObjects && has.call(Object.prototype, parent)) {
      if (!options.allowPrototypes) {
        return;
      }
    }
    keys.push(parent);
  }
  var i = 0;
  while (options.depth > 0 && (segment = child.exec(key)) !== null && i < options.depth) {
    i += 1;
    if (!options.plainObjects && has.call(Object.prototype, segment[1].slice(1, -1))) {
      if (!options.allowPrototypes) {
        return;
      }
    }
    keys.push(segment[1]);
  }
  if (segment) {
    keys.push("[" + key.slice(segment.index) + "]");
  }
  return parseObject(keys, val, options, valuesParsed);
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
  var options = normalizeParseOptions(opts);
  if (str === "" || str === null || typeof str === "undefined") {
    return options.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
  }
  var tempObj = typeof str === "string" ? parseValues(str, options) : str;
  var obj = options.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
  var keys = Object.keys(tempObj);
  for (var i = 0; i < keys.length; ++i) {
    var key = keys[i];
    var newObj = parseKeys(key, tempObj[key], options, typeof str === "string");
    obj = utils.merge(obj, newObj, options);
  }
  if (options.allowSparse === true) {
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
function Http(options) {
  const _axios = axios.create(options);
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
if (typeof window !== "undefined") {
  let loadSvg = function() {
    var body = document.body;
    var svgDom = document.getElementById("__svg__icons__dom__");
    if (!svgDom) {
      svgDom = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svgDom.style.position = "absolute";
      svgDom.style.width = "0";
      svgDom.style.height = "0";
      svgDom.id = "__svg__icons__dom__";
      svgDom.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      svgDom.setAttribute("xmlns:link", "http://www.w3.org/1999/xlink");
    }
    svgDom.innerHTML = '<symbol class="icon" viewBox="0 0 1024 1024"  id="icon-card"><path d="M128 168v688a40 40 0 0 0 40 40h688a40 40 0 0 0 40-40V168a40 40 0 0 0-40-40H168a40 40 0 0 0-40 40zm72 32h624v624H200z" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-cascader-field"><path d="M661.377 411.07v64.595H314.175v395.654H871.32V475.665h-48.447V411.07h48.447c35.675 0 64.595 28.92 64.595 64.595v395.654c0 35.675-28.92 64.595-64.595 64.595H314.175c-35.675 0-64.6-28.92-64.6-64.595V475.665c0-35.675 28.925-64.595 64.6-64.595h347.202zm48.448-322.984c35.675 0 64.6 28.92 64.6 64.595v403.73c0 35.676-28.925 64.595-64.6 64.595H362.623v-64.594h347.202V152.68H152.68v403.73h48.447v64.595H152.68c-35.675 0-64.595-28.92-64.595-64.594V152.68c0-35.675 28.92-64.595 64.595-64.595h557.144z" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-checkbox-field"><path d="M897.94 896.77c6.259-6.278 10.257-14.835 10.257-24.531V147.672c0-9.118-3.998-18.235-10.257-24.533-6.277-6.258-14.815-9.696-24.51-9.696H149.644c-9.688 0-18.236 3.437-24.503 9.696-6.268 6.297-9.687 15.414-9.687 24.533V872.24c0 9.696 3.42 18.253 9.687 24.53 6.267 6.278 14.815 10.276 24.503 10.276h723.784c9.697 0 18.234-3.998 24.511-10.276zM149.645 61.52h723.784c23.933 0 45.586 9.697 60.98 25.111 15.397 15.974 25.073 37.666 25.073 61.04v724.567c0 23.97-9.676 45.643-25.073 61.056-15.394 15.396-37.047 25.093-60.98 25.093H149.645c-23.364 0-45.017-9.697-60.972-25.093-15.396-15.414-25.082-37.087-25.082-61.056V147.672c0-23.374 9.686-45.065 25.082-61.039 15.955-15.415 37.608-25.112 60.972-25.112z" /><path d="M417.42 698.27a23.556 23.556 0 0 1-16.668-6.9L259.5 550.12c-9.173-9.15-9.173-24.095 0-33.291 9.17-9.147 24.115-9.147 33.288 0l124.583 124.607 312.895-312.917c9.194-9.172 24.14-9.172 33.288 0 9.196 9.172 9.196 24.116 0 33.29L433.992 691.37c-4.618 4.645-10.643 6.9-16.666 6.9h.093z" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-correlation"><path d="M390.016 577.408a42.667 42.667 0 0 1 68.352-51.115 170.752 170.752 0 0 0 257.365 18.432l127.488-127.488a170.667 170.667 0 0 0-2.09-239.232 170.539 170.539 0 0 0-238.806-2.517l-73.386 72.96a42.667 42.667 0 1 1-60.16-60.501l73.813-73.387a256 256 0 0 1 361.472 362.496l-128 128a256.128 256.128 0 0 1-386.048-27.648zM629.035 440.96a42.667 42.667 0 0 1-68.352 51.115 170.752 170.752 0 0 0-257.366-18.432L175.83 601.13a170.667 170.667 0 0 0 2.091 239.232c65.835 65.834 172.288 66.773 238.72 2.602l72.96-72.96a42.624 42.624 0 1 1 60.33 60.331l-73.471 73.472a256 256 0 0 1-361.472-362.496l128-128a256.128 256.128 0 0 1 386.048 27.648zm309.632 113.707h42.666a42.667 42.667 0 0 1 0 85.333h-42.666a42.667 42.667 0 0 1 0-85.333zM768 725.333h213.333a42.667 42.667 0 0 1 0 85.334H768a42.667 42.667 0 0 1 0-85.334zM640 896h341.333a42.667 42.667 0 0 1 0 85.333H640A42.667 42.667 0 0 1 640 896z" fill="#FFF" /><path d="M390.016 577.408a42.667 42.667 0 0 1 68.352-51.115 170.752 170.752 0 0 0 257.365 18.432l127.488-127.488a170.667 170.667 0 0 0-2.09-239.232 170.539 170.539 0 0 0-238.806-2.517l-73.386 72.96a42.667 42.667 0 1 1-60.16-60.501l73.813-73.387a256 256 0 0 1 361.472 362.496l-128 128a256.128 256.128 0 0 1-386.048-27.648zM629.035 440.96a42.667 42.667 0 0 1-68.352 51.115 170.752 170.752 0 0 0-257.366-18.432L175.83 601.13a170.667 170.667 0 0 0 2.091 239.232c65.835 65.834 172.288 66.773 238.72 2.602l72.96-72.96a42.624 42.624 0 1 1 60.33 60.331l-73.471 73.472a256 256 0 0 1-361.472-362.496l128-128a256.128 256.128 0 0 1 386.048 27.648zm309.632 113.707h42.666a42.667 42.667 0 0 1 0 85.333h-42.666a42.667 42.667 0 0 1 0-85.333zM768 725.333h213.333a42.667 42.667 0 0 1 0 85.334H768a42.667 42.667 0 0 1 0-85.334zM640 896h341.333a42.667 42.667 0 0 1 0 85.333H640A42.667 42.667 0 0 1 640 896z" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-date-field"><defs><style>@font-face{font-family:feedback-iconfont;src:url(//at.alicdn.com/t/font_1031158_u69w8yhxdu.woff2?t=1630033759944) format("woff2"),url(//at.alicdn.com/t/font_1031158_u69w8yhxdu.woff?t=1630033759944) format("woff"),url(//at.alicdn.com/t/font_1031158_u69w8yhxdu.ttf?t=1630033759944) format("truetype")}</style></defs><path d="M339.196 811.5h61.399V467.667h-45.68c-1.965 10.484-6.14 19.325-12.526 26.524-6.385 7.207-14.084 13.102-23.086 17.683-9.01 4.59-19.08 7.86-30.208 9.824-11.135 1.965-22.594 2.947-34.383 2.947v44.207h84.484v242.646zm177.809-112.974c.322 18.012 3.109 34.383 8.35 49.118 5.234 14.735 12.848 27.346 22.84 37.821 9.985 10.484 22.426 18.589 37.33 24.315 14.897 5.725 32.334 8.595 52.311 8.595 16.37 0 31.927-2.455 46.663-7.368 14.735-4.912 27.668-11.865 38.805-20.874 11.128-9.003 19.97-19.97 26.524-32.91 6.546-12.932 9.823-27.583 9.823-43.961 0-22.264-5.487-41.175-16.454-56.731-10.975-15.55-26.279-25.297-45.926-29.227v-.982c16.7-5.895 28.98-15.304 36.839-28.244 7.859-12.932 11.788-28.075 11.788-45.434 0-15.058-3.116-28.404-9.331-40.032-6.225-11.62-14.49-21.198-24.805-28.735-10.315-7.528-21.942-13.262-34.875-17.191-12.94-3.93-26.116-5.894-39.54-5.894-17.362 0-32.91 2.947-46.664 8.841-13.752 5.894-25.465 14.084-35.12 24.56-9.662 10.483-17.275 22.84-22.839 37.084-5.572 14.244-8.68 29.717-9.333 46.417h55.996c-.33-8.842.653-17.437 2.947-25.787 2.287-8.35 5.81-15.88 10.56-22.595 4.743-6.707 10.723-12.034 17.929-15.963 7.199-3.93 15.718-5.895 25.541-5.895 15.718 0 28.566 4.421 38.56 13.263 9.984 8.842 14.98 20.63 14.98 35.366 0 10.484-2.21 19.325-6.63 26.524-4.42 7.206-10.237 12.855-17.436 16.946-7.207 4.098-15.396 6.962-24.56 8.596a129.354 129.354 0 0 1-27.506 1.965v41.75c11.128-.32 22.018 0 32.664.983 10.637.982 20.215 3.522 28.734 7.613 8.511 4.099 15.388 10.07 20.63 17.929 5.233 7.86 7.86 18.504 7.86 31.927 0 19.647-6.31 34.797-18.912 45.433-12.609 10.646-28.243 15.965-46.908 15.965-21.942 0-38.396-6.953-49.364-20.875-10.975-13.915-16.133-31.352-15.473-52.31h-55.998z" /><path d="M838.026 126.409H778.58V79.238c0-6.723-5.642-12.254-12.603-12.254h-34.219c-7.118 0-12.602 5.486-12.602 12.254v47.171H303.182V79.238c0-6.723-5.642-12.254-12.602-12.254h-34.22c-7.118 0-12.602 5.486-12.602 12.254v47.171h-59.446c-65.738 0-118.829 53.169-118.829 118.756v594.434c0 65.449 53.201 118.756 118.829 118.756h653.715c65.739 0 118.829-53.169 118.829-118.756V245.165c-.001-65.449-53.203-118.756-118.83-118.756zM897.43 839.6c0 32.806-26.523 59.332-59.403 59.332H184.311c-32.757 0-59.403-26.652-59.403-59.332V364.108h772.521V839.6zm0-534.917H124.908v-59.518c0-32.806 26.523-59.332 59.403-59.332h59.446v47.172c0 6.723 5.642 12.254 12.602 12.254h34.22c7.118 0 12.602-5.486 12.602-12.254v-47.172h415.973v47.172c0 6.723 5.643 12.254 12.602 12.254h34.22c7.119 0 12.602-5.486 12.602-12.254v-47.172h59.446c32.757 0 59.403 26.652 59.403 59.332v59.518z" /></symbol><symbol class="icon" viewBox="0 0 1194 1024"  id="icon-divider"><defs><style>@font-face{font-family:feedback-iconfont;src:url(//at.alicdn.com/t/font_1031158_u69w8yhxdu.woff2?t=1630033759944) format("woff2"),url(//at.alicdn.com/t/font_1031158_u69w8yhxdu.woff?t=1630033759944) format("woff"),url(//at.alicdn.com/t/font_1031158_u69w8yhxdu.ttf?t=1630033759944) format("truetype")}</style></defs><path d="M1152 469.333H42.667a42.667 42.667 0 0 0 0 85.334H1152a42.667 42.667 0 0 0 0-85.334zm-1109.333-384h256a42.667 42.667 0 0 0 42.666-42.666A42.667 42.667 0 0 0 298.667 0h-256A42.667 42.667 0 0 0 0 42.667a42.667 42.667 0 0 0 42.667 42.666zM128 938.667H42.667a42.667 42.667 0 0 0 0 85.333H128a42.667 42.667 0 0 0 0-85.333zM469.333 85.333h256A42.667 42.667 0 0 0 768 42.667 42.667 42.667 0 0 0 725.333 0h-256a42.667 42.667 0 0 0-42.666 42.667 42.667 42.667 0 0 0 42.666 42.666zM384 938.667h-85.333a42.667 42.667 0 0 0 0 85.333H384a42.667 42.667 0 0 0 0-85.333zm256 0h-85.333a42.667 42.667 0 0 0 0 85.333H640a42.667 42.667 0 0 0 0-85.333zm256 0h-85.333a42.667 42.667 0 0 0 0 85.333H896a42.667 42.667 0 0 0 0-85.333zm256 0h-85.333a42.667 42.667 0 0 0 0 85.333H1152a42.667 42.667 0 0 0 0-85.333zM896 85.333h256a42.667 42.667 0 0 0 42.667-42.666A42.667 42.667 0 0 0 1152 0H896a42.667 42.667 0 0 0-42.667 42.667A42.667 42.667 0 0 0 896 85.333z" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-docx"><path d="M288 938.667h618.667A10.667 10.667 0 0 0 917.333 928V298.667H736c-17.643 0-32-14.358-32-32V85.333H288A10.667 10.667 0 0 0 277.333 96v832A10.667 10.667 0 0 0 288 938.667z" fill="#FFF" /><path d="M912.917 277.333 725.333 89.75v176.918A10.667 10.667 0 0 0 736 277.333h176.917z" fill="#FFF" /><path d="M929.29 263.541 739.126 73.376A31.765 31.765 0 0 0 716.501 64H288c-17.643 0-32 14.357-32 32v832c0 17.643 14.357 32 32 32h618.667c17.642 0 32-14.357 32-32V286.165c0-8.533-3.339-16.576-9.376-22.624zM725.334 89.75l187.584 187.584H736a10.667 10.667 0 0 1-10.667-10.666V89.749zm181.334 848.918H288A10.667 10.667 0 0 1 277.333 928V96A10.667 10.667 0 0 1 288 85.333h416v181.334c0 17.642 14.357 32 32 32h181.333V928a10.667 10.667 0 0 1-10.666 10.667z" fill="#605E5C" opacity=".64" /><path d="M842.667 661.333H544v21.334h298.667a10.667 10.667 0 0 0 0-21.334z" fill="#103F91" /><path d="M842.667 597.333H544v21.334h298.667a10.667 10.667 0 0 0 0-21.334z" fill="#185ABD" /><path d="M544 554.667h298.667a10.667 10.667 0 1 0 0-21.334H544v21.334z" fill="#2B7CD3" /><path d="M842.667 469.333H544v21.334h298.667a10.667 10.667 0 0 0 0-21.334z" fill="#41A5EE" /><path d="M128 789.333h341.333A42.667 42.667 0 0 0 512 746.667V405.333a42.667 42.667 0 0 0-42.667-42.666H128a42.667 42.667 0 0 0-42.667 42.666v341.334A42.667 42.667 0 0 0 128 789.333z" fill="#185ABD" /><path d="M230.667 646.88c.704 5.568 1.162 10.421 1.386 14.57h.8a251.456 251.456 0 0 1 4.555-28.309l37.696-163.808h48.747l38.997 161.355c1.952 7.968 3.584 18.101 4.875 30.432h.65c.544-8.501 1.899-18.325 4.064-29.45l31.2-162.337H448L393.408 704h-51.84l-37.216-155.456c-1.077-4.48-2.304-10.315-3.659-17.515a204.437 204.437 0 0 1-2.517-15.701h-.64c-.437 3.819-1.28 9.493-2.528 17.013A434.656 434.656 0 0 1 292 549.035L257.067 704h-52.651l-55.083-234.667h45.174l33.962 164.139c.758 3.381 1.494 7.85 2.198 13.419z" fill="#F9F7F7" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-fileupload"><defs><style>@font-face{font-family:feedback-iconfont;src:url(//at.alicdn.com/t/font_1031158_u69w8yhxdu.woff2?t=1630033759944) format("woff2"),url(//at.alicdn.com/t/font_1031158_u69w8yhxdu.woff?t=1630033759944) format("woff"),url(//at.alicdn.com/t/font_1031158_u69w8yhxdu.ttf?t=1630033759944) format("truetype")}</style></defs><path d="M884.2 909.6H126.8c-38.6 0-70-31.4-70-70v-635c0-38.6 31.4-70 70-70h328.6c38.6 0 70 31.4 70 70 0 11-9 20-20 20s-20-9-20-20c0-16.6-13.4-30-30-30H126.8c-16.6 0-30 13.4-30 30v635c0 16.6 13.4 30 30 30h757.4c11 0 20 9 20 20s-8.8 20-20 20z" fill="#262435" /><path d="M884.2 909.6c-11 0-20-9-20-20s9-20 20-20c16.6 0 30-13.4 30-30V428.2c0-16.6-13.4-30-30-30H292.6c-16.6 0-30 13.4-30 30v268.6c0 11-9 20-20 20s-20-9-20-20V428.2c0-38.6 31.4-70 70-70h591.6c38.6 0 70 31.4 70 70v411.4c0 38.6-31.4 70-70 70zM734 295H555.8c-38.6 0-70-31.4-70-70v-10.4c0-11 9-20 20-20s20 9 20 20V225c0 16.6 13.4 30 30 30H734c11 0 20 9 20 20s-9 20-20 20z" fill="#262435" /><path d="M192.8 909.6H177c-11 0-20-9-20-20s9-20 20-20h15.8c16.6 0 30-13.4 30-30V671c0-11 9-20 20-20s20 9 20 20v168.6c-.2 38.6-31.4 70-70 70zM818 398.4c-11 0-20-9-20-20v-53.2c0-16.6-13.4-30-30-30h-90.4c-11 0-20-9-20-20s9-20 20-20H768c38.6 0 70 31.4 70 70v53.2c0 11-9 20-20 20zM598.2 764.6c-11 0-20-9-20-20V532.4c0-11 9-20 20-20s20 9 20 20v212.2c0 11-9 20-20 20z" fill="#262435" /><path d="M683.8 638c-5.2 0-10.2-2-14.2-5.8L584 546.6c-7.8-7.8-7.8-20.4 0-28.2 7.8-7.8 20.4-7.8 28.2 0L698 604c7.8 7.8 7.8 20.4 0 28.2-4 4-9 5.8-14.2 5.8z" fill="#262435" /><path d="M512.4 638c-5.2 0-10.2-2-14.2-5.8-7.8-7.8-7.8-20.4 0-28.2l85.8-85.8c7.8-7.8 20.4-7.8 28.2 0 7.8 7.8 7.8 20.4 0 28.2l-85.8 85.8c-3.8 4-8.8 5.8-14 5.8z" fill="#262435" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-grid"><defs><style>@font-face{font-family:feedback-iconfont;src:url(//at.alicdn.com/t/font_1031158_u69w8yhxdu.woff2?t=1630033759944) format("woff2"),url(//at.alicdn.com/t/font_1031158_u69w8yhxdu.woff?t=1630033759944) format("woff"),url(//at.alicdn.com/t/font_1031158_u69w8yhxdu.ttf?t=1630033759944) format("truetype")}</style></defs><path d="M794.17 147.91c45.16.2 81.71 36.76 81.92 81.92v564.34c-.2 45.16-36.76 81.71-81.92 81.92H229.83c-45.16-.2-81.71-36.76-81.92-81.92V229.83c.2-45.16 36.76-81.71 81.92-81.92h564.34m0-45.51H229.83c-70.09 0-127.43 57.34-127.43 127.43v564.34c0 70.08 57.34 127.43 127.43 127.43h564.34c70.08 0 127.43-57.34 127.43-127.43V229.83c0-70.09-57.34-127.43-127.43-127.43zm0 0" /><path d="M489.74 105.55h44.52v813.89h-44.52z" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-imgupload"><defs><style>@font-face{font-family:feedback-iconfont;src:url(//at.alicdn.com/t/font_1031158_u69w8yhxdu.woff2?t=1630033759944) format("woff2"),url(//at.alicdn.com/t/font_1031158_u69w8yhxdu.woff?t=1630033759944) format("woff"),url(//at.alicdn.com/t/font_1031158_u69w8yhxdu.ttf?t=1630033759944) format("truetype")}</style></defs><path d="M640 864H192c-53 0-96-43.1-96-96V128.1c0-53 43.1-96 96-96h640c53 0 96 43.1 96 96v448c0 17.7-14.3 32-32 32s-32-14.3-32-32v-448c0-17.7-14.4-32-32-32H192c-17.7 0-32 14.4-32 32V768c0 17.7 14.4 32 32 32h448c17.7 0 32 14.3 32 32s-14.3 32-32 32z" /><path d="M128 672c-8.2 0-16.4-3.1-22.6-9.4-12.5-12.5-12.5-32.8 0-45.3L264.8 458c29.2-29.2 73.7-36.5 110.7-18l173.6 86.8c12.3 6.2 27.1 3.8 36.8-6l287.4-287.4c12.5-12.5 32.8-12.5 45.3 0s12.5 32.8 0 45.3L631.2 566.1c-29.2 29.2-73.7 36.5-110.7 18l-173.6-86.8c-12.3-6.2-27.1-3.8-36.8 6L150.6 662.6c-6.2 6.3-14.4 9.4-22.6 9.4zM384 352c-52.9 0-96-43.1-96-96s43.1-96 96-96 96 43.1 96 96-43.1 96-96 96zm0-128c-17.6 0-32 14.4-32 32s14.4 32 32 32 32-14.4 32-32-14.4-32-32-32zM768 864c-17.7 0-32-14.3-32-32V640c0-17.7 14.3-32 32-32s32 14.3 32 32v192c0 17.7-14.3 32-32 32z" /><path d="M896 736c-7.9 0-15.7-2.9-21.9-8.7L768 627.7l-106.1 99.7c-12.9 12.1-33.1 11.5-45.2-1.4-12.1-12.9-11.5-33.1 1.4-45.2l112.2-105.4c9.2-11.3 23-17.9 37.7-17.9s28.5 6.6 37.7 17.9l112.2 105.4c12.9 12.1 13.5 32.4 1.4 45.2-6.3 6.6-14.8 10-23.3 10z" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-input-field"><path d="M896 224H128c-35.2 0-64 28.8-64 64v448c0 35.2 28.8 64 64 64h768c35.2 0 64-28.8 64-64V288c0-35.2-28.8-64-64-64zm0 480c0 19.2-12.8 32-32 32H160c-19.2 0-32-12.8-32-32V320c0-19.2 12.8-32 32-32h704c19.2 0 32 12.8 32 32v384z" /><path d="M224 352c-19.2 0-32 12.8-32 32v256c0 16 12.8 32 32 32s32-12.8 32-32V384c0-16-12.8-32-32-32z" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-layout"><path d="M781.692 208.636H242.367c-9.309 0-17.229 3.307-23.844 9.868-6.575 6.624-9.877 14.544-9.877 23.854v101.126h606.748V242.363c0-9.31-3.307-17.23-9.878-23.855-6.625-6.56-14.545-9.867-23.844-9.867h.02zm33.702 573.046V410.879H444.591v404.505h337.081c9.3 0 17.224-3.307 23.844-9.878 6.576-6.61 9.878-14.544 9.878-23.844v.02zm-438.208 33.702V410.88H208.65v370.803c0 9.314 3.303 17.264 9.873 23.83 6.615 6.62 14.535 9.892 23.844 9.892h134.82v-.02zM242.348 141.211h539.324c27.893 0 51.747 9.878 71.503 29.624 19.746 19.756 29.614 43.58 29.614 71.488v539.34c0 27.892-9.868 51.737-29.614 71.492-19.756 19.756-43.61 29.634-71.503 29.634H242.348c-27.913 0-51.748-9.878-71.503-29.634-19.756-19.755-29.634-43.605-29.634-71.493V242.328c0-27.913 9.878-51.737 29.634-71.493 19.755-19.746 43.59-29.624 71.503-29.624z" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-leave"><path d="M673.707 662.87A303.616 303.616 0 0 1 967.21 888.746a32 32 0 0 1-61.867 16.298 239.616 239.616 0 0 0-464.81 6.272 32 32 0 0 1-62.294-14.634 303.616 303.616 0 0 1 295.467-233.814zM404.608 53.332c79.915 0 155.733 27.52 216.363 77.056a32 32 0 0 1-40.448 49.579 278.315 278.315 0 1 0-299.99 464.853 32 32 0 0 1-28.586 57.259A342.315 342.315 0 0 1 404.608 53.333zM673.707 238.08a206.507 206.507 0 1 1 0 413.056 206.507 206.507 0 0 1 0-413.056zm0 64a142.507 142.507 0 1 0 0 285.056 142.507 142.507 0 0 0 0-285.056zm-297.814-90.283a32 32 0 0 1 31.702 27.648l.298 4.352v145.92a32 32 0 0 1-5.93 18.518l-3.158 3.84-96.597 99.157a32 32 0 0 1-48.896-41.003l3.03-3.626 87.551-89.856v-132.95a32 32 0 0 1 27.691-31.701l4.352-.299z" fill="#333" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-number-field"><defs><style>@font-face{font-family:feedback-iconfont;src:url(//at.alicdn.com/t/font_1031158_u69w8yhxdu.woff2?t=1630033759944) format("woff2"),url(//at.alicdn.com/t/font_1031158_u69w8yhxdu.woff?t=1630033759944) format("woff"),url(//at.alicdn.com/t/font_1031158_u69w8yhxdu.ttf?t=1630033759944) format("truetype")}</style></defs><path d="m801.207 662.22.793.78-267.383 267.617c-12.47 12.523-32.732 12.532-45.234.04-.007-.006-.014-.013 0-.04L222 663c24.7-24.722 64.611-24.987 89.637-.78l.793.78L512 862.745 711.57 663c24.7-24.722 64.61-24.987 89.637-.78zM489.383 93.342c12.377-12.367 32.359-12.482 44.858-.332l.376.372L802 361l-.04.04c-24.722 24.7-64.633 24.93-89.637.702l-.753-.742L512 161.255 312.39 361.04c-24.721 24.7-64.632 24.93-89.637.702L222 361 489.383 93.383c-.014-.027-.007-.034 0-.04z" fill-opacity=".65" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-radio-field"><path d="M512 65.983C266.08 65.983 65.983 266.08 65.983 512c0 245.952 200.065 446.017 446.017 446.017S958.017 757.952 958.017 512c0-245.92-200.065-446.017-446.017-446.017zm0 828.034c-210.656 0-382.017-171.392-382.017-382.017 0-210.656 171.36-382.017 382.017-382.017 210.625 0 382.017 171.36 382.017 382.017 0 210.625-171.392 382.017-382.017 382.017zM512 352C423.776 352 352 423.776 352 512s71.774 160 160 160 160-71.774 160-160-71.776-160-160-160z" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-select-field"><path d="M374.784 649.515a32 32 0 0 1 3.072 41.685l-3.115 3.584L225.28 843.947a32 32 0 0 1-37.845 5.504l-3.968-2.56-85.334-64a32 32 0 0 1 34.432-53.76l3.968 2.56 63.147 47.36 129.835-129.622a32 32 0 0 1 45.269.043zm531.37 75.818a32 32 0 0 1 4.31 63.702l-4.31.298h-448a32 32 0 0 1-4.351-63.744l4.352-.256h448zm.513-256a32 32 0 0 1 4.352 63.702l-4.352.298h-448a32 32 0 0 1-4.352-63.701l4.352-.299h448zm-531.84-331.776a32 32 0 0 1 2.986 41.686l-3.114 3.584-149.846 149.205a32 32 0 0 1-37.888 5.419l-3.925-2.56-84.907-64a32 32 0 0 1 34.518-53.675l3.968 2.56 62.72 47.275L329.6 137.472a32 32 0 0 1 45.227.085zm531.328 75.819a32 32 0 0 1 4.309 63.701l-4.31.299H459.35a32 32 0 0 1-4.352-63.744l4.352-.256h446.806z" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-text-field"><path d="M213.333 160c-4.821 0-9.472.64-13.824 1.792a32 32 0 0 1-16.554-61.824C192.683 97.408 202.88 96 213.333 96h33.195a32 32 0 0 1 0 64h-33.195zm133.931-32a32 32 0 0 1 32-32h66.347a32 32 0 1 1 0 64h-66.304a32 32 0 0 1-32-32zm199.125 0a32 32 0 0 1 32-32h66.347a32 32 0 0 1 0 64h-66.347a32 32 0 0 1-32-32zm199.083 0a32 32 0 0 1 32-32h33.195c10.453 0 20.65 1.365 30.378 3.968a32 32 0 1 1-16.554 61.867A53.419 53.419 0 0 0 810.667 160h-33.195a32 32 0 0 1-32-32zm-606.293 32.341a32 32 0 0 1 22.613 39.168A53.461 53.461 0 0 0 160 213.333v33.195a32 32 0 0 1-64 0v-33.195c0-10.453 1.365-20.65 3.968-30.378a32 32 0 0 1 39.168-22.614zm745.685 0a32 32 0 0 1 39.168 22.614c2.56 9.728 3.968 19.925 3.968 30.378v33.195a32 32 0 0 1-64 0v-33.195c0-4.821-.64-9.472-1.792-13.824a32 32 0 0 1 22.613-39.168zM128 347.221a32 32 0 0 1 32 32v66.39a32 32 0 1 1-64 0v-66.304a32 32 0 0 1 32-32zm768 0a32 32 0 0 1 32 32v66.39a32 32 0 1 1-64 0v-66.304a32 32 0 0 1 32-32zM128 546.432a32 32 0 0 1 32 32v66.347a32 32 0 0 1-64 0v-66.347a32 32 0 0 1 32-32zm768 0a32 32 0 0 1 32 32v66.347a32 32 0 0 1-64 0v-66.347a32 32 0 0 1 32-32zm0 199.083a32 32 0 0 1 32 32v33.152c0 10.453-1.365 20.65-3.968 30.378a32 32 0 1 1-61.867-16.554c1.195-4.352 1.835-8.96 1.835-13.824v-33.195a32 32 0 0 1 32-32zm-768 0a32 32 0 0 1 32 32v33.152c0 4.821.64 9.472 1.792 13.824a32 32 0 0 1-61.824 16.512A117.461 117.461 0 0 1 96 810.667v-33.195a32 32 0 0 1 32-32zm32.341 139.392a32 32 0 0 1 39.168-22.656 53.814 53.814 0 0 0 13.824 1.792h33.195a32 32 0 0 1 0 64h-33.195c-10.453 0-20.65-1.366-30.378-3.968a32 32 0 0 1-22.614-39.168zm703.318 0a32 32 0 0 1-22.614 39.168c-9.728 2.56-19.925 3.968-30.378 3.968h-33.195a32 32 0 0 1 0-64h33.195c4.821 0 9.472-.64 13.824-1.792a32 32 0 0 1 39.168 22.613zM347.307 896a32 32 0 0 1 32-32h66.346a32 32 0 1 1 0 64h-66.346a32 32 0 0 1-32-32zm199.125 0a32 32 0 0 1 32-32h66.347a32 32 0 0 1 0 64h-66.347a32 32 0 0 1-32-32zM341.333 352a32 32 0 0 0 0 64H480v266.667a32 32 0 0 0 64 0V416h138.667a32 32 0 0 0 0-64H341.333z" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-textarea-field"><path d="M896.4 173.1H128.9c-35.2 0-49 13.8-49 49v575.6c0 35.2 13.8 49 49 49h767.5c35.2 0 49-13.8 49-49V222.1c0-35.2-13.8-49-49-49zm0 592.6c0 16-12.8 32-32 32H160.9c-19.2 0-32-12.8-32-32V254.1c0-16 12.8-32 32-32h703.5c19.2 0 32 12.8 32 32v511.6z" /><path d="M710.2 766.7h141.5c8.1 0 14.7-6.6 14.7-14.7V610.4c0-1.3-1.6-2-2.6-1.1L709.1 764.1c-1 1-.3 2.6 1.1 2.6zm-503-172.4h-13.5c-10 0-18.2-8.2-18.2-18.2V291.8c0-10.2 8.4-18.6 18.6-18.6h12.8c10.2 0 18.6 8.4 18.6 18.6v284.3c-.1 10-8.3 18.2-18.3 18.2z" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-time-field"><defs><style>@font-face{font-family:feedback-iconfont;src:url(//at.alicdn.com/t/font_1031158_u69w8yhxdu.woff2?t=1630033759944) format("woff2"),url(//at.alicdn.com/t/font_1031158_u69w8yhxdu.woff?t=1630033759944) format("woff"),url(//at.alicdn.com/t/font_1031158_u69w8yhxdu.ttf?t=1630033759944) format("truetype")}</style></defs><path d="M942.4 476.8c-16-209.6-185.6-379.2-395.2-395.2-265.6-20.8-486.4 200-465.6 465.6 16 209.6 185.6 379.2 395.2 395.2 265.6 20.8 486.4-200 465.6-465.6zm-64 73.6c-17.6 172.8-156.8 312-328 328-233.6 22.4-427.2-171.2-404.8-404.8 17.6-172.8 156.8-312 328-328 233.6-22.4 427.2 171.2 404.8 404.8z" /><path d="M544 483.2V241.6c0-14.4-8-27.2-20.8-32-22.4-6.4-43.2 9.6-43.2 30.4v262.4c0 1.6 0 1.6 1.6 3.2 0 1.6 0 1.6 1.6 3.2 0 1.6 1.6 1.6 1.6 3.2s0 1.6 1.6 3.2 3.2 3.2 3.2 4.8L624 654.4c9.6 9.6 25.6 14.4 38.4 6.4 20.8-11.2 24-36.8 8-51.2L544 483.2z" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-xls"><path d="m26.947 696.212 79.064 77.177v-77.177z" fill="#5FB649" /><path d="M143.468 38.211a18.432 18.432 0 0 0-18.756 18.163v912.815c0 10.024 8.408 18.163 18.756 18.163h797.319c10.347 0 18.755-8.139 18.755-18.163V245.437a17.84 17.84 0 0 0-5.443-12.881L759.053 43.493a19.025 19.025 0 0 0-13.258-5.282H143.468zm797.319 985.466h-797.32c-31.043 0-56.211-24.415-56.211-54.488V56.374c0-30.073 25.168-54.38 56.212-54.38h602.327c14.875 0 29.157 5.713 39.72 15.953L980.508 207.01c10.563 10.24 16.492 24.037 16.492 38.48v723.753c0 30.073-25.17 54.434-56.212 54.434z" fill="#5FB649" /><path d="M761.317 20.049v178.014c0 18.109 15.037 32.876 33.738 33.2h182.488L761.317 20.048zm-22.474 602.759H586.159v-219.89h42.577v185.774h114.796l-4.69 34.116zm-280.091 2.91c-57.29 0-85.8-28.295-90.867-66.29h42.955c4.796 22.959 27.216 38.265 51.092 34.87 29.426 0 41.445-12.127 41.445-29.75 0-17.624-10.887-28.727-52.116-38.158-58.8-13.474-74.914-33.954-74.914-63.92 0-36.324 27.917-62.679 80.573-62.679 58.044 0 81.488 31.097 84.614 61.98h-43.008c-2.802-15.469-12.395-30.72-42.9-30.72-22.474 0-35.57 9.43-35.57 26.893 0 17.408 10.67 23.983 48.343 32.498 65.536 15.252 78.848 39.235 78.848 69.2-.162 38.482-29.965 66.076-88.387 66.076zm-152.845-2.91-52.656-81.92-53.787 81.92h-46.08l74.914-110.97-73.405-108.92h50.23l49.584 77.338 51.361-77.339h45.38l-73.62 105.31 76.8 114.58h-48.721zm526.605-293.996H64.404a38.05 38.05 0 0 0-26.462 10.617 35.732 35.732 0 0 0-10.995 25.708v330.536h805.565a38.104 38.104 0 0 0 26.516-10.67 35.786 35.786 0 0 0 10.94-25.655V365.083a35.786 35.786 0 0 0-10.94-25.654 38.05 38.05 0 0 0-26.516-10.617z" fill="#5FB649" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-xlsx"><path d="M743.36 0 1024 282.453v656.214A85.333 85.333 0 0 1 938.667 1024H213.333A85.333 85.333 0 0 1 128 938.667V832H42.667A42.667 42.667 0 0 1 0 789.333V426.667A42.667 42.667 0 0 1 42.667 384H128V85.333A85.333 85.333 0 0 1 213.333 0H743.36zm-26.645 64H213.333A21.333 21.333 0 0 0 192 85.333V384h640a42.667 42.667 0 0 1 42.667 42.667v362.666A42.667 42.667 0 0 1 832 832H192v106.667A21.333 21.333 0 0 0 213.333 960h725.334A21.333 21.333 0 0 0 960 938.667V308.82l-10.09-10.154H823.38a98.048 98.048 0 0 1-98.048-98.048V72.683L716.715 64z" fill="#6BB103" /><path d="M40.917 472.49h51.307l60.288 96.769L212.8 472.49h51.307L177.62 604.97l92.246 141.696H218.56l-66.027-105.984-66.048 105.984H35.2l91.499-141.696-85.76-132.48zm228.928 0h44.288v235.777h83.712v38.4h-128V472.49zm222.87-5.375c27.285 0 48.725 6.528 64 19.968 16.234 14.208 25.664 36.48 27.946 66.432h-37.696c-3.242-16.896-9.429-29.184-17.877-36.48-8.448-7.68-21.44-11.136-38.336-11.136-14.613 0-25.664 2.304-33.45 7.296-9.75 5.76-14.294 15.36-14.294 28.416 0 11.52 5.184 21.12 16.235 28.032 4.885 3.072 18.197 8.832 39.637 16.896 31.51 11.52 51.648 20.736 60.757 26.88 20.139 14.208 30.208 33.792 30.208 59.136 0 24.576-8.106 44.16-24.362 58.368-16.256 13.824-39.318 21.12-68.886 21.12-28.586 0-50.986-6.528-66.922-19.584-19.478-16.128-30.208-41.472-31.83-76.416h37.675c2.603 20.736 8.79 35.712 18.859 44.544 9.088 7.68 23.061 11.904 42.24 11.904 16.874 0 30.506-3.456 40.277-9.984 9.75-6.912 14.933-15.744 14.933-27.264 0-14.592-7.466-26.112-21.76-34.56-4.544-2.688-19.498-8.832-45.162-18.048-28.587-10.752-46.443-18.432-53.27-23.04-17.877-12.672-26.645-31.104-26.645-55.296s8.448-43.392 25.984-57.216c16.256-13.44 36.715-19.968 61.739-19.968zm102.869 5.376h51.307l60.288 96.768 60.288-96.768h51.306l-86.485 132.48 92.245 141.696h-51.306L707.2 640.683l-66.048 105.984h-51.285l91.498-141.696-85.76-132.48z" fill="#FFF" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-file-7z"><path d="M192 384h640a42.667 42.667 0 0 1 42.667 42.667v362.666A42.667 42.667 0 0 1 832 832H192v106.667A21.333 21.333 0 0 0 213.333 960h725.334A21.333 21.333 0 0 0 960 938.667V308.82l-10.09-10.154H823.38a98.048 98.048 0 0 1-98.048-98.048V72.66L716.715 64H213.333A21.333 21.333 0 0 0 192 85.333V384zm-64 448H42.667A42.667 42.667 0 0 1 0 789.333V426.667A42.667 42.667 0 0 1 42.667 384H128V85.333A85.333 85.333 0 0 1 213.333 0H743.36L1024 282.453v656.214A85.333 85.333 0 0 1 938.667 1024H213.333A85.333 85.333 0 0 1 128 938.667V832zm91.99-359.51v40.705h140.16l-98.305 233.472h47.616l96-238.08V472.49H219.99zm221.951 0v38.4h147.072L430.421 711.34v35.328h226.176v-38.4H489.173l158.208-200.064V472.49h-205.44z" fill="#57C1FF" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-file-ai"><path d="M192 384h640a42.667 42.667 0 0 1 42.667 42.667v362.666A42.667 42.667 0 0 1 832 832H192v106.667A21.333 21.333 0 0 0 213.333 960h725.334A21.333 21.333 0 0 0 960 938.667V308.82l-10.09-10.154H823.38a98.048 98.048 0 0 1-98.048-98.048V72.66L716.715 64H213.333A21.333 21.333 0 0 0 192 85.333V384zm-64 448H42.667A42.667 42.667 0 0 1 0 789.333V426.667A42.667 42.667 0 0 1 42.667 384H128V85.333A85.333 85.333 0 0 1 213.333 0H743.36L1024 282.453v656.214A85.333 85.333 0 0 1 938.667 1024H213.333A85.333 85.333 0 0 1 128 938.667V832zm213.12-359.51L236.288 746.668h48l24.96-68.736h114.816l24.96 68.736h48L392.192 472.49H341.12zm-18.432 168.577 43.392-120.192h1.536l43.008 120.192h-87.936zM523.904 472.49v274.176h44.928V472.49h-44.928z" fill="#FF8400" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-file-csv"><path d="M743.36 0 1024 282.453v656.214A85.333 85.333 0 0 1 938.667 1024H213.333A85.333 85.333 0 0 1 128 938.667V832H42.667A42.667 42.667 0 0 1 0 789.333V426.667A42.667 42.667 0 0 1 42.667 384H128V85.333A85.333 85.333 0 0 1 213.333 0H743.36zm-26.645 64H213.333A21.333 21.333 0 0 0 192 85.333V384h640a42.667 42.667 0 0 1 42.667 42.667v362.666A42.667 42.667 0 0 1 832 832H192v106.667A21.333 21.333 0 0 0 213.333 960h725.334A21.333 21.333 0 0 0 960 938.667V308.82l-10.09-10.154H823.38a98.048 98.048 0 0 1-98.048-98.048V72.683L716.715 64zM191.189 467.115c-43.776 0-77.184 14.208-100.224 43.392-20.352 25.344-30.336 58.752-30.336 99.456 0 41.472 9.6 74.496 29.184 99.072 22.272 28.416 56.448 43.008 102.144 43.008 29.568 0 54.912-8.448 76.032-25.344 22.656-18.048 36.864-43.008 43.008-75.264h-43.776c-5.376 20.736-14.592 36.48-27.648 46.848-12.288 9.216-28.416 14.208-48 14.208-29.952 0-52.224-9.6-66.432-28.032-13.056-17.28-19.584-42.24-19.584-74.496 0-31.488 6.528-56.064 19.968-73.728 14.592-19.968 36.096-29.568 64.896-29.568 19.2 0 34.944 3.84 47.232 12.288 12.672 8.448 21.12 21.504 25.728 39.552h43.776c-4.224-27.648-16.128-49.92-36.096-66.048-20.736-16.896-47.616-25.344-79.872-25.344zm258.816 0c-29.568 0-53.76 6.528-72.96 19.968-20.736 13.824-30.72 33.024-30.72 57.216s10.368 42.624 31.488 55.296c8.064 4.608 29.184 12.288 62.976 23.04 30.336 9.216 48 15.36 53.376 18.048 16.896 8.448 25.728 19.968 25.728 34.56 0 11.52-6.144 20.352-17.664 27.264-11.52 6.528-27.648 9.984-47.616 9.984-22.656 0-39.168-4.224-49.92-11.904-11.904-8.832-19.2-23.808-22.272-44.544h-44.544c1.92 34.944 14.592 60.288 37.632 76.416 18.816 13.056 45.312 19.584 79.104 19.584 34.944 0 62.208-7.296 81.408-21.12 19.2-14.208 28.8-33.792 28.8-58.368 0-25.344-11.904-44.928-35.712-59.136-10.752-6.144-34.56-15.36-71.808-26.88-25.344-8.064-41.088-13.824-46.848-16.896-13.056-6.912-19.2-16.512-19.2-28.032 0-13.056 5.376-22.656 16.896-28.416 9.216-4.992 22.272-7.296 39.552-7.296 19.968 0 35.328 3.456 45.312 11.136 9.984 7.296 17.28 19.584 21.12 36.48h44.544c-2.688-29.952-13.824-52.224-33.024-66.432-18.048-13.44-43.392-19.968-75.648-19.968zm177.024 5.376h-48.768l97.536 274.176h54.144l97.536-274.176H778.71l-75.264 223.488h-1.152L627.03 472.49z" fill="#FE136C" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-file-doc"><path d="M192 384h640a42.667 42.667 0 0 1 42.667 42.667v362.666A42.667 42.667 0 0 1 832 832H192v106.667A21.333 21.333 0 0 0 213.333 960h725.334A21.333 21.333 0 0 0 960 938.667V308.82l-10.09-10.154H823.38a98.048 98.048 0 0 1-98.048-98.048V72.66L716.715 64H213.333A21.333 21.333 0 0 0 192 85.333V384zm-64 448H42.667A42.667 42.667 0 0 1 0 789.333V426.667A42.667 42.667 0 0 1 42.667 384H128V85.333A85.333 85.333 0 0 1 213.333 0H743.36L1024 282.453v656.214A85.333 85.333 0 0 1 938.667 1024H213.333A85.333 85.333 0 0 1 128 938.667V832zM65.92 472.49v274.177h91.35c40.597 0 71.04-12.288 92.053-36.864 19.946-23.424 30.101-56.832 30.101-100.224 0-43.776-10.155-77.184-30.101-100.224-20.992-24.576-51.456-36.864-92.054-36.864H65.92zm40.96 38.4h42.667c31.146 0 53.909 7.68 68.266 23.425 13.995 15.36 20.992 40.704 20.992 75.264 0 33.792-6.997 58.752-21.013 74.88-14.336 15.744-37.099 23.808-68.245 23.808H106.88V510.89zm322.005-43.775c-38.506 0-68.608 13.44-90.304 41.088-21.013 26.112-31.146 59.904-31.146 101.76 0 41.472 10.133 75.264 31.146 101.376 21.696 26.88 51.798 40.704 90.304 40.704 38.144 0 68.246-13.44 90.304-40.32 20.992-25.728 31.488-59.52 31.488-101.76s-10.496-76.416-31.488-102.144c-22.058-27.264-52.16-40.704-90.304-40.704zm0 39.552c25.899 0 45.846 8.832 59.84 27.264 13.654 18.432 20.651 43.776 20.651 76.032s-6.997 57.216-20.65 75.264c-13.995 18.048-33.942 27.264-59.84 27.264-25.9 0-46.209-9.6-60.203-28.416-13.654-18.432-20.31-43.008-20.31-74.112 0-31.488 6.656-56.064 20.31-74.496 14.336-19.2 34.304-28.8 60.202-28.8zm268.8-39.552c-39.893 0-70.357 14.208-91.349 43.392-18.56 25.344-27.648 58.752-27.648 99.456 0 41.472 8.747 74.496 26.603 99.072 20.288 28.416 51.434 43.008 93.098 43.008 26.944 0 50.048-8.448 69.291-25.344 20.65-18.048 33.6-43.008 39.21-75.264h-39.893c-4.906 20.736-13.312 36.48-25.216 46.848-11.2 9.216-25.898 14.208-43.733 14.208-27.307 0-47.616-9.6-60.565-28.032-11.904-17.28-17.856-42.24-17.856-74.496 0-31.488 5.973-56.064 18.218-73.728 13.291-19.968 32.896-29.568 59.136-29.568 17.494 0 31.851 3.84 43.051 12.288 11.563 8.448 19.264 21.504 23.467 39.552h39.893c-3.84-27.648-14.72-49.92-32.896-66.048-18.901-16.896-43.413-25.344-72.81-25.344z" fill="#3878DE" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-file-docx"><path d="M743.36 0 1024 282.453v656.214A85.333 85.333 0 0 1 938.667 1024H213.333A85.333 85.333 0 0 1 128 938.667V832H42.667A42.667 42.667 0 0 1 0 789.333V426.667A42.667 42.667 0 0 1 42.667 384H128V85.333A85.333 85.333 0 0 1 213.333 0H743.36zm-26.645 64H213.333A21.333 21.333 0 0 0 192 85.333V384h640a42.667 42.667 0 0 1 42.667 42.667v362.666A42.667 42.667 0 0 1 832 832H192v106.667A21.333 21.333 0 0 0 213.333 960h725.334A21.333 21.333 0 0 0 960 938.667V308.82l-10.09-10.154H823.38a98.048 98.048 0 0 1-98.048-98.048V72.683L716.715 64z" fill="#3878FF" /><path d="M58.475 472.49h70.57c31.36 0 54.87 12.289 71.104 36.865 15.403 23.04 23.254 56.448 23.254 100.224 0 43.392-7.851 76.8-23.254 100.224-16.213 24.576-39.744 36.864-71.104 36.864H58.453V472.49zm31.637 38.4v197.377h32.981c24.064 0 41.643-8.064 52.715-23.808 10.816-16.128 16.213-41.088 16.213-74.88 0-34.56-5.397-59.904-16.213-75.264-11.093-15.744-28.65-23.424-52.715-23.424H90.112zm248.747-43.775c29.44 0 52.693 13.44 69.738 40.704 16.214 25.728 24.32 59.904 24.32 102.144s-8.106 76.032-24.32 101.76c-17.024 26.88-40.277 40.32-69.76 40.32-29.738 0-52.992-13.824-69.76-40.704-16.213-26.112-24.042-59.904-24.042-101.376 0-41.856 7.829-75.648 24.042-101.76 16.768-27.648 40.022-41.088 69.76-41.088zm0 39.552c-20.032 0-35.435 9.6-46.507 28.8-10.56 18.432-15.701 43.008-15.701 74.496 0 31.104 5.141 55.68 15.68 74.112 10.816 18.816 26.496 28.416 46.506 28.416 20.011 0 35.414-9.216 46.23-27.264 10.56-18.048 15.957-43.008 15.957-75.264s-5.397-57.6-15.957-76.032c-10.816-18.432-26.219-27.264-46.23-27.264zm207.616-39.552c22.72 0 41.642 8.448 56.234 25.344 14.08 16.128 22.443 38.4 25.43 66.048h-30.827c-3.243-18.048-9.195-31.104-18.133-39.552-8.64-8.448-19.712-12.288-33.238-12.288-20.266 0-35.413 9.6-45.696 29.568-9.45 17.664-14.058 42.24-14.058 73.728 0 32.256 4.608 57.216 13.781 74.496 10.027 18.432 25.685 28.032 46.784 28.032 13.781 0 25.152-4.992 33.792-14.208 9.195-10.368 15.68-26.112 19.477-46.848h30.806c-4.31 32.256-14.315 57.216-30.272 75.264-14.87 16.896-32.726 25.344-53.547 25.344-32.15 0-56.213-14.592-71.893-43.008-13.803-24.576-20.566-57.6-20.566-99.072 0-40.704 7.04-74.112 21.376-99.456 16.214-29.184 39.744-43.392 70.55-43.392zm100.842 5.376h38.678l45.418 96.768 45.419-96.768h38.656l-65.152 132.48 69.483 141.696h-38.656l-49.75-105.984-49.749 105.984h-38.677l68.928-141.696-64.619-132.48z" fill="#FFF" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-file-gif"><path d="M192 384h640a42.667 42.667 0 0 1 42.667 42.667v362.666A42.667 42.667 0 0 1 832 832H192v106.667A21.333 21.333 0 0 0 213.333 960h725.334A21.333 21.333 0 0 0 960 938.667V308.82l-10.09-10.154H823.38a98.048 98.048 0 0 1-98.048-98.048V72.66L716.715 64H213.333A21.333 21.333 0 0 0 192 85.333V384zm-64 448H42.667A42.667 42.667 0 0 1 0 789.333V426.667A42.667 42.667 0 0 1 42.667 384H128V85.333A85.333 85.333 0 0 1 213.333 0H743.36L1024 282.453v656.214A85.333 85.333 0 0 1 938.667 1024H213.333A85.333 85.333 0 0 1 128 938.667V832zm149.013-364.885c-40.704 0-72.96 13.824-96.768 42.24-22.656 26.496-33.792 60.288-33.792 101.376 0 40.704 11.136 74.112 33.792 99.84 24.192 27.648 57.984 41.472 101.76 41.472 24.576 0 46.464-3.072 66.432-9.216 18.816-6.144 35.328-14.592 49.92-26.112V600.747H280.853v38.4h72.576v56.448c-9.216 5.376-18.816 9.6-29.568 12.672a142.57 142.57 0 0 1-36.864 4.608c-33.408 0-57.984-9.216-73.728-27.648-14.592-17.28-21.888-42.24-21.888-74.496 0-33.792 8.064-59.52 24.576-77.952 14.976-17.664 35.328-26.112 61.056-26.112 20.736 0 37.632 4.224 50.304 13.056 12.288 8.832 20.736 21.888 24.576 39.552h45.312c-4.992-30.72-17.28-53.376-36.864-68.736-20.352-15.744-48-23.424-83.328-23.424zm171.264 5.376v274.176h44.928V472.49h-44.928zm98.688 0v274.176h44.928V625.323H725.91v-38.4H591.893V510.89h142.08v-38.4H546.965z" fill="#84DC00" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-file-html"><path d="M192 384h640a42.667 42.667 0 0 1 42.667 42.667v362.666A42.667 42.667 0 0 1 832 832H192v106.667A21.333 21.333 0 0 0 213.333 960h725.334A21.333 21.333 0 0 0 960 938.667V308.82l-10.09-10.154H823.38a98.048 98.048 0 0 1-98.048-98.048V72.66L716.715 64H213.333A21.333 21.333 0 0 0 192 85.333V384zm-64 448H42.667A42.667 42.667 0 0 1 0 789.333V426.667A42.667 42.667 0 0 1 42.667 384H128V85.333A85.333 85.333 0 0 1 213.333 0H743.36L1024 282.453v656.214A85.333 85.333 0 0 1 938.667 1024H213.333A85.333 85.333 0 0 1 128 938.667V832zM64 472.49v274.177h37.227V625.323h93.866v121.344h37.248V472.49h-37.248v114.432h-93.866V472.49H64zm195.37 0v38.4h52.545v235.777h37.248V510.89h52.522v-38.4H259.392zm169.387 0v274.177h37.227V557.739h1.28l66.795 188.928h32.128l66.837-188.928h1.28v188.928h37.227V472.49h-43.606l-77.013 215.04h-1.28L472.32 472.49h-43.605zm287.36 0v274.177H832v-38.4h-78.976V472.49h-36.907z" fill="#6CB600" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-file-mp3"><path d="M192 384h640a42.667 42.667 0 0 1 42.667 42.667v362.666A42.667 42.667 0 0 1 832 832H192v106.667A21.333 21.333 0 0 0 213.333 960h725.334A21.333 21.333 0 0 0 960 938.667V308.82l-10.09-10.154H823.38a98.048 98.048 0 0 1-98.048-98.048V72.66L716.715 64H213.333A21.333 21.333 0 0 0 192 85.333V384zm-64 448H42.667A42.667 42.667 0 0 1 0 789.333V426.667A42.667 42.667 0 0 1 42.667 384H128V85.333A85.333 85.333 0 0 1 213.333 0H743.36L1024 282.453v656.214A85.333 85.333 0 0 1 938.667 1024H213.333A85.333 85.333 0 0 1 128 938.667V832zM84.224 472.49v274.177h41.003V557.739h1.408l73.6 188.928h35.413l73.6-188.928h1.387v188.928h41.002V472.49h-48l-84.821 215.04h-1.408l-85.163-215.04H84.224zm316.48 0v274.177h41.003V641.45h62.037c60.97 0 91.477-28.416 91.477-84.864 0-56.064-30.506-84.096-90.773-84.096H400.704zm41.003 38.4h59.584c17.877 0 31.189 3.457 39.594 10.753 8.427 6.912 12.971 18.432 12.971 34.944 0 16.512-4.203 28.416-12.608 35.712-8.427 6.912-21.739 10.752-39.957 10.752h-59.584v-92.16zm271.616-43.775c-24.534 0-44.864 7.296-60.63 22.656-16.832 15.36-25.941 36.864-28.032 64.512h40.299c1.408-16.512 6.315-28.8 14.72-36.864 8.064-8.064 19.285-11.904 34.005-11.904 14.358 0 25.216 3.456 32.576 10.368 6.678 6.912 10.176 16.896 10.176 30.336 0 13.44-3.84 23.808-11.221 30.72-7.701 6.912-18.923 10.368-33.643 10.368H694.06v33.792h17.514c16.128 0 28.374 3.456 36.8 11.136 8.406 7.296 12.971 18.816 12.971 34.56 0 13.056-4.203 23.808-12.267 32.64-9.109 9.6-21.738 14.592-37.504 14.592-14.378 0-25.941-4.608-34.688-13.44-9.813-9.6-14.72-23.424-15.424-41.088h-41.728c2.091 30.72 11.904 54.528 29.44 70.656 15.766 14.592 36.8 21.888 62.72 21.888 27.35 0 49.43-8.448 66.24-24.96 16.128-16.128 24.192-36.864 24.192-62.208 0-16.128-4.202-29.568-12.608-39.936-7.722-9.984-19.285-17.28-34.005-22.272 27.69-9.984 41.707-29.952 41.707-59.904 0-23.808-7.702-42.24-22.784-55.68-15.424-13.44-36.096-19.968-61.334-19.968z" fill="#474DE2" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-file-mp4"><path d="M192 384h640a42.667 42.667 0 0 1 42.667 42.667v362.666A42.667 42.667 0 0 1 832 832H192v106.667A21.333 21.333 0 0 0 213.333 960h725.334A21.333 21.333 0 0 0 960 938.667V308.82l-10.09-10.154H823.38a98.048 98.048 0 0 1-98.048-98.048V72.66L716.715 64H213.333A21.333 21.333 0 0 0 192 85.333V384zm-64 448H42.667A42.667 42.667 0 0 1 0 789.333V426.667A42.667 42.667 0 0 1 42.667 384H128V85.333A85.333 85.333 0 0 1 213.333 0H743.36L1024 282.453v656.214A85.333 85.333 0 0 1 938.667 1024H213.333A85.333 85.333 0 0 1 128 938.667V832zM88.064 472.49v274.177h40.619V557.739h1.386l72.875 188.928h35.072l72.875-188.928h1.386v188.928h40.619V472.49h-47.573l-83.968 215.04h-1.408l-84.331-215.04H88.064zm313.43 0v274.177h40.597V641.45h61.44c60.373 0 90.581-28.416 90.581-84.864 0-56.064-30.187-84.096-89.899-84.096h-102.72zm40.597 38.4h59.008c17.706 0 30.89 3.457 39.21 10.753 8.32 6.912 12.843 18.432 12.843 34.944 0 16.512-4.16 28.416-12.48 35.712-8.32 6.912-21.525 10.752-39.573 10.752H442.09v-92.16zm290.176-38.4-121.152 172.8v42.625h119.744v58.752h38.528v-58.752h36.8v-35.712h-36.8V472.49h-37.12zm-2.432 56.833h1.024v122.88h-86.763l85.739-122.88z" fill="#3482F0" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-file-png"><path d="M192 384h640a42.667 42.667 0 0 1 42.667 42.667v362.666A42.667 42.667 0 0 1 832 832H192v106.667A21.333 21.333 0 0 0 213.333 960h725.334A21.333 21.333 0 0 0 960 938.667V308.82l-10.09-10.154H823.38a98.048 98.048 0 0 1-98.048-98.048V72.66L716.715 64H213.333A21.333 21.333 0 0 0 192 85.333V384zm-64 448H42.667A42.667 42.667 0 0 1 0 789.333V426.667A42.667 42.667 0 0 1 42.667 384H128V85.333A85.333 85.333 0 0 1 213.333 0H743.36L1024 282.453v656.214A85.333 85.333 0 0 1 938.667 1024H213.333A85.333 85.333 0 0 1 128 938.667V832zM92.31 472.49v274.177h40.32V641.45h61.013c59.989 0 89.962-28.416 89.962-84.864 0-56.064-29.973-84.096-89.28-84.096H92.31zm40.32 38.4h58.602c17.579 0 30.677 3.457 38.955 10.753 8.277 6.912 12.757 18.432 12.757 34.944 0 16.512-4.139 28.416-12.416 35.712-8.277 6.912-21.376 10.752-39.296 10.752h-58.603v-92.16zm185.45-38.4v274.177h40.32V546.219h1.387l123.072 200.448h39.296V472.49h-40.662v197.76h-1.365L358.443 472.49h-40.32zm359.19-5.375c-36.523 0-65.494 13.824-86.87 42.24-20.33 26.496-30.315 60.288-30.315 101.376 0 40.704 9.984 74.112 30.315 99.84 21.717 27.648 52.053 41.472 91.35 41.472 22.08 0 41.727-3.072 59.647-9.216a138.027 138.027 0 0 0 44.8-26.112V600.747h-105.45v38.4h65.152v56.448a108.373 108.373 0 0 1-26.539 12.672 115.67 115.67 0 0 1-33.088 4.608c-29.995 0-52.053-9.216-66.197-27.648-13.099-17.28-19.627-42.24-19.627-74.496 0-33.792 7.21-59.52 22.037-77.952 13.44-17.664 31.723-26.112 54.827-26.112 18.603 0 33.77 4.224 45.141 13.056 11.03 8.832 18.624 21.888 22.059 39.552h40.683c-4.48-30.72-15.51-53.376-33.088-68.736-18.283-15.744-43.094-23.424-74.816-23.424z" fill="#FCCC00" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-file-ppt"><path d="M192 384h640a42.667 42.667 0 0 1 42.667 42.667v362.666A42.667 42.667 0 0 1 832 832H192v106.667A21.333 21.333 0 0 0 213.333 960h725.334A21.333 21.333 0 0 0 960 938.667V308.82l-10.09-10.154H823.38a98.048 98.048 0 0 1-98.048-98.048V72.66L716.715 64H213.333A21.333 21.333 0 0 0 192 85.333V384zm-64 448H42.667A42.667 42.667 0 0 1 0 789.333V426.667A42.667 42.667 0 0 1 42.667 384H128V85.333A85.333 85.333 0 0 1 213.333 0H743.36L1024 282.453v656.214A85.333 85.333 0 0 1 938.667 1024H213.333A85.333 85.333 0 0 1 128 938.667V832zM94.613 472.49v274.177h44.928V641.45h67.968c66.816 0 100.224-28.416 100.224-84.864 0-56.064-33.408-84.096-99.456-84.096H94.613zm44.928 38.4h65.28c19.584 0 34.176 3.457 43.392 10.753 9.216 6.912 14.208 18.432 14.208 34.944 0 16.512-4.608 28.416-13.824 35.712-9.216 6.912-23.808 10.752-43.776 10.752h-65.28v-92.16zm206.592-38.4v274.177h44.928V641.45h67.968c66.816 0 100.224-28.416 100.224-84.864 0-56.064-33.408-84.096-99.456-84.096H346.133zm44.928 38.4h65.28c19.584 0 34.176 3.457 43.392 10.753 9.216 6.912 14.208 18.432 14.208 34.944 0 16.512-4.608 28.416-13.824 35.712-9.216 6.912-23.808 10.752-43.776 10.752h-65.28v-92.16zm185.472-38.4v38.4h89.856v235.777h44.928V510.89h89.856v-38.4h-224.64z" fill="#F85207" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-file-psd"><path d="M192 384h640a42.667 42.667 0 0 1 42.667 42.667v362.666A42.667 42.667 0 0 1 832 832H192v106.667A21.333 21.333 0 0 0 213.333 960h725.334A21.333 21.333 0 0 0 960 938.667V308.82l-10.09-10.154H823.38a98.048 98.048 0 0 1-98.048-98.048V72.66L716.715 64H213.333A21.333 21.333 0 0 0 192 85.333V384zm-64 448H42.667A42.667 42.667 0 0 1 0 789.333V426.667A42.667 42.667 0 0 1 42.667 384H128V85.333A85.333 85.333 0 0 1 213.333 0H743.36L1024 282.453v656.214A85.333 85.333 0 0 1 938.667 1024H213.333A85.333 85.333 0 0 1 128 938.667V832zM75.221 472.49v274.177h44.928V641.45h67.968c66.816 0 100.224-28.416 100.224-84.864 0-56.064-33.408-84.096-99.456-84.096H75.221zm44.928 38.4h65.28c19.584 0 34.176 3.457 43.392 10.753 9.216 6.912 14.208 18.432 14.208 34.944 0 16.512-4.608 28.416-13.824 35.712-9.216 6.912-23.808 10.752-43.776 10.752h-65.28v-92.16zm303.36-43.775c-29.568 0-53.76 6.528-72.96 19.968-20.736 13.824-30.72 33.024-30.72 57.216s10.368 42.624 31.488 55.296c8.064 4.608 29.184 12.288 62.976 23.04 30.336 9.216 48 15.36 53.376 18.048 16.896 8.448 25.728 19.968 25.728 34.56 0 11.52-6.144 20.352-17.664 27.264-11.52 6.528-27.648 9.984-47.616 9.984-22.656 0-39.168-4.224-49.92-11.904-11.904-8.832-19.2-23.808-22.272-44.544h-44.544c1.92 34.944 14.592 60.288 37.632 76.416 18.816 13.056 45.312 19.584 79.104 19.584 34.944 0 62.208-7.296 81.408-21.12 19.2-14.208 28.8-33.792 28.8-58.368 0-25.344-11.904-44.928-35.712-59.136-10.752-6.144-34.56-15.36-71.808-26.88-25.344-8.064-41.088-13.824-46.848-16.896-13.056-6.912-19.2-16.512-19.2-28.032 0-13.056 5.376-22.656 16.896-28.416 9.216-4.992 22.272-7.296 39.552-7.296 19.968 0 35.328 3.456 45.312 11.136 9.984 7.296 17.28 19.584 21.12 36.48h44.544c-2.688-29.952-13.824-52.224-33.024-66.432-18.048-13.44-43.392-19.968-75.648-19.968zm153.216 5.376v274.176H676.95c44.544 0 77.952-12.288 100.992-36.864 21.888-23.424 33.024-56.832 33.024-100.224 0-43.776-11.136-77.184-33.024-100.224-23.04-24.576-56.448-36.864-100.992-36.864H576.725zm44.928 38.4h46.848c34.176 0 59.136 7.68 74.88 23.424 15.36 15.36 23.04 40.704 23.04 75.264 0 33.792-7.68 58.752-23.04 74.88-15.744 15.744-40.704 23.808-74.88 23.808h-46.848V510.89z" fill="#3676F4" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-file-rar"><path d="M192 384h640a42.667 42.667 0 0 1 42.667 42.667v362.666A42.667 42.667 0 0 1 832 832H192v106.667A21.333 21.333 0 0 0 213.333 960h725.334A21.333 21.333 0 0 0 960 938.667V308.82l-10.09-10.154H823.38a98.048 98.048 0 0 1-98.048-98.048V72.66L716.715 64H213.333A21.333 21.333 0 0 0 192 85.333V384zm-64 448H42.667A42.667 42.667 0 0 1 0 789.333V426.667A42.667 42.667 0 0 1 42.667 384H128V85.333A85.333 85.333 0 0 1 213.333 0H743.36L1024 282.453v656.214A85.333 85.333 0 0 1 938.667 1024H213.333A85.333 85.333 0 0 1 128 938.667V832zM83.456 472.49v274.177h42.88V634.923h67.797c14.656 0 26.027 3.072 33.707 9.984 7.339 6.528 11.733 17.28 13.227 32.256l3.285 33.792c1.45 15.36 5.12 27.264 11.35 35.712h46.549c-8.79-9.984-14.294-23.424-15.766-40.32l-4.394-44.16c-2.923-26.88-15.744-42.624-38.486-48v-.768a56.96 56.96 0 0 0 33.366-24.192 67.584 67.584 0 0 0 10.986-38.016c0-26.112-8.426-46.08-24.533-59.904-15.403-12.672-36.672-18.816-63.424-18.816H83.456zm42.88 38.4h67.797c17.6 0 30.422 3.073 38.486 9.985 8.064 6.528 12.096 17.28 12.096 32.256 0 13.824-4.054 24.576-12.096 32.256-8.79 7.296-21.632 11.136-38.486 11.136h-67.797V510.89zm286.976-38.4L313.259 746.668h45.802l23.83-68.736H492.48l23.83 68.736h45.802L462.059 472.49h-48.747zm-17.6 168.577 41.43-120.192h1.45l41.067 120.192h-83.947zM587.776 472.49v274.176h42.88V634.923h67.797c14.656 0 26.027 3.072 33.707 9.984 7.339 6.528 11.733 17.28 13.227 32.256l3.285 33.792c1.472 15.36 5.12 27.264 11.37 35.712h46.529c-8.79-9.984-14.294-23.424-15.744-40.32l-4.395-44.16c-2.944-26.88-15.787-42.624-38.485-48v-.768a56.96 56.96 0 0 0 33.344-24.192 67.584 67.584 0 0 0 10.986-38.016c0-26.112-8.426-46.08-24.533-59.904-15.403-12.672-36.672-18.816-63.424-18.816H587.776zm42.88 38.4h67.797c17.6 0 30.422 3.072 38.486 9.984 8.064 6.528 12.096 17.28 12.096 32.256 0 13.824-4.032 24.576-12.096 32.256-8.79 7.296-21.611 11.136-38.486 11.136h-67.797V510.89z" fill="#8D51DB" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-file-txt"><path d="M192 384h640a42.667 42.667 0 0 1 42.667 42.667v362.666A42.667 42.667 0 0 1 832 832H192v106.667A21.333 21.333 0 0 0 213.333 960h725.334A21.333 21.333 0 0 0 960 938.667V308.82l-10.09-10.154H823.38a98.048 98.048 0 0 1-98.048-98.048V72.66L716.715 64H213.333A21.333 21.333 0 0 0 192 85.333V384zm-64 448H42.667A42.667 42.667 0 0 1 0 789.333V426.667A42.667 42.667 0 0 1 42.667 384H128V85.333A85.333 85.333 0 0 1 213.333 0H743.36L1024 282.453v656.214A85.333 85.333 0 0 1 938.667 1024H213.333A85.333 85.333 0 0 1 128 938.667V832zM98.624 472.49v38.4h85.995v235.777h43.008V510.89h86.016v-38.4H98.603zm228.245 0 87.851 132.48-93.739 141.697h52.566l67.626-105.984L508.8 746.667h52.565L466.901 604.97l88.576-132.48h-52.544l-61.76 96.768-61.738-96.768h-52.566zm241.856 0v38.4h85.995v235.777h43.008V510.89h86.016v-38.4h-215.04z" fill="#55D7E0" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-file-unknown"><path d="M40.77 695.832h76.81v77.355l-76.81-77.355z" fill="#939393" /><path d="M928.626 1024H153.982a54.604 54.604 0 0 1-54.603-54.604V54.604A54.604 54.604 0 0 1 153.982 0h585.17a54.604 54.604 0 0 1 38.586 16.017l189.474 189.475a54.604 54.604 0 0 1 16.017 38.586v725.318A54.604 54.604 0 0 1 928.626 1024zM153.982 36.402a18.201 18.201 0 0 0-18.201 18.202v914.792a18.201 18.201 0 0 0 18.201 18.202h774.644a18.201 18.201 0 0 0 18.2-18.202V244.078a18.201 18.201 0 0 0-5.277-12.923L752.074 41.681a18.201 18.201 0 0 0-12.923-5.279z" fill="#939393" /><path d="M823.423 327.622H77.173a36.402 36.402 0 0 0-36.402 36.402v331.262h782.652a36.402 36.402 0 0 0 36.402-36.402v-294.86a36.402 36.402 0 0 0-36.402-36.402zM304.506 623.755H263.19v-49.689h41.317zm18.201-109.207a48.051 48.051 0 0 0-18.2 37.859v3.094h-41.318v-5.46c0-19.84 7.463-35.493 31.489-56.97a45.139 45.139 0 0 0 18.2-36.403 24.39 24.39 0 0 0-26.391-25.663c-19.84 0-27.666 13.104-29.85 30.76h-38.405a64.068 64.068 0 0 1 69.53-61.338c50.234 0 65.705 33.49 65.705 58.061 0 20.568-6.734 34.583-29.85 55.878zm145.61 109.207h-40.589v-49.689h41.135zm19.111-109.207a48.051 48.051 0 0 0-19.11 37.859v3.094h-40.59v-5.46c0-19.84 7.28-35.493 31.306-56.97a44.593 44.593 0 0 0 18.202-36.403 24.39 24.39 0 0 0-26.392-25.663c-19.84 0-27.666 13.104-29.85 30.76h-38.405a64.068 64.068 0 0 1 69.529-61.338c50.417 0 65.706 33.49 65.706 58.061 0 20.568-6.734 34.583-29.85 55.878zm145.61 109.207h-40.953v-49.689h41.135zm19.111-109.207a48.051 48.051 0 0 0-19.111 37.859v3.094h-40.953v-5.46c0-19.84 7.28-35.493 31.488-56.97a44.957 44.957 0 0 0 18.202-36.403 24.208 24.208 0 0 0-26.392-25.663c-19.657 0-27.666 13.104-29.85 30.76h-38.587a64.068 64.068 0 0 1 69.711-61.338c50.235 0 65.524 33.49 65.524 58.061 0 20.568-6.734 34.583-29.85 55.878zM754.26 18.201v178.372a33.308 33.308 0 0 0 32.761 33.308H964.3z" fill="#939393" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-file-xls"><path d="M743.36 0 1024 282.453v656.214A85.333 85.333 0 0 1 938.667 1024H213.333A85.333 85.333 0 0 1 128 938.667V832H42.667A42.667 42.667 0 0 1 0 789.333V426.667A42.667 42.667 0 0 1 42.667 384H128V85.333A85.333 85.333 0 0 1 213.333 0H743.36zm-26.645 64H213.333A21.333 21.333 0 0 0 192 85.333V384h640a42.667 42.667 0 0 1 42.667 42.667v362.666A42.667 42.667 0 0 1 832 832H192v106.667A21.333 21.333 0 0 0 213.333 960h725.334A21.333 21.333 0 0 0 960 938.667V308.82l-10.09-10.154H823.38a98.048 98.048 0 0 1-98.048-98.048V72.683L716.715 64zm-53.568 403.115c-29.568 0-53.76 6.528-72.96 19.968-20.736 13.824-30.72 33.024-30.72 57.216s10.368 42.624 31.488 55.296c8.064 4.608 29.184 12.288 62.976 23.04 30.336 9.216 48 15.36 53.376 18.048 16.896 8.448 25.728 19.968 25.728 34.56 0 11.52-6.144 20.352-17.664 27.264-11.52 6.528-27.648 9.984-47.616 9.984-22.656 0-39.168-4.224-49.92-11.904-11.904-8.832-19.2-23.808-22.272-44.544h-44.544c1.92 34.944 14.592 60.288 37.632 76.416 18.816 13.056 45.312 19.584 79.104 19.584 34.944 0 62.208-7.296 81.408-21.12 19.2-14.208 28.8-33.792 28.8-58.368 0-25.344-11.904-44.928-35.712-59.136-10.752-6.144-34.56-15.36-71.808-26.88-25.344-8.064-41.088-13.824-46.848-16.896-13.056-6.912-19.2-16.512-19.2-28.032 0-13.056 5.376-22.656 16.896-28.416 9.216-4.992 22.272-7.296 39.552-7.296 19.968 0 35.328 3.456 45.312 11.136 9.984 7.296 17.28 19.584 21.12 36.48h44.544c-2.688-29.952-13.824-52.224-33.024-66.432-18.048-13.44-43.392-19.968-75.648-19.968zm-507.648 5.376h-54.912l91.776 132.48-97.92 141.696h54.912l70.656-105.984 70.656 105.984h54.912L246.89 604.97l92.544-132.48h-54.912l-64.512 96.768-64.512-96.768zm257.408 0h-44.544v274.176h171.434v-38.4h-126.89V472.49z" fill="#77D425" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-file-xlsx"><path d="M743.36 0 1024 282.453v656.214A85.333 85.333 0 0 1 938.667 1024H213.333A85.333 85.333 0 0 1 128 938.667V832H42.667A42.667 42.667 0 0 1 0 789.333V426.667A42.667 42.667 0 0 1 42.667 384H128V85.333A85.333 85.333 0 0 1 213.333 0H743.36zm-26.645 64H213.333A21.333 21.333 0 0 0 192 85.333V384h640a42.667 42.667 0 0 1 42.667 42.667v362.666A42.667 42.667 0 0 1 832 832H192v106.667A21.333 21.333 0 0 0 213.333 960h725.334A21.333 21.333 0 0 0 960 938.667V308.82l-10.09-10.154H823.38a98.048 98.048 0 0 1-98.048-98.048V72.683L716.715 64z" fill="#6BB103" /><path d="M40.917 472.49h51.307l60.288 96.769L212.8 472.49h51.307L177.62 604.97l92.246 141.696H218.56l-66.027-105.984-66.048 105.984H35.2l91.499-141.696-85.76-132.48zm228.928 0h44.288v235.777h83.712v38.4h-128V472.49zm222.87-5.375c27.285 0 48.725 6.528 64 19.968 16.234 14.208 25.664 36.48 27.946 66.432h-37.696c-3.242-16.896-9.429-29.184-17.877-36.48-8.448-7.68-21.44-11.136-38.336-11.136-14.613 0-25.664 2.304-33.45 7.296-9.75 5.76-14.294 15.36-14.294 28.416 0 11.52 5.184 21.12 16.235 28.032 4.885 3.072 18.197 8.832 39.637 16.896 31.51 11.52 51.648 20.736 60.757 26.88 20.139 14.208 30.208 33.792 30.208 59.136 0 24.576-8.106 44.16-24.362 58.368-16.256 13.824-39.318 21.12-68.886 21.12-28.586 0-50.986-6.528-66.922-19.584-19.478-16.128-30.208-41.472-31.83-76.416h37.675c2.603 20.736 8.79 35.712 18.859 44.544 9.088 7.68 23.061 11.904 42.24 11.904 16.874 0 30.506-3.456 40.277-9.984 9.75-6.912 14.933-15.744 14.933-27.264 0-14.592-7.466-26.112-21.76-34.56-4.544-2.688-19.498-8.832-45.162-18.048-28.587-10.752-46.443-18.432-53.27-23.04-17.877-12.672-26.645-31.104-26.645-55.296s8.448-43.392 25.984-57.216c16.256-13.44 36.715-19.968 61.739-19.968zm102.869 5.376h51.307l60.288 96.768 60.288-96.768h51.306l-86.485 132.48 92.245 141.696h-51.306L707.2 640.683l-66.048 105.984h-51.285l91.498-141.696-85.76-132.48z" fill="#FFF" /></symbol><symbol class="icon" viewBox="0 0 1024 1024"  id="icon-file-zip"><path d="M192 384h640a42.667 42.667 0 0 1 42.667 42.667v362.666A42.667 42.667 0 0 1 832 832H192v106.667A21.333 21.333 0 0 0 213.333 960h725.334A21.333 21.333 0 0 0 960 938.667V308.82l-10.09-10.154H823.38a98.048 98.048 0 0 1-98.048-98.048V72.66L716.715 64H213.333A21.333 21.333 0 0 0 192 85.333V384zm-64 448H42.667A42.667 42.667 0 0 1 0 789.333V426.667A42.667 42.667 0 0 1 42.667 384H128V85.333A85.333 85.333 0 0 1 213.333 0H743.36L1024 282.453v656.214A85.333 85.333 0 0 1 938.667 1024H213.333A85.333 85.333 0 0 1 128 938.667V832zm32.661-359.51v38.4h147.072L149.141 711.34v35.328h226.176v-38.4H207.893l158.208-200.064V472.49h-205.44zm251.136 0v274.177h44.928V472.49h-44.928zm98.688 0v274.177h44.928V641.45h67.968c66.816 0 100.224-28.416 100.224-84.864 0-56.064-33.408-84.096-99.456-84.096H510.485zm44.928 38.4h65.28c19.584 0 34.176 3.457 43.392 10.753 9.216 6.912 14.208 18.432 14.208 34.944 0 16.512-4.608 28.416-13.824 35.712-9.216 6.912-23.808 10.752-43.776 10.752h-65.28v-92.16z" fill="#DC4EC1" /></symbol>';
    body.insertBefore(svgDom, body.lastChild);
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadSvg);
  } else {
    loadSvg();
  }
}
const install = function(app, request$1 = request, message = useMessage) {
  app.component(RenderForm.name, RenderForm);
  app.component(DetailForm.name, DetailForm);
  app.component("ImageViewer", ImageViewer);
  app.config.globalProperties.$message = message();
  app.config.globalProperties.$axios = request$1;
};
const installRender = {
  install
};
export {
  DetailForm,
  ImageViewer,
  RenderForm,
  installRender as default
};
import './style.css';