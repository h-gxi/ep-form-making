import _ from "lodash";
import { inject, resolveComponent, openBlock, createElementBlock, normalizeClass, renderSlot, createBlock, withModifiers, withCtx, createVNode, createCommentVNode, computed, watch, reactive, ref, Fragment, renderList, normalizeStyle, createTextVNode, toDisplayString, createElementVNode, getCurrentInstance, pushScopeId, popScopeId, createSlots, resolveDynamicComponent, onMounted } from "vue";
import moment from "moment";
import { ImagePreview, Toast, Form, Field, CellGroup, Radio, RadioGroup, Checkbox, CheckboxGroup, Stepper, Cascader, Popup, Picker, DatetimePicker } from "vant";
import axios$1 from "axios";
var index_vue_vue_type_style_index_0_lang$1 = "";
var _export_sfc = (sfc, props2) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props2) {
    target[key] = val;
  }
  return target;
};
const _sfc_main$f = {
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
    return {
      setSelected,
      remove
    };
  }
};
const _hoisted_1$4 = { class: "widget-form-item-container" };
const _hoisted_2$3 = {
  key: 2,
  class: "drag-handler"
};
const _hoisted_3$2 = {
  key: 3,
  class: "drag-action"
};
function _sfc_render$f(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_i_ep_rank = resolveComponent("i-ep-rank");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_i_ep_delete = resolveComponent("i-ep-delete");
  return openBlock(), createElementBlock("div", _hoisted_1$4, [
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
    $props.designer && $props.selected && $props.cardIndex < 0 ? (openBlock(), createElementBlock("div", _hoisted_2$3, [
      createVNode(_component_el_icon, { class: "m-icon" }, {
        default: withCtx(() => [
          createVNode(_component_i_ep_rank)
        ]),
        _: 1
      })
    ])) : createCommentVNode("", true),
    $props.designer && $props.selected && $props.cardIndex < 0 ? (openBlock(), createElementBlock("div", _hoisted_3$2, [
      createVNode(_component_el_icon, { class: "m-icon" }, {
        default: withCtx(() => [
          createVNode(_component_i_ep_delete, {
            onClick: _cache[2] || (_cache[2] = withModifiers(($event) => $setup.remove && $setup.remove($props.index), ["stop"]))
          })
        ]),
        _: 1
      })
    ])) : createCommentVNode("", true)
  ]);
}
var __unplugin_components_0 = /* @__PURE__ */ _export_sfc(_sfc_main$f, [["render", _sfc_render$f]]);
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
        const validateFn = new Function("value", "formData", "callback", onValidate);
        let errorMsg = true;
        const callback = (msg) => {
          if (msg) {
            errorMsg = msg;
          }
        };
        validateFn(value, props2.formData, callback);
        return new Promise((resolve) => {
          setTimeout(() => {
            resolve(errorMsg);
          }, 500);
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
        return validateFn(value, props2.formData, _callback);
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
const _sfc_main$e = {
  name: "MCard",
  props,
  emits: ["update:modelValue"],
  setup(props2, { emit }) {
    return init(props2, emit);
  }
};
function _sfc_render$e(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_widget_form_item = __unplugin_components_0;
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
var mCard = /* @__PURE__ */ _export_sfc(_sfc_main$e, [["render", _sfc_render$e]]);
var __glob_0_0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  "default": mCard
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$d = {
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
function _sfc_render$d(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_van_field = resolveComponent("van-field");
  const _component_el_cascader = resolveComponent("el-cascader");
  const _component_widget_form_item = __unplugin_components_0;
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
var mCascader = /* @__PURE__ */ _export_sfc(_sfc_main$d, [["render", _sfc_render$d]]);
var __glob_0_1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  "default": mCascader
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$c = {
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
function _sfc_render$c(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_van_checkbox = resolveComponent("van-checkbox");
  const _component_van_checkbox_group = resolveComponent("van-checkbox-group");
  const _component_van_field = resolveComponent("van-field");
  const _component_el_checkbox_button = resolveComponent("el-checkbox-button");
  const _component_el_checkbox = resolveComponent("el-checkbox");
  const _component_el_checkbox_group = resolveComponent("el-checkbox-group");
  const _component_widget_form_item = __unplugin_components_0;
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
var mCheckbox = /* @__PURE__ */ _export_sfc(_sfc_main$c, [["render", _sfc_render$c]]);
var __glob_0_2 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  "default": mCheckbox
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
const _sfc_main$b = {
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
  const _component_widget_form_item = __unplugin_components_0;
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
var mDate = /* @__PURE__ */ _export_sfc(_sfc_main$b, [["render", _sfc_render$b]]);
var __glob_0_3 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  "default": mDate
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$a = {
  name: "MFileupload",
  props,
  emits: ["update:modelValue"],
  setup(props2, { emit }) {
    const fieldRef = ref(null);
    const autowidth = computed(() => {
      if (props2.item.options.autowidth === void 0) {
        return true;
      }
      return props2.item.options.autowidth;
    });
    return {
      fieldRef,
      autowidth,
      ...init(props2, emit)
    };
  }
};
const _hoisted_1$3 = /* @__PURE__ */ createElementVNode("div", { class: "ep-upload__text" }, [
  /* @__PURE__ */ createTextVNode(" \u5C06\u6587\u4EF6\u62D6\u5230\u6B64\u5904\uFF0C\u6216 "),
  /* @__PURE__ */ createElementVNode("em", null, "\u70B9\u51FB\u4E0A\u4F20")
], -1);
const _hoisted_2$2 = {
  key: 0,
  class: "ep-upload__tip"
};
function _sfc_render$a(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_i_ep_upload_filled = resolveComponent("i-ep-upload-filled");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_upload = resolveComponent("el-upload");
  const _component_widget_form_item = __unplugin_components_0;
  return openBlock(), createBlock(_component_widget_form_item, {
    designer: _ctx.designer,
    rules: _ctx.rules,
    prop: _ctx.item.options.name,
    label: _ctx.item.options.label,
    selected: _ctx.selected,
    index: _ctx.index,
    "card-index": _ctx.cardIndex
  }, {
    default: withCtx(() => [
      createVNode(_component_el_upload, {
        ref: "fieldRef",
        style: normalizeStyle({ width: $setup.autowidth ? "100%" : "" }),
        "show-file-list": true,
        action: _ctx.item.options && _ctx.item.options.action,
        disabled: _ctx.item.options && _ctx.item.options.disabled,
        drag: _ctx.item.options && _ctx.item.options.drag,
        limit: _ctx.item.options && _ctx.item.options.limit
      }, {
        tip: withCtx(() => [
          _ctx.item.options.uploadTip ? (openBlock(), createElementBlock("div", _hoisted_2$2, toDisplayString(_ctx.item.options.uploadTip), 1)) : createCommentVNode("", true)
        ]),
        default: withCtx(() => [
          createVNode(_component_el_icon, { class: "ep-icon--upload" }, {
            default: withCtx(() => [
              createVNode(_component_i_ep_upload_filled)
            ]),
            _: 1
          }),
          _hoisted_1$3
        ]),
        _: 1
      }, 8, ["style", "action", "disabled", "drag", "limit"])
    ]),
    _: 1
  }, 8, ["designer", "rules", "prop", "label", "selected", "index", "card-index"]);
}
var mFileupload = /* @__PURE__ */ _export_sfc(_sfc_main$a, [["render", _sfc_render$a]]);
var __glob_0_4 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  "default": mFileupload
}, Symbol.toStringTag, { value: "Module" }));
var base = "";
var index$7 = "";
var index$6 = "";
var index$5 = "";
var index$4 = "";
var index$3 = "";
var index$2 = "";
var mImgupload_vue_vue_type_style_index_0_scoped_true_lang = "";
const _sfc_main$9 = {
  name: "MImgupload",
  props,
  emits: ["update:modelValue"],
  setup(props2, { emit }) {
    const { proxy } = getCurrentInstance();
    const fieldRef = ref(null);
    const dialogImageUrl = ref("");
    const dialogVisible = ref(false);
    watch(() => props2.modelValue, (files) => {
      const { imageManage } = props2.item.options;
      if (files && imageManage) {
        const list = files.filter((m) => m.imageId && !m.url);
        list.forEach((file) => {
          if (file.imageId) {
            const config = {
              responseType: "blob",
              headers: { xzx_preview: true }
            };
            proxy.$axios.get(imageManage + "/" + file.imageId, config).then((res) => {
              const select = fileList.value.find((m) => m === file);
              if (select) {
                const { config: config2 } = res;
                if (config2 && config2.responseType && config2.responseType === "blob") {
                  select.url = window.URL.createObjectURL(res.data);
                } else {
                  select.url = res;
                }
              }
            });
          }
        });
      }
      fileList.value = files || [];
    });
    const fileList = ref([]);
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
        dialogImageUrl.value = file.url;
        dialogVisible.value = true;
      }
    };
    const handleBeforeUpload = async (file) => {
      const fileTypes = props2.item.options.fileTypes || [];
      if (!fileTypes.some((ext) => {
        return file.type === "image/" + ext;
      })) {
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
      if (props2.item.options.base64) {
        console.log("file :>> ", file);
        const resBase64 = await getBase64(file).catch(() => {
          if (props2.h5) {
            Toast({
              message: "\u56FE\u7247\u8F6C\u6362\u9519\u8BEF\uFF01",
              icon: "info-o",
              iconSize: "20px"
            });
          } else {
            proxy.$message.error("\u56FE\u7247\u8F6C\u6362\u9519\u8BEF\uFF01");
          }
          return false;
        });
        const fileBase64 = await suofang(resBase64).catch(() => {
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
        const _file = fileList.value.find((m) => m.uid === file.uid);
        _file.image = fileBase64.split(",")[1];
      }
    };
    const handleOnSuccess = (response, uploadFile, uploadFiles) => {
      console.log("handleOnSuccess :>> ", response);
      console.log("uploadFile :>> ", uploadFile);
      console.log("uploadFiles :>> ", uploadFiles);
      const { uid, name, size, imageId, url } = response;
      if (size)
        uploadFile.size = size;
      if (imageId)
        uploadFile.imageId = imageId;
      if (url)
        uploadFile.url = url;
      const list = uploadFiles.map((m) => {
        const { uid: uid2, name: name2, size: size2, imageId: imageId2, url: url2 } = m;
        return { uid: uid2, name: name2, size: size2, imageId: imageId2, url: url2 };
      });
      emit("update:modelValue", list);
    };
    const handleOnError = (error, uploadFile, uploadFiles) => {
      console.log("handleOnError :>> ", error);
      console.log("uploadFile :>> ", uploadFile);
      console.log("uploadFiles :>> ", uploadFiles);
      console.log("fileList :>> ", fileList);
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
        timeout: 999999,
        onUploadProgress: (progressEvent) => {
          file.percentage = Number((progressEvent.loaded / progressEvent.total * 100).toFixed(2));
        }
      };
      if (props2.item.options.base64) {
        const { image } = file;
        proxy.$axios.post(options.action, { image }, config).then((response) => {
          file.progress = "success";
          const { data } = response;
          const { success, result } = data;
          if (success) {
            setTimeout(() => {
              options.onSuccess(result);
            }, 1e3);
          } else {
            setTimeout(() => {
              options.onSuccess(response);
            }, 1e3);
          }
        }).catch((error) => {
          file.progress = "warning";
          setTimeout(() => {
            options.onError(error);
          }, 1e3);
        });
      } else {
        config["Content-Type"] = "multipart/form-data";
        const formdata = new FormData();
        formdata.append("uid", options.file.uid);
        formdata.append("file", options.file);
        proxy.$axios.post(options.action, formdata, config).then((response) => {
          file.progress = "success";
          setTimeout(() => {
            options.onSuccess(response);
          }, 1e3);
        }).catch((error) => {
          file.progress = "warning";
          setTimeout(() => {
            options.onError(error);
          }, 1e3);
        });
      }
    };
    const getBase64 = (file) => {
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
    };
    const suofang = (base64) => {
      return new Promise(function(resolve, reject) {
        var scale = 0.8;
        for (let index2 = 1 * 1024 * 1024; index2 < base64.length; index2 += 1 * 1024 * 1024) {
          scale = scale * 0.9;
        }
        var _img = new Image();
        _img.src = base64;
        _img.onload = async function() {
          var _canvas = document.createElement("canvas");
          var w = this.width * scale;
          var h = this.height * scale;
          _canvas.setAttribute("width", w);
          _canvas.setAttribute("height", h);
          _canvas.getContext("2d").drawImage(this, 0, 0, w, h);
          var base642 = _canvas.toDataURL("image/jpeg");
          if (base642.length > 500 * 1024) {
            resolve(await suofang(base642));
          } else {
            return resolve(base642);
          }
        };
      });
    };
    const uploadBtn = ref(null);
    const clickRightIcon = () => {
      var _a;
      (_a = uploadBtn.value.$.vnode.el) == null ? void 0 : _a.click();
    };
    return {
      fieldRef,
      dialogImageUrl,
      dialogVisible,
      fileList,
      uploadBtn,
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
const _withScopeId = (n) => (pushScopeId("data-v-44cb7cb9"), n = n(), popScopeId(), n);
const _hoisted_1$2 = { key: 0 };
const _hoisted_2$1 = { style: { "display": "flex", "width": "100%" } };
const _hoisted_3$1 = ["src"];
const _hoisted_4 = { class: "el-upload-list__item-info" };
const _hoisted_5 = { class: "el-upload-list__item-name" };
const _hoisted_6 = { class: "el-upload-list__item-file-name" };
const _hoisted_7 = { class: "el-upload-list__item-name" };
const _hoisted_8 = { class: "el-upload-list__item-file-size" };
const _hoisted_9 = { class: "el-upload-list__item-status-label" };
const _hoisted_10 = { class: "el-upload-list__item-actions" };
const _hoisted_11 = ["onClick"];
const _hoisted_12 = {
  key: 0,
  class: "ep-upload__tip"
};
const _hoisted_13 = { style: { "display": "flex", "width": "100%" } };
const _hoisted_14 = ["src"];
const _hoisted_15 = { class: "el-upload-list__item-info" };
const _hoisted_16 = { class: "el-upload-list__item-name" };
const _hoisted_17 = { class: "el-upload-list__item-file-name" };
const _hoisted_18 = { class: "el-upload-list__item-name" };
const _hoisted_19 = { class: "el-upload-list__item-file-size" };
const _hoisted_20 = { class: "el-upload-list__item-status-label" };
const _hoisted_21 = /* @__PURE__ */ _withScopeId(() => /* @__PURE__ */ createElementVNode("i", { class: "el-icon--close-tip" }, "\u6309 delete \u952E\u53EF\u5220\u9664", -1));
const _hoisted_22 = { class: "el-upload-list__item-actions" };
const _hoisted_23 = ["onClick"];
const _hoisted_24 = {
  key: 0,
  class: "ep-upload__tip"
};
const _hoisted_25 = ["src"];
function _sfc_render$9(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_progress = resolveComponent("el-progress");
  const _component_i_ep_check = resolveComponent("i-ep-check");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_i_ep_close = resolveComponent("i-ep-close");
  const _component_i_ep_zoom_in = resolveComponent("i-ep-zoom-in");
  const _component_el_upload = resolveComponent("el-upload");
  const _component_van_field = resolveComponent("van-field");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_widget_form_item = __unplugin_components_0;
  return _ctx.h5 ? (openBlock(), createElementBlock("div", _hoisted_1$2, [
    createVNode(_component_van_field, {
      class: "m-van-cell",
      name: _ctx.item.options && _ctx.item.options.name,
      label: _ctx.item.options && _ctx.item.options.label,
      required: _ctx.item.options && _ctx.item.options.required,
      rules: _ctx.rules,
      readonly: "",
      "right-icon": "add-o",
      autocomplete: "off",
      onClickRightIcon: $setup.clickRightIcon
    }, {
      input: withCtx(() => [
        createVNode(_component_el_upload, {
          ref: "fieldRef",
          "file-list": $setup.fileList,
          "onUpdate:file-list": _cache[0] || (_cache[0] = ($event) => $setup.fileList = $event),
          "list-type": "picture",
          style: { "width": "100%" },
          accept: "image/*",
          action: _ctx.item.options && _ctx.item.options.action,
          disabled: _ctx.item.options && _ctx.item.options.disabled,
          limit: _ctx.item.options && _ctx.item.options.limit,
          "before-upload": $setup.handleBeforeUpload,
          "on-success": $setup.handleOnSuccess,
          "on-error": $setup.handleOnError,
          "on-exceed": $setup.handleOnExceed,
          "http-request": $setup.handleHttpRequest
        }, {
          file: withCtx(({ file }) => [
            createElementVNode("div", _hoisted_2$1, [
              createElementVNode("img", {
                class: "el-upload-list__item-thumbnail",
                src: file.url,
                alt: ""
              }, null, 8, _hoisted_3$1),
              createElementVNode("div", _hoisted_4, [
                createElementVNode("a", _hoisted_5, [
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
              createElementVNode("label", _hoisted_9, [
                createVNode(_component_el_icon, { class: "el-icon--upload-success el-icon--check" }, {
                  default: withCtx(() => [
                    createVNode(_component_i_ep_check)
                  ]),
                  _: 1
                })
              ]),
              createVNode(_component_el_icon, { class: "el-icon--upload-success el-icon--close" }, {
                default: withCtx(() => [
                  createVNode(_component_i_ep_close, {
                    onClick: ($event) => $setup.handleRemove(file)
                  }, null, 8, ["onClick"])
                ]),
                _: 2
              }, 1024)
            ]),
            createElementVNode("span", _hoisted_10, [
              createElementVNode("span", {
                class: "el-upload-list__item-preview",
                onClick: ($event) => $setup.handlePictureCardPreview(file)
              }, [
                createVNode(_component_el_icon, { class: "m-icon" }, {
                  default: withCtx(() => [
                    createVNode(_component_i_ep_zoom_in)
                  ]),
                  _: 1
                })
              ], 8, _hoisted_11)
            ])
          ]),
          tip: withCtx(() => [
            _ctx.item.options.uploadTip ? (openBlock(), createElementBlock("div", _hoisted_12, toDisplayString(_ctx.item.options.uploadTip), 1)) : createCommentVNode("", true)
          ]),
          default: withCtx(() => [
            createVNode(_component_el_button, {
              ref: "uploadBtn",
              type: "default"
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(_ctx.item.options.btn), 1)
              ]),
              _: 1
            }, 512)
          ]),
          _: 1
        }, 8, ["file-list", "action", "disabled", "limit", "before-upload", "on-success", "on-error", "on-exceed", "http-request"])
      ]),
      _: 1
    }, 8, ["name", "label", "required", "rules", "onClickRightIcon"])
  ])) : (openBlock(), createBlock(_component_widget_form_item, {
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
      createVNode(_component_el_upload, {
        ref: "fieldRef",
        "file-list": $setup.fileList,
        "onUpdate:file-list": _cache[1] || (_cache[1] = ($event) => $setup.fileList = $event),
        "list-type": "picture",
        style: { width: "100%" },
        action: _ctx.item.options && _ctx.item.options.action,
        disabled: _ctx.item.options && _ctx.item.options.disabled,
        limit: _ctx.item.options && _ctx.item.options.limit,
        "before-upload": $setup.handleBeforeUpload,
        "on-success": $setup.handleOnSuccess,
        "on-error": $setup.handleOnError,
        "on-exceed": $setup.handleOnExceed,
        "http-request": $setup.handleHttpRequest
      }, {
        file: withCtx(({ file }) => [
          createElementVNode("div", _hoisted_13, [
            createElementVNode("img", {
              class: "el-upload-list__item-thumbnail",
              src: file.url,
              alt: ""
            }, null, 8, _hoisted_14),
            createElementVNode("div", _hoisted_15, [
              createElementVNode("a", _hoisted_16, [
                createElementVNode("span", _hoisted_17, toDisplayString(file.name), 1)
              ]),
              createElementVNode("a", _hoisted_18, [
                createElementVNode("span", _hoisted_19, toDisplayString(Number(file.size / 1024 / 1024).toFixed(2) + " MB"), 1)
              ]),
              file.status === "uploading" ? (openBlock(), createBlock(_component_el_progress, {
                key: 0,
                type: "line",
                "stroke-width": 2,
                percentage: Number(file.percentage || 0),
                style: { "margin-top": "0.5rem" }
              }, null, 8, ["percentage"])) : createCommentVNode("", true)
            ]),
            createElementVNode("label", _hoisted_20, [
              createVNode(_component_el_icon, { class: "el-icon--upload-success el-icon--check" }, {
                default: withCtx(() => [
                  createVNode(_component_i_ep_check)
                ]),
                _: 1
              })
            ]),
            createVNode(_component_el_icon, { class: "el-icon--upload-success el-icon--close" }, {
              default: withCtx(() => [
                createVNode(_component_i_ep_close, {
                  onClick: ($event) => $setup.handleRemove(file)
                }, null, 8, ["onClick"])
              ]),
              _: 2
            }, 1024),
            _hoisted_21
          ]),
          createElementVNode("span", _hoisted_22, [
            createElementVNode("span", {
              class: "el-upload-list__item-preview",
              onClick: ($event) => $setup.handlePictureCardPreview(file)
            }, [
              createVNode(_component_el_icon, { class: "m-icon" }, {
                default: withCtx(() => [
                  createVNode(_component_i_ep_zoom_in)
                ]),
                _: 1
              })
            ], 8, _hoisted_23)
          ])
        ]),
        tip: withCtx(() => [
          _ctx.item.options.uploadTip ? (openBlock(), createElementBlock("div", _hoisted_24, toDisplayString(_ctx.item.options.uploadTip), 1)) : createCommentVNode("", true)
        ]),
        default: withCtx(() => [
          createVNode(_component_el_button, { type: "default" }, {
            default: withCtx(() => [
              createTextVNode(toDisplayString(_ctx.item.options.btn), 1)
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["file-list", "action", "disabled", "limit", "before-upload", "on-success", "on-error", "on-exceed", "http-request"]),
      createVNode(_component_el_dialog, {
        modelValue: $setup.dialogVisible,
        "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.dialogVisible = $event)
      }, {
        default: withCtx(() => [
          createElementVNode("img", {
            style: { "width": "100%" },
            src: $setup.dialogImageUrl,
            alt: "Preview Image"
          }, null, 8, _hoisted_25)
        ]),
        _: 1
      }, 8, ["modelValue"])
    ]),
    _: 1
  }, 8, ["designer", "rules", "prop", "label", "selected", "index", "card-index"]));
}
var mImgupload = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["render", _sfc_render$9], ["__scopeId", "data-v-44cb7cb9"]]);
var __glob_0_5 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  "default": mImgupload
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
  const _component_widget_form_item = __unplugin_components_0;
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
  const _component_widget_form_item = __unplugin_components_0;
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
  const _component_widget_form_item = __unplugin_components_0;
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
          items.value = res.data.result || res.data;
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
  const _component_widget_form_item = __unplugin_components_0;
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
  const _component_widget_form_item = __unplugin_components_0;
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
  const _component_widget_form_item = __unplugin_components_0;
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
  const _component_widget_form_item = __unplugin_components_0;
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
const modules = { "./m-card.vue": __glob_0_0, "./m-cascader.vue": __glob_0_1, "./m-checkbox.vue": __glob_0_2, "./m-date.vue": __glob_0_3, "./m-fileupload.vue": __glob_0_4, "./m-imgupload.vue": __glob_0_5, "./m-input.vue": __glob_0_6, "./m-number.vue": __glob_0_7, "./m-radio.vue": __glob_0_8, "./m-select.vue": __glob_0_9, "./m-text.vue": __glob_0_10, "./m-textarea.vue": __glob_0_11, "./m-time.vue": __glob_0_12 };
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
const _hoisted_2 = { key: 0 };
const _hoisted_3 = { key: 0 };
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_van_cell_group = resolveComponent("van-cell-group");
  const _component_van_form = resolveComponent("van-form");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_config_provider = resolveComponent("el-config-provider");
  return openBlock(), createBlock(_component_el_config_provider, { locale: $setup.locale }, {
    default: withCtx(() => [
      createElementVNode("div", _hoisted_1$1, [
        $props.h5 ? (openBlock(), createBlock(_component_van_form, {
          key: 0,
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
                    widget.type === "card" ? (openBlock(), createElementBlock("div", _hoisted_2, [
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
                    ])) : (openBlock(), createBlock(resolveDynamicComponent(`m-${widget.type}`), {
                      key: 1,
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
              _: 1
            })
          ]),
          _: 1
        }, 8, ["label-width", "label-align", "input-align"])) : (openBlock(), createBlock(_component_el_form, {
          key: 1,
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
                widget.type === "card" ? (openBlock(), createElementBlock("div", _hoisted_3, [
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
                ])) : (openBlock(), createBlock(resolveDynamicComponent(`m-${widget.type}`), {
                  key: 1,
                  modelValue: $setup.formModel[widget.options.name],
                  "onUpdate:modelValue": ($event) => $setup.formModel[widget.options.name] = $event,
                  "form-data": $setup.formModel,
                  item: widget,
                  index: index2
                }, null, 8, ["modelValue", "onUpdate:modelValue", "form-data", "item", "index"]))
              ], 4);
            }), 128))
          ]),
          _: 1
        }, 8, ["class", "model", "label-position", "label-width", "size"]))
      ])
    ]),
    _: 1
  }, 8, ["locale"]);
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
    }
  },
  setup(props2) {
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
      return list;
    });
    const addItem = (item) => {
      const { name, label: title } = item.options;
      const obj = {
        name,
        title,
        value: props2.formData[name]
      };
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
      return obj;
    };
    onMounted(() => {
      props2.widgetList.forEach((item) => {
        if (item.type === "select") {
          const { source, action } = item.options;
          if (source === "dynamic") {
            axios$1.get(action).then(function(res) {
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
      detailCells
    };
  }
};
const _hoisted_1 = { class: "detail-form-container" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return openBlock(), createElementBlock("div", _hoisted_1, [
    (openBlock(true), createElementBlock(Fragment, null, renderList($setup.detailCells, (item, index2) => {
      return openBlock(), createElementBlock("div", {
        key: index2,
        class: normalizeClass(["detail-cell", $props.cellClass]),
        style: normalizeStyle($setup.cellStype)
      }, [
        createElementVNode("div", {
          class: normalizeClass($props.h5 ? "detail-cell__title_h5" : "detail-cell__title"),
          style: normalizeStyle($setup.labelStyle)
        }, toDisplayString(item.title), 7),
        createElementVNode("div", {
          class: normalizeClass($props.h5 ? "detail-cell__value_h5" : "detail-cell__value")
        }, toDisplayString(item.value), 3)
      ], 6);
    }), 128))
  ]);
}
var DetailForm = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-07669ccb"]]);
var axios = axios$1.create({
  baseURL: "/",
  timeout: 3e4,
  headers: {
    post: {
      "Content-Type": "application/json"
    }
  }
});
var index$1 = "";
var index = "";
const install = function(app, request = axios) {
  app.use(Form);
  app.use(Field);
  app.use(CellGroup);
  app.use(Radio);
  app.use(RadioGroup);
  app.use(Checkbox);
  app.use(CheckboxGroup);
  app.use(Stepper);
  app.use(Cascader);
  app.use(Popup);
  app.use(Picker);
  app.use(DatetimePicker);
  app.component(RenderForm.name, RenderForm);
  app.component(DetailForm.name, DetailForm);
  app.config.globalProperties.$axios = request;
};
var installRender = {
  install
};
export { DetailForm, RenderForm, installRender as default };
