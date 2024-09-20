<template>
  <div class="m-designer">
    <div class="m-designer-card">
      <div class="m-designer-card-wrapper">
        <div class="title">
          <van-field v-model="title" label="01." placeholder="请输入文本框标题" :required="required" />
        </div>
        <div class="value">
          <van-field readonly placeholder="可以填写任意文本" />
        </div>
        <div class="footer">
          <div class="left">
            <!-- <span><van-icon name="add-o" />选项</span> -->
          </div>
          <div class="right">
            <span><van-checkbox v-model="required">必填</van-checkbox></span>
            <van-icon name="ellipsis" />
          </div>
        </div>
      </div>
    </div>
    <div class="m-designer-card">
      <div class="m-designer-card-wrapper">
        <div class="title">
          <van-field label="02." placeholder="请输入单选框标题" :required="required" />
        </div>
        <div class="value">
          <van-field right-icon="delete-o" placeholder="请输入单选项名称" />
          <van-field right-icon="delete-o" placeholder="请输入单选项名称" />
          <van-field right-icon="delete-o" placeholder="请输入单选项名称" />
        </div>
        <div class="footer">
          <div class="left">
            <span><van-icon name="add-o" />选项</span>
          </div>
          <div class="right">
            <span><van-checkbox v-model="required">必填</van-checkbox></span>
            <van-icon name="ellipsis" />
          </div>
        </div>
      </div>
    </div>
    <div class="m-designer-btn-add">
      <van-icon name="plus" />{{ addBtn }}
    </div>
  </div>
</template>

<script>
import { reactive, toRefs } from 'vue'

export default {
  props: {
    /** 配置双向绑定 */
    modelValue: {
      type: Object,
      default: null
    }
  },
  setup() {
    const state = reactive({
      addBtn: '提交项',
      required: true,
      title: '第一个问题？'
    })

    return {
      ...toRefs(state)
    }
  }
}
</script>

<style lang="scss">
.m-designer {
  position: relative;
  padding: 16px;

  &-card {
    background: #F4F5F9;
    border-radius: 8px;
    padding: 16px;
    margin-bottom: 10px;
    &-wrapper {
      font-size: 14px;

      .title {
        display: flex;
        align-items: center;
        .van-cell {
          padding: 8px 16px;
          padding-left: 0;
          background: transparent;
          font-weight: 500;
          font-size: 14px;
          color: #4A4A4A;
        }
        .van-field__label {
          width: auto;
          margin-right: 8px;
          color: #000;
        }
      }
      .value {
        margin-top: 4px;
        .van-cell {
          border-radius: 8px;
          padding: 8px 16px;
          margin-bottom: 4px;
          background: transparent;
        }
      }
      .footer {
        margin-top: 16px;
        display: flex;
        justify-content: space-between;
        font-size: 12px;
        font-weight: 500;

        .left {
          color: var(--van-primary-color);
        }

        .right {
          display: flex;
        }

        .van-checkbox {
          font-size: 12px;
        }
        .van-checkbox__icon {
          font-size: 12px;
        }
        .van-icon-add-o {
          margin-right: 4px;
        }
        .van-icon-ellipsis {
          font-size: 20px;
          margin-left: 12px;
        }
        .van-checkbox__label {
          margin-left: 4px;
        }
        .van-checkbox__icon--checked .van-icon {
          color: var(--van-checkbox-checked-icon-color);
          background-color: #fff;
          border-color: var(--van-checkbox-checked-icon-color);
        }
        .van-checkbox__label {
          color: #999;
        }
      }
    }

  }

  &-btn-add {
    background: #F4F5F9;
    border-radius: 8px;
    font-weight: 500;
    font-size: 14px;
    color: var(--van-primary-color);
    line-height: 14px;
    padding: 16px;
    display: flex;
    justify-content: center;
    .van-icon-plus {
      margin-right: 4px;
    }
  }
}
</style>
