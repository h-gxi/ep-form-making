import _ from "lodash";
import { inject, resolveComponent, openBlock, createElementBlock, normalizeClass, renderSlot, createBlock, withModifiers, withCtx, createVNode, createCommentVNode, computed, watch, reactive, ref, Fragment, renderList, normalizeStyle, createTextVNode, toDisplayString, getCurrentInstance, TransitionGroup, withDirectives, createElementVNode, vShow, getCurrentScope, onScopeDispose, unref, effectScope, shallowRef, nextTick, onMounted, Teleport, Transition, pushScopeId, popScopeId, createSlots, resolveDynamicComponent } from "vue";
import { Toast, ImagePreview, ConfigProvider, Button, Form, Field, CellGroup, Radio, RadioGroup, Checkbox, CheckboxGroup, Stepper, Cascader, NavBar, Popup, Picker, DatetimePicker, Uploader } from "vant";
import moment from "moment";
import axios from "axios";
var index_vue_vue_type_style_index_0_lang$1 = "";
var _export_sfc = (sfc, props2) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props2) {
    target[key] = val;
  }
  return target;
};
const _sfc_main$h = {
  props: {
    type: {
      type: String,
      default: ""
    },
    rules: {
      type: Array,
      default: null
    },
    prop: {
      type: [String, Array],
      default: ""
    },
    label: {
      type: String,
      default: ""
    },
    selected: {
      type: Boolean,
      default: false
    },
    index: {
      type: Number,
      default: 0
    },
    cardIndex: {
      type: Number,
      default: -1
    },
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
const _hoisted_1$6 = { class: "widget-form-item-container" };
const _hoisted_2$6 = {
  key: 2,
  class: "drag-handler"
};
const _hoisted_3$4 = {
  key: 3,
  class: "drag-action"
};
function _sfc_render$g(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_i_ep_rank = resolveComponent("i-ep-rank");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_i_ep_Top = resolveComponent("i-ep-Top");
  const _component_i_ep_Bottom = resolveComponent("i-ep-Bottom");
  const _component_i_ep_delete = resolveComponent("i-ep-delete");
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
          createVNode(_component_i_ep_rank)
        ]),
        _: 1
      })
    ])) : createCommentVNode("", true),
    $props.designer && $props.selected && $props.cardIndex < 0 ? (openBlock(), createElementBlock("div", _hoisted_3$4, [
      createVNode(_component_el_icon, { class: "m-icon" }, {
        default: withCtx(() => [
          createVNode(_component_i_ep_Top, {
            onClick: _cache[2] || (_cache[2] = withModifiers(($event) => $setup.moveup && $setup.moveup($props.index), ["stop"]))
          })
        ]),
        _: 1
      }),
      createVNode(_component_el_icon, { class: "m-icon" }, {
        default: withCtx(() => [
          createVNode(_component_i_ep_Bottom, {
            onClick: _cache[3] || (_cache[3] = withModifiers(($event) => $setup.movedown && $setup.movedown($props.index), ["stop"]))
          })
        ]),
        _: 1
      }),
      createVNode(_component_el_icon, { class: "m-icon" }, {
        default: withCtx(() => [
          createVNode(_component_i_ep_delete, {
            onClick: _cache[4] || (_cache[4] = withModifiers(($event) => $setup.remove && $setup.remove($props.index), ["stop"]))
          })
        ]),
        _: 1
      })
    ])) : createCommentVNode("", true)
  ]);
}
var __unplugin_components_0$2 = /* @__PURE__ */ _export_sfc(_sfc_main$h, [["render", _sfc_render$g]]);
var props = {
  h5: {
    type: Boolean,
    default: false
  },
  item: {
    type: Object,
    default: {}
  },
  index: {
    type: Number,
    default: 0
  },
  cardIndex: {
    type: Number,
    default: -1
  },
  selected: {
    type: Boolean,
    default: false
  },
  designer: {
    type: Boolean,
    default: false
  },
  modelValue: {
    type: [String, Number, Array, Date],
    default: null
  },
  formData: {
    type: Object,
    default: null
  },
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
var mCard = /* @__PURE__ */ _export_sfc(_sfc_main$g, [["render", _sfc_render$f]]);
var __glob_0_0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  "default": mCard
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
          title: "\u8BF7\u9009\u62E9\u6240\u5728\u5730\u533A",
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
var mCascader = /* @__PURE__ */ _export_sfc(_sfc_main$f, [["render", _sfc_render$e]]);
var __glob_0_1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  "default": mCascader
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
var mCheckbox = /* @__PURE__ */ _export_sfc(_sfc_main$e, [["render", _sfc_render$d]]);
var __glob_0_2 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  "default": mCheckbox
}, Symbol.toStringTag, { value: "Module" }));
var base = "";
var index$7 = "";
var index$6 = "";
var index$5 = "";
var index$4 = "";
var index$3 = "";
var index$2 = "";
var mCorrelation_vue_vue_type_style_index_0_scoped_true_lang = "";
const _sfc_main$d = {
  name: "MCorrelation",
  props,
  emits: ["update:modelValue"],
  setup(props2, { emit }) {
    const dialogVisible = ref(false);
    const popupVisible = ref(false);
    const { proxy } = getCurrentInstance();
    let slotKey = 0;
    watch([dialogVisible, popupVisible], (val) => {
      if (val[0] !== val[1]) {
        slotKey++;
        list = props2.modelValue || [];
        console.log("initCorrelation :>> ", list);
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
            message: tip || "\u8D85\u51FA\u6700\u591A\u5173\u8054\u6570\u91CF",
            icon: "info-o",
            iconSize: "20px"
          });
        } else {
          proxy.$message.error(tip || "\u8D85\u51FA\u6700\u591A\u5173\u8054\u6570\u91CF");
        }
        return false;
      }
      dialogVisible.value = false;
      popupVisible.value = false;
      emit("update:modelValue", list);
    };
    return {
      ...init(props2, emit),
      slotKey,
      list,
      selectIds,
      dialogVisible,
      popupVisible,
      onCallback,
      onSave
    };
  }
};
const _hoisted_1$5 = ["tabindex"];
const _hoisted_2$5 = {
  key: 0,
  class: "footer"
};
const _hoisted_3$3 = /* @__PURE__ */ createTextVNode(" \u6DFB\u52A0\u5BA1\u6279 ");
const _hoisted_4$3 = /* @__PURE__ */ createTextVNode(" \u6DFB\u52A0\u5BA1\u6279 ");
const _hoisted_5$3 = {
  key: 0,
  class: "el-correlation__tip"
};
const _hoisted_6$2 = ["tabindex"];
const _hoisted_7$1 = {
  key: 0,
  class: "footer"
};
const _hoisted_8$1 = /* @__PURE__ */ createTextVNode(" \u6DFB\u52A0\u5BA1\u6279 ");
const _hoisted_9$1 = /* @__PURE__ */ createTextVNode(" \u6DFB\u52A0\u5BA1\u6279 ");
const _hoisted_10$1 = {
  key: 0,
  class: "el-correlation__tip"
};
const _hoisted_11$1 = { class: "dialog-footer" };
const _hoisted_12$1 = /* @__PURE__ */ createTextVNode("\u53D6\u6D88");
const _hoisted_13$1 = /* @__PURE__ */ createTextVNode(" \u786E\u5B9A ");
function _sfc_render$c(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_i_ep_plus = resolveComponent("i-ep-plus");
  const _component_el_button = resolveComponent("el-button");
  const _component_van_button = resolveComponent("van-button");
  const _component_van_field = resolveComponent("van-field");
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
      rules: _ctx.rules
    }, {
      input: withCtx(() => [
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
                  withDirectives(createElementVNode("span", null, "\u8BF7\u5728\u8868\u5355\u7EC4\u4EF6\u4E2D\u4F7F\u7528correlation\u63D2\u69FD", 512), [
                    [vShow, !_ctx.designer]
                  ])
                ], true)
              ], 8, _hoisted_1$5);
            }), 128))
          ]),
          _: 3
        }),
        !_ctx.detail ? (openBlock(), createElementBlock("div", _hoisted_2$5, [
          renderSlot(_ctx.$slots, "btn", {}, () => [
            withDirectives(createVNode(_component_el_button, {
              plain: "",
              style: { "width": "107px" },
              onClick: _cache[0] || (_cache[0] = ($event) => $setup.dialogVisible = true)
            }, {
              icon: withCtx(() => [
                createVNode(_component_i_ep_plus)
              ]),
              default: withCtx(() => [
                _hoisted_3$3
              ]),
              _: 1
            }, 512), [
              [vShow, !_ctx.h5]
            ]),
            withDirectives(createVNode(_component_van_button, {
              plain: "",
              hairline: "",
              type: "primary",
              icon: "plus",
              size: "small",
              style: { "width": "107px" },
              onClick: _cache[1] || (_cache[1] = ($event) => $setup.popupVisible = true)
            }, {
              default: withCtx(() => [
                _hoisted_4$3
              ]),
              _: 1
            }, 512), [
              [vShow, _ctx.h5]
            ])
          ], true),
          renderSlot(_ctx.$slots, "tip", {}, () => [
            _ctx.item.options.tip ? (openBlock(), createElementBlock("div", _hoisted_5$3, toDisplayString(_ctx.item.options.tip), 1)) : createCommentVNode("", true)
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
                  withDirectives(createElementVNode("span", null, "\u8BF7\u5728\u8868\u5355\u7EC4\u4EF6\u4E2D\u4F7F\u7528correlation\u63D2\u69FD", 512), [
                    [vShow, !_ctx.designer]
                  ])
                ], true)
              ], 8, _hoisted_6$2);
            }), 128))
          ]),
          _: 3
        }),
        !_ctx.detail ? (openBlock(), createElementBlock("div", _hoisted_7$1, [
          renderSlot(_ctx.$slots, "btn", {}, () => [
            withDirectives(createVNode(_component_el_button, {
              plain: "",
              style: { "width": "107px" },
              onClick: _cache[2] || (_cache[2] = ($event) => $setup.dialogVisible = true)
            }, {
              icon: withCtx(() => [
                createVNode(_component_i_ep_plus)
              ]),
              default: withCtx(() => [
                _hoisted_8$1
              ]),
              _: 1
            }, 512), [
              [vShow, !_ctx.h5]
            ]),
            withDirectives(createVNode(_component_van_button, {
              plain: "",
              hairline: "",
              type: "primary",
              icon: "plus",
              size: "small",
              style: { "width": "107px" },
              onClick: _cache[3] || (_cache[3] = ($event) => $setup.popupVisible = true)
            }, {
              default: withCtx(() => [
                _hoisted_9$1
              ]),
              _: 1
            }, 512), [
              [vShow, _ctx.h5]
            ])
          ], true),
          renderSlot(_ctx.$slots, "tip", {}, () => [
            _ctx.item.options.tip ? (openBlock(), createElementBlock("div", _hoisted_10$1, toDisplayString(_ctx.item.options.tip), 1)) : createCommentVNode("", true)
          ], true)
        ])) : createCommentVNode("", true)
      ]),
      _: 3
    }, 8, ["designer", "rules", "prop", "label", "selected", "index", "card-index"])),
    createVNode(_component_el_dialog, {
      modelValue: $setup.dialogVisible,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => $setup.dialogVisible = $event),
      title: "\u9009\u62E9\u5173\u8054\u5BA1\u6279",
      class: "correlation-dialog",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("span", _hoisted_11$1, [
          createVNode(_component_el_button, {
            onClick: _cache[4] || (_cache[4] = ($event) => $setup.dialogVisible = false)
          }, {
            default: withCtx(() => [
              _hoisted_12$1
            ]),
            _: 1
          }),
          createVNode(_component_el_button, {
            type: "primary",
            onClick: $setup.onSave
          }, {
            default: withCtx(() => [
              _hoisted_13$1
            ]),
            _: 1
          }, 8, ["onClick"])
        ])
      ]),
      default: withCtx(() => [
        renderSlot(_ctx.$slots, "dialog", {
          key: $setup.slotKey,
          options: _ctx.item.options,
          selected: $setup.selectIds,
          callback: $setup.onCallback
        }, () => [
          withDirectives(createElementVNode("span", null, "\u8BF7\u5728\u8868\u5355\u7EC4\u4EF6\u4E2D\u4F7F\u7528correlation-dialog\u63D2\u69FD", 512), [
            [vShow, !_ctx.designer]
          ])
        ], true)
      ]),
      _: 3
    }, 8, ["modelValue"]),
    createVNode(_component_van_popup, {
      show: $setup.popupVisible,
      "onUpdate:show": _cache[7] || (_cache[7] = ($event) => $setup.popupVisible = $event),
      position: "right",
      style: { width: "100%", height: "100%" },
      "safe-area-inset-top": "",
      "safe-area-inset-bottom": ""
    }, {
      default: withCtx(() => [
        createVNode(_component_van_nav_bar, {
          title: "\u9009\u62E9\u5BA1\u6279",
          "left-arrow": "",
          "z-index": "99",
          placeholder: "",
          onClickLeft: _cache[6] || (_cache[6] = ($event) => $setup.popupVisible = false)
        }),
        renderSlot(_ctx.$slots, "dialog", {
          key: $setup.slotKey,
          options: _ctx.item.options,
          selected: $setup.selectIds,
          callback: $setup.onCallback,
          save: $setup.onSave
        }, () => [
          withDirectives(createElementVNode("span", null, "\u8BF7\u5728\u8868\u5355\u7EC4\u4EF6\u4E2D\u4F7F\u7528correlation-dialog\u63D2\u69FD", 512), [
            [vShow, !_ctx.designer]
          ])
        ], true)
      ]),
      _: 3
    }, 8, ["show"])
  ], 64);
}
var __unplugin_components_1 = /* @__PURE__ */ _export_sfc(_sfc_main$d, [["render", _sfc_render$c], ["__scopeId", "data-v-30f45790"]]);
var __glob_0_3 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  "default": __unplugin_components_1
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
const formatAllDate = ref(dateTimeFormat(new Date().getTime()));
const initDate = () => {
  formatAllDate.value = dateTimeFormat(new Date().getTime());
};
let arrdate = reactive([]);
let formatArr = reactive([]);
const hourarr = reactive([]);
const minarr = reactive([]);
const columns = ref([]);
function getYear(type, dates) {
  var dd = new Date();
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
  var beginDay = new Date();
  beginDay.setUTCFullYear(beginTime[0], beginTime[1] - 1, beginTime[2]);
  var endDay = new Date();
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
  const current = new Date().getFullYear();
  const month = d.getMonth() > 8 ? d.getMonth() + 1 : "0" + (d.getMonth() + 1);
  const day = d.getDate() > 9 ? d.getDate() : "0" + d.getDate();
  const date = month + "\u6708" + day + "\u65E5" + getdaytext(d.getDay());
  let time = "";
  if (year !== current) {
    time = year + "\u5E74" + date;
  } else {
    time = date;
  }
  return time;
};
const getdaytext = (weekNum) => {
  let week = "";
  switch (weekNum) {
    case 0:
      week = "\u5468\u65E5";
      break;
    case 1:
      week = "\u5468\u4E00";
      break;
    case 2:
      week = "\u5468\u4E8C";
      break;
    case 3:
      week = "\u5468\u4E09";
      break;
    case 4:
      week = "\u5468\u56DB";
      break;
    case 5:
      week = "\u5468\u4E94";
      break;
    case 6:
      week = "\u5468\u516D";
      break;
  }
  return week;
};
const getcolumnsDate = () => {
  arrdate = getchooseDay(getYear("s", -1), getYear("e", 1));
  formatArr = arrdate.map((it) => {
    return dateFormat(it);
  });
  const time = dateTimeFormat(new Date().getTime());
  const index2 = currentIndexs(1, time);
  formatArr[index2] = formatArr[index2].toString().split("\u5468")[0] + "\u4ECA\u5929";
  for (let i = 0; i < 24; i++) {
    hourarr.push(i > 9 ? i.toString() + "\u65F6" : "0" + i + "\u65F6");
  }
  for (let i = 0; i < 60; i++) {
    minarr.push(i > 9 ? i.toString() + "\u5206" : "0" + i + "\u5206");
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
    index2 = hourarr.map((item) => item).indexOf(timeArr[1] + "\u65F6");
  } else {
    index2 = minarr.map((item) => item).indexOf(timeArr[2] + "\u5206");
  }
  return index2;
};
const onChangeDate = (value) => {
  let currentyear = "";
  let currentmonth = "";
  let currentday = "";
  const currenthour = value[1].replace("\u65F6", "");
  const cirremtminutes = value[2].replace("\u5206", "");
  const type = isNaN(value[0].substr(0, 4));
  if (type) {
    currentyear = new Date().getFullYear();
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
    formatAllDate.value = dateTimeFormat(new Date().getTime());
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
    const currentDate = ref(new Date());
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
        return val + "\u5E74";
      }
      if (type2 === "month") {
        return val + "\u6708";
      }
      if (type2 === "day") {
        return val + "\u65E5";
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
var mDate = /* @__PURE__ */ _export_sfc(_sfc_main$c, [["render", _sfc_render$b]]);
var __glob_0_4 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  "default": mDate
}, Symbol.toStringTag, { value: "Module" }));
var freeGlobal = typeof global == "object" && global && global.Object === Object && global;
var freeGlobal$1 = freeGlobal;
var freeSelf = typeof self == "object" && self && self.Object === Object && self;
var root = freeGlobal$1 || freeSelf || Function("return this")();
var root$1 = root;
var Symbol$1 = root$1.Symbol;
var Symbol$2 = Symbol$1;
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
function objectToString(value) {
  return nativeObjectToString.call(value);
}
var nullTag = "[object Null]", undefinedTag = "[object Undefined]";
var symToStringTag = Symbol$2 ? Symbol$2.toStringTag : void 0;
function baseGetTag(value) {
  if (value == null) {
    return value === void 0 ? undefinedTag : nullTag;
  }
  return symToStringTag && symToStringTag in Object(value) ? getRawTag(value) : objectToString(value);
}
function isObjectLike(value) {
  return value != null && typeof value == "object";
}
var symbolTag = "[object Symbol]";
function isSymbol(value) {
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
  if (isSymbol(value)) {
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
var now$1 = now;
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
const isString = (val) => typeof val === "string";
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
isClient ? window.document : void 0;
isClient ? window.navigator : void 0;
isClient ? window.location : void 0;
function useEventListener(...args) {
  let target;
  let event;
  let listener;
  let options;
  if (isString(args[0])) {
    [event, listener, options] = args;
    target = defaultWindow;
  } else {
    [target, event, listener, options] = args;
  }
  if (!target)
    return noop;
  let cleanup = noop;
  const stopWatch = watch(() => unrefElement(target), (el) => {
    cleanup();
    if (!el)
      return;
    el.addEventListener(event, listener, options);
    cleanup = () => {
      el.removeEventListener(event, listener, options);
      cleanup = noop;
    };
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
_global[globalKey];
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
    message: "\u6B63\u5728\u4FDD\u5B58...",
    forbidClick: true,
    duration: 0,
    loadingType: "spinner"
  });
  const dtask = plus.downloader.createDownload(picurl, {}, function(d, status) {
    console.log("\u4E0B\u8F7D\u7ED3\u679C", d, status);
    if (status === 200) {
      plus.gallery.save(picurl, function() {
        Toast.clear();
        Toast("\u4FDD\u5B58\u6210\u529F");
      }, function(e) {
        Toast.clear();
        console.log("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\uFF01", e);
        Toast("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\uFF01");
      });
    } else {
      Toast.clear();
      Toast("Download failed: " + status);
    }
  });
  dtask.start();
};
var index_vue_vue_type_style_index_0_scoped_true_lang$2 = "";
const _withScopeId = (n) => (pushScopeId("data-v-251b598b"), n = n(), popScopeId(), n);
const _hoisted_1$4 = { class: "el-image-viewer__btn el-image-viewer__actions" };
const _hoisted_2$4 = { class: "el-image-viewer__actions__inner" };
const _hoisted_3$2 = /* @__PURE__ */ _withScopeId(() => /* @__PURE__ */ createElementVNode("i", { class: "el-image-viewer__actions__divider" }, null, -1));
const _hoisted_4$2 = /* @__PURE__ */ _withScopeId(() => /* @__PURE__ */ createElementVNode("i", { class: "el-image-viewer__actions__divider" }, null, -1));
const _hoisted_5$2 = { class: "el-image-viewer__canvas" };
const _hoisted_6$1 = ["src"];
const _sfc_main$b = {
  __name: "index",
  props: {
    urlList: {
      type: Array,
      default: () => []
    },
    zIndex: {
      type: Number,
      default: null
    },
    initialIndex: {
      type: Number,
      default: 0
    },
    infinite: {
      type: Boolean,
      default: true
    },
    hideOnClickModal: {
      type: Boolean,
      default: false
    },
    teleported: {
      type: Boolean,
      default: false
    },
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
  setup(__props, { emit }) {
    const props2 = __props;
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
      up: "ArrowUp",
      right: "ArrowRight",
      down: "ArrowDown",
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
      e.target.alt = "\u56FE\u7247\u52A0\u8F7D\u5931\u8D25..";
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
      const _component_i_ep_Close = resolveComponent("i-ep-Close");
      const _component_el_icon = resolveComponent("el-icon");
      const _component_i_ep_ArrowLeft = resolveComponent("i-ep-ArrowLeft");
      const _component_i_ep_ArrowRight = resolveComponent("i-ep-ArrowRight");
      const _component_i_ep_ZoomOut = resolveComponent("i-ep-ZoomOut");
      const _component_i_ep_ZoomIn = resolveComponent("i-ep-ZoomIn");
      const _component_i_ep_FullScreen = resolveComponent("i-ep-FullScreen");
      const _component_i_ep_ScaleToOriginal = resolveComponent("i-ep-ScaleToOriginal");
      const _component_i_ep_Download = resolveComponent("i-ep-Download");
      const _component_i_ep_RefreshLeft = resolveComponent("i-ep-RefreshLeft");
      const _component_i_ep_RefreshRight = resolveComponent("i-ep-RefreshRight");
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
              style: normalizeStyle({ zIndex: unref(computedZIndex) })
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
                    createVNode(_component_i_ep_Close)
                  ]),
                  _: 1
                })
              ]),
              !unref(isSingle) ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                createElementVNode("span", {
                  class: normalizeClass([
                    "el-image-viewer__btn",
                    "el-image-viewer__prev",
                    { "el-image-viewer__disabled": !__props.infinite && unref(isFirst) }
                  ]),
                  onClick: prev
                }, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(_component_i_ep_ArrowLeft)
                    ]),
                    _: 1
                  })
                ], 2),
                createElementVNode("span", {
                  class: normalizeClass([
                    "el-image-viewer__btn",
                    "el-image-viewer__next",
                    { "el-image-viewer__disabled": !__props.infinite && unref(isLast) }
                  ]),
                  onClick: next
                }, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(_component_i_ep_ArrowRight)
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
                      createVNode(_component_i_ep_ZoomOut)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_icon, {
                    onClick: _cache[2] || (_cache[2] = ($event) => handleActions("zoomIn"))
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_i_ep_ZoomIn)
                    ]),
                    _: 1
                  }),
                  _hoisted_3$2,
                  createVNode(_component_el_icon, { onClick: toggleMode }, {
                    default: withCtx(() => [
                      withDirectives(createVNode(_component_i_ep_FullScreen, null, null, 512), [
                        [vShow, unref(mode).name === "contain"]
                      ]),
                      withDirectives(createVNode(_component_i_ep_ScaleToOriginal, null, null, 512), [
                        [vShow, unref(mode).name === "original"]
                      ])
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_icon, {
                    onClick: _cache[3] || (_cache[3] = ($event) => handleActions("download"))
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_i_ep_Download)
                    ]),
                    _: 1
                  }),
                  _hoisted_4$2,
                  createVNode(_component_el_icon, {
                    onClick: _cache[4] || (_cache[4] = ($event) => handleActions("anticlockwise"))
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_i_ep_RefreshLeft)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_icon, {
                    onClick: _cache[5] || (_cache[5] = ($event) => handleActions("clockwise"))
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_i_ep_RefreshRight)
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
                    style: normalizeStyle(unref(imgStyle)),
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
var __unplugin_components_2 = /* @__PURE__ */ _export_sfc(_sfc_main$b, [["__scopeId", "data-v-251b598b"]]);
var index_vue_vue_type_style_index_0_scoped_true_lang$1 = "";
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
var __unplugin_components_0$1 = /* @__PURE__ */ _export_sfc(_sfc_main$a, [["render", _sfc_render$a], ["__scopeId", "data-v-686b40d9"]]);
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
  const date = new Date();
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
      resolve("\u6587\u4EF6\u683C\u5F0F\u975E\u56FE\u7247");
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
          resolve("\u56FE\u7247\u8F6C\u6362\u5F02\u5E38");
        }
      }).catch((error) => {
        reject(error);
      });
    }
  });
}
var mFileupload_vue_vue_type_style_index_0_scoped_true_lang = "";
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
            message: `\u4E0D\u652F\u6301\u683C\u5F0F\uFF1A${file.type}`,
            icon: "info-o",
            iconSize: "20px"
          });
        } else {
          proxy.$message.error(`\u4E0D\u652F\u6301\u683C\u5F0F\uFF1A${file.type}`);
        }
        return false;
      }
      const fileMaxSize = props2.item.options.fileMaxSize || 5;
      if (file.size >= Number(fileMaxSize) * 1024 * 1024) {
        if (props2.h5) {
          Toast({
            message: `\u6587\u4EF6\u5927\u5C0F\u5DF2\u8D85\u51FA\uFF1A${fileMaxSize}MB`,
            icon: "info-o",
            iconSize: "20px"
          });
        } else {
          proxy.$message.error(`\u6587\u4EF6\u5927\u5C0F\u5DF2\u8D85\u51FA\uFF1A${fileMaxSize}MB`);
        }
        return false;
      }
      if (props2.item.options.reduce && file.type.includes("image")) {
        const newfile = await pressImg(file, 0.8).catch(() => {
          if (props2.h5) {
            Toast({
              message: "\u56FE\u7247\u538B\u7F29\u9519\u8BEF\uFF01",
              icon: "info-o",
              iconSize: "20px"
            });
          } else {
            proxy.$message.error("\u56FE\u7247\u538B\u7F29\u9519\u8BEF\uFF01");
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
          message: "\u4E0A\u4F20\u5931\u8D25\uFF01",
          icon: "info-o",
          iconSize: "20px"
        });
      } else {
        proxy.$message.error("\u4E0A\u4F20\u5931\u8D25\uFF01");
      }
    };
    const handleOnExceed = () => {
      if (props2.h5) {
        Toast({
          message: `\u6700\u5927\u4E0A\u4F20\u6570\u91CF(${props2.item.options.limit})\u5DF2\u8D85\u51FA.`,
          icon: "info-o",
          iconSize: "20px"
        });
      } else {
        proxy.$message.error(`\u6700\u5927\u4E0A\u4F20\u6570\u91CF(${props2.item.options.limit})\u5DF2\u8D85\u51FA.`);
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
      getFileType,
      getIconByFileType,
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
const _hoisted_3$1 = ["src"];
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
  class: "el-upload__tip"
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
  const _component_i_ep_CameraFilled = resolveComponent("i-ep-CameraFilled");
  const _component_i_ep_Plus = resolveComponent("i-ep-Plus");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_svg_icon = __unplugin_components_0$1;
  const _component_el_progress = resolveComponent("el-progress");
  const _component_i_ep_check = resolveComponent("i-ep-check");
  const _component_i_ep_close = resolveComponent("i-ep-close");
  const _component_i_ep_zoom_in = resolveComponent("i-ep-zoom-in");
  const _component_i_ep_Download = resolveComponent("i-ep-Download");
  const _component_i_ep_Delete = resolveComponent("i-ep-Delete");
  const _component_el_upload = resolveComponent("el-upload");
  const _component_van_field = resolveComponent("van-field");
  const _component_widget_form_item = __unplugin_components_0$2;
  const _component_image_viewer = __unplugin_components_2;
  return openBlock(), createElementBlock(Fragment, null, [
    _ctx.h5 ? (openBlock(), createElementBlock("div", _hoisted_1$2, [
      createVNode(_component_van_field, {
        class: normalizeClass(["m-van-cell", _ctx.item.options.listType]),
        name: _ctx.item.options && _ctx.item.options.name,
        label: _ctx.item.options && _ctx.item.options.label,
        required: _ctx.item.options && !_ctx.detail && _ctx.item.options.required,
        rules: _ctx.rules,
        readonly: "",
        "right-icon": _ctx.item.options.listType !== "picture-card" && !_ctx.detail ? "add-o" : "",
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
            "onUpdate:file-list": _cache[1] || (_cache[1] = ($event) => $setup.fileList = $event),
            style: { width: "100%" },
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
              _ctx.item.options.listType === "picture-card" && !_ctx.detail ? (openBlock(), createBlock(_component_el_icon, { key: 0 }, {
                default: withCtx(() => [
                  _ctx.item.options.camera ? (openBlock(), createBlock(_component_i_ep_CameraFilled, { key: 0 })) : (openBlock(), createBlock(_component_i_ep_Plus, { key: 1 }))
                ]),
                _: 1
              })) : createCommentVNode("", true),
              _ctx.item.options.listType !== "picture-card" && !_ctx.detail ? (openBlock(), createBlock(_component_el_button, {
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
                  }, null, 8, _hoisted_3$1)),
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
                        createVNode(_component_i_ep_check)
                      ]),
                      _: 1
                    })
                  ])) : createCommentVNode("", true),
                  !_ctx.detail ? (openBlock(), createBlock(_component_el_icon, {
                    key: 3,
                    class: "el-icon--upload-success el-icon--close"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_i_ep_close, {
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
                        createVNode(_component_i_ep_zoom_in)
                      ]),
                      _: 2
                    }, 1536), [
                      [vShow, $setup.getFileType(file).includes("image/")]
                    ])
                  ], 8, _hoisted_11),
                  _ctx.detail ? (openBlock(), createElementBlock("span", _hoisted_12, [
                    createVNode(_component_el_icon, {
                      class: "action-icon",
                      onClick: ($event) => $setup.savePicture(file.url)
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_i_ep_Download)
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
                          createVNode(_component_i_ep_zoom_in)
                        ]),
                        _: 1
                      })
                    ], 8, _hoisted_16)) : createCommentVNode("", true),
                    _ctx.detail ? (openBlock(), createElementBlock("span", {
                      key: 1,
                      class: "el-upload-list__item-download",
                      onClick: ($event) => $setup.savePicture(file.url)
                    }, [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          createVNode(_component_i_ep_Download)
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
                          createVNode(_component_i_ep_Delete)
                        ]),
                        _: 1
                      })
                    ], 8, _hoisted_18)) : createCommentVNode("", true)
                  ])
                ])) : createCommentVNode("", true)
              ])
            } : void 0
          ]), 1032, ["file-list", "accept", "action", "disabled", "limit", "list-type", "before-upload", "on-success", "on-error", "on-exceed", "http-request"])
        ]),
        _: 1
      }, 8, ["class", "name", "label", "required", "rules", "right-icon", "onClickRightIcon"])
    ])) : withDirectives((openBlock(), createBlock(_component_widget_form_item, {
      key: 1,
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
          "onUpdate:file-list": _cache[2] || (_cache[2] = ($event) => $setup.fileList = $event),
          style: { width: "100%" },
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
            _ctx.item.options.listType === "picture-card" && !_ctx.detail ? (openBlock(), createBlock(_component_el_icon, { key: 0 }, {
              default: withCtx(() => [
                createVNode(_component_i_ep_Plus)
              ]),
              _: 1
            })) : createCommentVNode("", true),
            _ctx.item.options.listType !== "picture-card" && !_ctx.detail ? (openBlock(), createBlock(_component_el_button, {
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
                      createVNode(_component_i_ep_check)
                    ]),
                    _: 1
                  })
                ])) : createCommentVNode("", true),
                !_ctx.detail ? (openBlock(), createBlock(_component_el_icon, {
                  key: 3,
                  class: "el-icon--upload-success el-icon--close"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_i_ep_close, {
                      onClick: ($event) => $setup.handleRemove(file)
                    }, null, 8, ["onClick"])
                  ]),
                  _: 2
                }, 1024)) : createCommentVNode("", true),
                !_ctx.detail ? (openBlock(), createElementBlock("i", _hoisted_28, "\u6309 delete \u952E\u53EF\u5220\u9664")) : createCommentVNode("", true)
              ])) : createCommentVNode("", true),
              _ctx.item.options.listType === "picture" ? (openBlock(), createElementBlock("div", _hoisted_29, [
                createElementVNode("span", {
                  class: "el-upload-list__item-preview",
                  onClick: ($event) => $setup.handlePictureCardPreview(file)
                }, [
                  withDirectives(createVNode(_component_el_icon, { class: "m-icon" }, {
                    default: withCtx(() => [
                      createVNode(_component_i_ep_zoom_in)
                    ]),
                    _: 2
                  }, 1536), [
                    [vShow, $setup.getFileType(file).includes("image/")]
                  ])
                ], 8, _hoisted_30),
                _ctx.detail ? (openBlock(), createElementBlock("span", _hoisted_31, [
                  createVNode(_component_el_icon, {
                    class: "action-icon",
                    onClick: ($event) => $setup.downloadByBlob(file.url, file.name)
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_i_ep_Download)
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
                        createVNode(_component_i_ep_zoom_in)
                      ]),
                      _: 1
                    })
                  ], 8, _hoisted_35)) : createCommentVNode("", true),
                  _ctx.detail ? (openBlock(), createElementBlock("span", {
                    key: 1,
                    class: "el-upload-list__item-download",
                    onClick: ($event) => $setup.downloadByBlob(file.url, file.name)
                  }, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(_component_i_ep_Download)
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
                        createVNode(_component_i_ep_Delete)
                      ]),
                      _: 1
                    })
                  ], 8, _hoisted_37)) : createCommentVNode("", true)
                ])
              ])) : createCommentVNode("", true)
            ])
          } : void 0
        ]), 1032, ["file-list", "accept", "action", "disabled", "limit", "list-type", "before-upload", "on-success", "on-error", "on-exceed", "http-request"])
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
var __unplugin_components_0 = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["render", _sfc_render$9], ["__scopeId", "data-v-462293e6"]]);
var __glob_0_5 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  "default": __unplugin_components_0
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
      ])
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
          ])
        } : void 0
      ]), 1032, ["modelValue", "type", "disabled", "readonly", "placeholder", "clearable", "maxlength", "min", "max", "onFocus"]))
    ]),
    _: 1
  }, 8, ["designer", "rules", "prop", "label", "selected", "index", "card-index"]));
}
var mInput = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["render", _sfc_render$8]]);
var __glob_0_6 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  "default": mInput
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
var mNumber = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["render", _sfc_render$7]]);
var __glob_0_7 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  "default": mNumber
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
var mRadio = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["render", _sfc_render$6]]);
var __glob_0_8 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  "default": mRadio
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
var mSelect = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["render", _sfc_render$5]]);
var __glob_0_9 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  "default": mSelect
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
var mText = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["render", _sfc_render$4]]);
var __glob_0_10 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  "default": mText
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
var mTextarea = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["render", _sfc_render$3]]);
var __glob_0_11 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  "default": mTextarea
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
var mTime = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$2]]);
var __glob_0_12 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  "default": mTime
}, Symbol.toStringTag, { value: "Module" }));
const comps = {};
const modules = { "./m-card.vue": __glob_0_0, "./m-cascader.vue": __glob_0_1, "./m-checkbox.vue": __glob_0_2, "./m-correlation.vue": __glob_0_3, "./m-date.vue": __glob_0_4, "./m-fileupload.vue": __glob_0_5, "./m-input.vue": __glob_0_6, "./m-number.vue": __glob_0_7, "./m-radio.vue": __glob_0_8, "./m-select.vue": __glob_0_9, "./m-text.vue": __glob_0_10, "./m-textarea.vue": __glob_0_11, "./m-time.vue": __glob_0_12 };
for (const path in modules) {
  const cname = modules[path].default.name;
  comps[cname] = modules[path].default;
}
/*! Element Plus v2.3.4 */
var zhCn = {
  name: "zh-cn",
  el: {
    colorpicker: {
      confirm: "\u786E\u5B9A",
      clear: "\u6E05\u7A7A"
    },
    datepicker: {
      now: "\u6B64\u523B",
      today: "\u4ECA\u5929",
      cancel: "\u53D6\u6D88",
      clear: "\u6E05\u7A7A",
      confirm: "\u786E\u5B9A",
      selectDate: "\u9009\u62E9\u65E5\u671F",
      selectTime: "\u9009\u62E9\u65F6\u95F4",
      startDate: "\u5F00\u59CB\u65E5\u671F",
      startTime: "\u5F00\u59CB\u65F6\u95F4",
      endDate: "\u7ED3\u675F\u65E5\u671F",
      endTime: "\u7ED3\u675F\u65F6\u95F4",
      prevYear: "\u524D\u4E00\u5E74",
      nextYear: "\u540E\u4E00\u5E74",
      prevMonth: "\u4E0A\u4E2A\u6708",
      nextMonth: "\u4E0B\u4E2A\u6708",
      year: "\u5E74",
      month1: "1 \u6708",
      month2: "2 \u6708",
      month3: "3 \u6708",
      month4: "4 \u6708",
      month5: "5 \u6708",
      month6: "6 \u6708",
      month7: "7 \u6708",
      month8: "8 \u6708",
      month9: "9 \u6708",
      month10: "10 \u6708",
      month11: "11 \u6708",
      month12: "12 \u6708",
      weeks: {
        sun: "\u65E5",
        mon: "\u4E00",
        tue: "\u4E8C",
        wed: "\u4E09",
        thu: "\u56DB",
        fri: "\u4E94",
        sat: "\u516D"
      },
      months: {
        jan: "\u4E00\u6708",
        feb: "\u4E8C\u6708",
        mar: "\u4E09\u6708",
        apr: "\u56DB\u6708",
        may: "\u4E94\u6708",
        jun: "\u516D\u6708",
        jul: "\u4E03\u6708",
        aug: "\u516B\u6708",
        sep: "\u4E5D\u6708",
        oct: "\u5341\u6708",
        nov: "\u5341\u4E00\u6708",
        dec: "\u5341\u4E8C\u6708"
      }
    },
    select: {
      loading: "\u52A0\u8F7D\u4E2D",
      noMatch: "\u65E0\u5339\u914D\u6570\u636E",
      noData: "\u65E0\u6570\u636E",
      placeholder: "\u8BF7\u9009\u62E9"
    },
    cascader: {
      noMatch: "\u65E0\u5339\u914D\u6570\u636E",
      loading: "\u52A0\u8F7D\u4E2D",
      placeholder: "\u8BF7\u9009\u62E9",
      noData: "\u6682\u65E0\u6570\u636E"
    },
    pagination: {
      goto: "\u524D\u5F80",
      pagesize: "\u6761/\u9875",
      total: "\u5171 {total} \u6761",
      pageClassifier: "\u9875",
      page: "\u9875",
      prev: "\u4E0A\u4E00\u9875",
      next: "\u4E0B\u4E00\u9875",
      currentPage: "\u7B2C {pager} \u9875",
      prevPages: "\u5411\u524D {pager} \u9875",
      nextPages: "\u5411\u540E {pager} \u9875",
      deprecationWarning: "\u4F60\u4F7F\u7528\u4E86\u4E00\u4E9B\u5DF2\u88AB\u5E9F\u5F03\u7684\u7528\u6CD5\uFF0C\u8BF7\u53C2\u8003 el-pagination \u7684\u5B98\u65B9\u6587\u6863"
    },
    messagebox: {
      title: "\u63D0\u793A",
      confirm: "\u786E\u5B9A",
      cancel: "\u53D6\u6D88",
      error: "\u8F93\u5165\u7684\u6570\u636E\u4E0D\u5408\u6CD5!"
    },
    upload: {
      deleteTip: "\u6309 delete \u952E\u53EF\u5220\u9664",
      delete: "\u5220\u9664",
      preview: "\u67E5\u770B\u56FE\u7247",
      continue: "\u7EE7\u7EED\u4E0A\u4F20"
    },
    table: {
      emptyText: "\u6682\u65E0\u6570\u636E",
      confirmFilter: "\u7B5B\u9009",
      resetFilter: "\u91CD\u7F6E",
      clearFilter: "\u5168\u90E8",
      sumText: "\u5408\u8BA1"
    },
    tree: {
      emptyText: "\u6682\u65E0\u6570\u636E"
    },
    transfer: {
      noMatch: "\u65E0\u5339\u914D\u6570\u636E",
      noData: "\u65E0\u6570\u636E",
      titles: ["\u5217\u8868 1", "\u5217\u8868 2"],
      filterPlaceholder: "\u8BF7\u8F93\u5165\u641C\u7D22\u5185\u5BB9",
      noCheckedFormat: "\u5171 {total} \u9879",
      hasCheckedFormat: "\u5DF2\u9009 {checked}/{total} \u9879"
    },
    image: {
      error: "\u52A0\u8F7D\u5931\u8D25"
    },
    pageHeader: {
      title: "\u8FD4\u56DE"
    },
    popconfirm: {
      confirmButtonText: "\u786E\u5B9A",
      cancelButtonText: "\u53D6\u6D88"
    }
  }
};
/*! Element Plus v2.3.4 */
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
var index_vue_vue_type_style_index_0_lang = "";
const _sfc_main$1 = {
  name: "RenderForm",
  components: { ...comps },
  props: {
    h5: {
      type: Boolean,
      default: false
    },
    jsonObject: {
      type: Object,
      required: true
    },
    formData: {
      type: Object,
      default: null
    },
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
const _hoisted_3 = { key: 1 };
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
          "label-width": $setup.labelWidth,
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
                    ])) : widget.type === "correlation" ? (openBlock(), createElementBlock("div", _hoisted_3, [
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
                          ])
                        } : void 0,
                        _ctx.$slots.correlationDialog ? {
                          name: "dialog",
                          fn: withCtx(({ key, options, selected, callback, save }) => [
                            renderSlot(_ctx.$slots, "correlationDialog", {
                              key,
                              options,
                              selected,
                              callback,
                              save
                            })
                          ])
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
        }, 8, ["label-width", "label-align", "input-align"])
      ]),
      _: 3
    })) : (openBlock(), createBlock(_component_el_config_provider, {
      key: 1,
      locale: $setup.locale
    }, {
      default: withCtx(() => [
        createVNode(_component_el_form, {
          ref: "widgetFormRef",
          class: normalizeClass(["form-widget-list", [{ flex: $setup.flex }]]),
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
                      ])
                    } : void 0,
                    _ctx.$slots.correlationDialog ? {
                      name: "dialog",
                      fn: withCtx(({ key, options, selected, callback }) => [
                        renderSlot(_ctx.$slots, "correlationDialog", {
                          key,
                          options,
                          selected,
                          callback
                        })
                      ])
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
var RenderForm = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1]]);
var index_vue_vue_type_style_index_0_scoped_true_lang = "";
const _sfc_main = {
  name: "DetailForm",
  props: {
    h5: {
      type: Boolean,
      default: false
    },
    widgetList: {
      type: Object,
      required: true
    },
    formData: {
      type: Object,
      required: true
    },
    color: {
      type: String,
      default: null
    },
    fontSize: {
      type: [String, Number],
      default: null
    },
    labelColor: {
      type: String,
      default: null
    },
    labelFontSize: {
      type: [String, Number],
      default: null
    },
    labelWidth: {
      type: [String, Number],
      default: null
    },
    cellClass: {
      type: String,
      default: ""
    },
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
    const labelStyle = computed(() => {
      const style = {};
      if (props2.labelColor) {
        style.color = props2.labelColor;
      }
      if (props2.labelFontSize) {
        if (typeof props2.labelFontSize === "number") {
          style.fontSize = props2.labelFontSize + "px";
        }
        if (typeof props2.labelFontSize === "string") {
          style.fontSize = props2.labelFontSize;
        }
      }
      if (props2.labelWidth) {
        if (typeof props2.labelWidth === "number") {
          style.width = props2.labelWidth + "px";
        }
        if (typeof props2.labelWidth === "string") {
          style.width = props2.labelWidth;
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
      labelStyle,
      formLabelWidth,
      detailCells
    };
  }
};
const _hoisted_1 = { class: "detail-form-container" };
const _hoisted_2 = {
  key: 0,
  class: "detail-cell__append"
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_m_fileupload = __unplugin_components_0;
  const _component_m_correlation = __unplugin_components_1;
  const _component_el_form = resolveComponent("el-form");
  return openBlock(), createElementBlock("div", _hoisted_1, [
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
                ])
              } : void 0
            ]), 1032, ["model-value", "item", "h5"])) : createCommentVNode("", true)
          ]),
          _: 2
        }, 1032, ["label-width"])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
          createElementVNode("div", {
            class: normalizeClass($props.h5 ? "detail-cell__title_h5" : "detail-cell__title"),
            style: normalizeStyle($setup.labelStyle)
          }, toDisplayString(item.title), 7),
          createElementVNode("div", {
            class: normalizeClass($props.h5 ? "detail-cell__value_h5" : "detail-cell__value")
          }, [
            createTextVNode(toDisplayString(item.value) + " ", 1),
            item.append ? (openBlock(), createElementBlock("span", _hoisted_2, toDisplayString(item.append), 1)) : createCommentVNode("", true)
          ], 2)
        ], 64))
      ], 6);
    }), 128))
  ]);
}
var DetailForm = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-d81483d4"]]);
var combineURLs = function combineURLs2(baseURL, relativeURL) {
  return relativeURL ? baseURL.replace(/\/+$/, "") + "/" + relativeURL.replace(/^\/+/, "") : baseURL;
};
var utils$2 = {};
(function(exports) {
  var has2 = Object.prototype.hasOwnProperty;
  var hexTable = function() {
    var array = [];
    for (var i = 0; i < 256; ++i) {
      array.push("%" + ((i < 16 ? "0" : "") + i.toString(16)).toUpperCase());
    }
    return array;
  }();
  exports.arrayToObject = function(source, options) {
    var obj = options && options.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
    for (var i = 0; i < source.length; ++i) {
      if (typeof source[i] !== "undefined") {
        obj[i] = source[i];
      }
    }
    return obj;
  };
  exports.merge = function(target, source, options) {
    if (!source) {
      return target;
    }
    if (typeof source !== "object") {
      if (Array.isArray(target)) {
        target.push(source);
      } else if (typeof target === "object") {
        if (options.plainObjects || options.allowPrototypes || !has2.call(Object.prototype, source)) {
          target[source] = true;
        }
      } else {
        return [target, source];
      }
      return target;
    }
    if (typeof target !== "object") {
      return [target].concat(source);
    }
    var mergeTarget = target;
    if (Array.isArray(target) && !Array.isArray(source)) {
      mergeTarget = exports.arrayToObject(target, options);
    }
    if (Array.isArray(target) && Array.isArray(source)) {
      source.forEach(function(item, i) {
        if (has2.call(target, i)) {
          if (target[i] && typeof target[i] === "object") {
            target[i] = exports.merge(target[i], item, options);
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
      if (Object.prototype.hasOwnProperty.call(acc, key)) {
        acc[key] = exports.merge(acc[key], value, options);
      } else {
        acc[key] = value;
      }
      return acc;
    }, mergeTarget);
  };
  exports.decode = function(str) {
    try {
      return decodeURIComponent(str.replace(/\+/g, " "));
    } catch (e) {
      return str;
    }
  };
  exports.encode = function(str) {
    if (str.length === 0) {
      return str;
    }
    var string = typeof str === "string" ? str : String(str);
    var out = "";
    for (var i = 0; i < string.length; ++i) {
      var c = string.charCodeAt(i);
      if (c === 45 || c === 46 || c === 95 || c === 126 || c >= 48 && c <= 57 || c >= 65 && c <= 90 || c >= 97 && c <= 122) {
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
  exports.compact = function(obj, references) {
    if (typeof obj !== "object" || obj === null) {
      return obj;
    }
    var refs = references || [];
    var lookup = refs.indexOf(obj);
    if (lookup !== -1) {
      return refs[lookup];
    }
    refs.push(obj);
    if (Array.isArray(obj)) {
      var compacted = [];
      for (var i = 0; i < obj.length; ++i) {
        if (obj[i] && typeof obj[i] === "object") {
          compacted.push(exports.compact(obj[i], refs));
        } else if (typeof obj[i] !== "undefined") {
          compacted.push(obj[i]);
        }
      }
      return compacted;
    }
    var keys = Object.keys(obj);
    keys.forEach(function(key) {
      obj[key] = exports.compact(obj[key], refs);
    });
    return obj;
  };
  exports.isRegExp = function(obj) {
    return Object.prototype.toString.call(obj) === "[object RegExp]";
  };
  exports.isBuffer = function(obj) {
    if (obj === null || typeof obj === "undefined") {
      return false;
    }
    return !!(obj.constructor && obj.constructor.isBuffer && obj.constructor.isBuffer(obj));
  };
})(utils$2);
var replace = String.prototype.replace;
var percentTwenties = /%20/g;
var formats$2 = {
  "default": "RFC3986",
  formatters: {
    RFC1738: function(value) {
      return replace.call(value, percentTwenties, "+");
    },
    RFC3986: function(value) {
      return value;
    }
  },
  RFC1738: "RFC1738",
  RFC3986: "RFC3986"
};
var utils$1 = utils$2;
var formats$1 = formats$2;
var arrayPrefixGenerators = {
  brackets: function brackets(prefix) {
    return prefix + "[]";
  },
  indices: function indices(prefix, key) {
    return prefix + "[" + key + "]";
  },
  repeat: function repeat(prefix) {
    return prefix;
  }
};
var toISO = Date.prototype.toISOString;
var defaults$1 = {
  delimiter: "&",
  encode: true,
  encoder: utils$1.encode,
  encodeValuesOnly: false,
  serializeDate: function serializeDate(date) {
    return toISO.call(date);
  },
  skipNulls: false,
  strictNullHandling: false
};
var stringify$1 = function stringify(object, prefix, generateArrayPrefix, strictNullHandling, skipNulls, encoder, filter, sort, allowDots, serializeDate2, formatter, encodeValuesOnly) {
  var obj = object;
  if (typeof filter === "function") {
    obj = filter(prefix, obj);
  } else if (obj instanceof Date) {
    obj = serializeDate2(obj);
  } else if (obj === null) {
    if (strictNullHandling) {
      return encoder && !encodeValuesOnly ? encoder(prefix) : prefix;
    }
    obj = "";
  }
  if (typeof obj === "string" || typeof obj === "number" || typeof obj === "boolean" || utils$1.isBuffer(obj)) {
    if (encoder) {
      var keyValue = encodeValuesOnly ? prefix : encoder(prefix);
      return [formatter(keyValue) + "=" + formatter(encoder(obj))];
    }
    return [formatter(prefix) + "=" + formatter(String(obj))];
  }
  var values = [];
  if (typeof obj === "undefined") {
    return values;
  }
  var objKeys;
  if (Array.isArray(filter)) {
    objKeys = filter;
  } else {
    var keys = Object.keys(obj);
    objKeys = sort ? keys.sort(sort) : keys;
  }
  for (var i = 0; i < objKeys.length; ++i) {
    var key = objKeys[i];
    if (skipNulls && obj[key] === null) {
      continue;
    }
    if (Array.isArray(obj)) {
      values = values.concat(stringify(
        obj[key],
        generateArrayPrefix(prefix, key),
        generateArrayPrefix,
        strictNullHandling,
        skipNulls,
        encoder,
        filter,
        sort,
        allowDots,
        serializeDate2,
        formatter,
        encodeValuesOnly
      ));
    } else {
      values = values.concat(stringify(
        obj[key],
        prefix + (allowDots ? "." + key : "[" + key + "]"),
        generateArrayPrefix,
        strictNullHandling,
        skipNulls,
        encoder,
        filter,
        sort,
        allowDots,
        serializeDate2,
        formatter,
        encodeValuesOnly
      ));
    }
  }
  return values;
};
var stringify_1 = function(object, opts) {
  var obj = object;
  var options = opts || {};
  if (options.encoder !== null && options.encoder !== void 0 && typeof options.encoder !== "function") {
    throw new TypeError("Encoder has to be a function.");
  }
  var delimiter = typeof options.delimiter === "undefined" ? defaults$1.delimiter : options.delimiter;
  var strictNullHandling = typeof options.strictNullHandling === "boolean" ? options.strictNullHandling : defaults$1.strictNullHandling;
  var skipNulls = typeof options.skipNulls === "boolean" ? options.skipNulls : defaults$1.skipNulls;
  var encode = typeof options.encode === "boolean" ? options.encode : defaults$1.encode;
  var encoder = typeof options.encoder === "function" ? options.encoder : defaults$1.encoder;
  var sort = typeof options.sort === "function" ? options.sort : null;
  var allowDots = typeof options.allowDots === "undefined" ? false : options.allowDots;
  var serializeDate2 = typeof options.serializeDate === "function" ? options.serializeDate : defaults$1.serializeDate;
  var encodeValuesOnly = typeof options.encodeValuesOnly === "boolean" ? options.encodeValuesOnly : defaults$1.encodeValuesOnly;
  if (typeof options.format === "undefined") {
    options.format = formats$1.default;
  } else if (!Object.prototype.hasOwnProperty.call(formats$1.formatters, options.format)) {
    throw new TypeError("Unknown format option provided.");
  }
  var formatter = formats$1.formatters[options.format];
  var objKeys;
  var filter;
  if (typeof options.filter === "function") {
    filter = options.filter;
    obj = filter("", obj);
  } else if (Array.isArray(options.filter)) {
    filter = options.filter;
    objKeys = filter;
  }
  var keys = [];
  if (typeof obj !== "object" || obj === null) {
    return "";
  }
  var arrayFormat;
  if (options.arrayFormat in arrayPrefixGenerators) {
    arrayFormat = options.arrayFormat;
  } else if ("indices" in options) {
    arrayFormat = options.indices ? "indices" : "repeat";
  } else {
    arrayFormat = "indices";
  }
  var generateArrayPrefix = arrayPrefixGenerators[arrayFormat];
  if (!objKeys) {
    objKeys = Object.keys(obj);
  }
  if (sort) {
    objKeys.sort(sort);
  }
  for (var i = 0; i < objKeys.length; ++i) {
    var key = objKeys[i];
    if (skipNulls && obj[key] === null) {
      continue;
    }
    keys = keys.concat(stringify$1(
      obj[key],
      key,
      generateArrayPrefix,
      strictNullHandling,
      skipNulls,
      encode ? encoder : null,
      filter,
      sort,
      allowDots,
      serializeDate2,
      formatter,
      encodeValuesOnly
    ));
  }
  return keys.join(delimiter);
};
var utils = utils$2;
var has = Object.prototype.hasOwnProperty;
var defaults = {
  allowDots: false,
  allowPrototypes: false,
  arrayLimit: 20,
  decoder: utils.decode,
  delimiter: "&",
  depth: 5,
  parameterLimit: 1e3,
  plainObjects: false,
  strictNullHandling: false
};
var parseValues = function parseQueryStringValues(str, options) {
  var obj = {};
  var parts = str.split(options.delimiter, options.parameterLimit === Infinity ? void 0 : options.parameterLimit);
  for (var i = 0; i < parts.length; ++i) {
    var part = parts[i];
    var pos = part.indexOf("]=") === -1 ? part.indexOf("=") : part.indexOf("]=") + 1;
    var key, val;
    if (pos === -1) {
      key = options.decoder(part);
      val = options.strictNullHandling ? null : "";
    } else {
      key = options.decoder(part.slice(0, pos));
      val = options.decoder(part.slice(pos + 1));
    }
    if (has.call(obj, key)) {
      obj[key] = [].concat(obj[key]).concat(val);
    } else {
      obj[key] = val;
    }
  }
  return obj;
};
var parseObject = function parseObjectRecursive(chain, val, options) {
  if (!chain.length) {
    return val;
  }
  var root2 = chain.shift();
  var obj;
  if (root2 === "[]") {
    obj = [];
    obj = obj.concat(parseObject(chain, val, options));
  } else {
    obj = options.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
    var cleanRoot = root2.charAt(0) === "[" && root2.charAt(root2.length - 1) === "]" ? root2.slice(1, -1) : root2;
    var index2 = parseInt(cleanRoot, 10);
    if (!isNaN(index2) && root2 !== cleanRoot && String(index2) === cleanRoot && index2 >= 0 && (options.parseArrays && index2 <= options.arrayLimit)) {
      obj = [];
      obj[index2] = parseObject(chain, val, options);
    } else {
      obj[cleanRoot] = parseObject(chain, val, options);
    }
  }
  return obj;
};
var parseKeys = function parseQueryStringKeys(givenKey, val, options) {
  if (!givenKey) {
    return;
  }
  var key = options.allowDots ? givenKey.replace(/\.([^.[]+)/g, "[$1]") : givenKey;
  var brackets2 = /(\[[^[\]]*])/;
  var child = /(\[[^[\]]*])/g;
  var segment = brackets2.exec(key);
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
  while ((segment = child.exec(key)) !== null && i < options.depth) {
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
  return parseObject(keys, val, options);
};
var parse$1 = function(str, opts) {
  var options = opts || {};
  if (options.decoder !== null && options.decoder !== void 0 && typeof options.decoder !== "function") {
    throw new TypeError("Decoder has to be a function.");
  }
  options.delimiter = typeof options.delimiter === "string" || utils.isRegExp(options.delimiter) ? options.delimiter : defaults.delimiter;
  options.depth = typeof options.depth === "number" ? options.depth : defaults.depth;
  options.arrayLimit = typeof options.arrayLimit === "number" ? options.arrayLimit : defaults.arrayLimit;
  options.parseArrays = options.parseArrays !== false;
  options.decoder = typeof options.decoder === "function" ? options.decoder : defaults.decoder;
  options.allowDots = typeof options.allowDots === "boolean" ? options.allowDots : defaults.allowDots;
  options.plainObjects = typeof options.plainObjects === "boolean" ? options.plainObjects : defaults.plainObjects;
  options.allowPrototypes = typeof options.allowPrototypes === "boolean" ? options.allowPrototypes : defaults.allowPrototypes;
  options.parameterLimit = typeof options.parameterLimit === "number" ? options.parameterLimit : defaults.parameterLimit;
  options.strictNullHandling = typeof options.strictNullHandling === "boolean" ? options.strictNullHandling : defaults.strictNullHandling;
  if (str === "" || str === null || typeof str === "undefined") {
    return options.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
  }
  var tempObj = typeof str === "string" ? parseValues(str, options) : str;
  var obj = options.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
  var keys = Object.keys(tempObj);
  for (var i = 0; i < keys.length; ++i) {
    var key = keys[i];
    var newObj = parseKeys(key, tempObj[key], options);
    obj = utils.merge(obj, newObj, options);
  }
  return utils.compact(obj);
};
var stringify2 = stringify_1;
var parse = parse$1;
var formats = formats$2;
var lib = {
  formats,
  parse,
  stringify: stringify2
};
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
    params,
    paramsSerializer: (p) => {
      return lib.stringify(p, {
        allowDots: true
      });
    }
  });
  return this._axios.get(url, config_);
};
Http.prototype.download = function(url, params, config) {
  const config_ = Object.assign({ responseType: "blob" }, config, {
    params,
    paramsSerializer: (p) => {
      return lib.stringify(p, {
        allowDots: true
      });
    }
  });
  return this._axios.get(url, config_);
};
Http.prototype.preview = function(url, params, config) {
  const config_ = Object.assign({ responseType: "blob", headers: { xzx_preview: true } }, config, {
    params,
    paramsSerializer: (p) => {
      return lib.stringify(p, {
        allowDots: true
      });
    }
  });
  return this._axios.get(url, config_);
};
Http.prototype.getUrl = function(url) {
  return combineURLs(this._axios.defaults.baseURL, url);
};
const request = new Http({
  baseURL: "http://localhost:44397",
  timeout: 3e4
});
var index$1 = "";
var index = "";
const install = function(app, request$1 = request) {
  app.use(ConfigProvider);
  app.use(Button);
  app.use(Form);
  app.use(Field);
  app.use(CellGroup);
  app.use(Radio);
  app.use(RadioGroup);
  app.use(Checkbox);
  app.use(CheckboxGroup);
  app.use(Stepper);
  app.use(Cascader);
  app.use(NavBar);
  app.use(Popup);
  app.use(Picker);
  app.use(DatetimePicker);
  app.use(Uploader);
  app.component(RenderForm.name, RenderForm);
  app.component(DetailForm.name, DetailForm);
  app.config.globalProperties.$axios = request$1;
};
var installRender = {
  install
};
export { DetailForm, RenderForm, installRender as default };
