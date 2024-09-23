<template>
  <div class="m-designer">
    <div class="m-designer-card">
      <div class="m-designer-card-wrapper input-field">
        <div class="title">
          <van-field v-model="title1" type="textarea" rows="1" autosize label="01." placeholder="请输入标题" :required="required" />
          <van-icon name="jiantoushang" class-prefix="m-icon" color="#999" />
          <van-icon name="jiantouxia" class-prefix="m-icon" color="#4A4A4A" />
        </div>
        <div class="value">
          <van-field readonly placeholder="可以填写任意文本" />
        </div>
        <div class="footer flex-end">
          <div class="right">
            <span><van-checkbox v-model="required">必填</van-checkbox></span>
            <van-icon name="ellipsis" />
          </div>
        </div>
      </div>
    </div>

    <div class="m-designer-card">
      <div class="m-designer-card-wrapper number-field">
        <div class="title">
          <van-field v-model="title2" type="textarea" rows="1" autosize label="02." placeholder="请输入标题" :required="required" />
          <van-icon name="jiantoushang" class-prefix="m-icon" color="#4A4A4A" />
          <van-icon name="jiantouxia" class-prefix="m-icon" color="#4A4A4A" />
        </div>
        <div class="value">
          <van-field type="number" readonly placeholder="只能填写数字" />
        </div>
        <div class="footer flex-end">
          <div class="right">
            <span><van-checkbox v-model="required">必填</van-checkbox></span>
            <van-icon name="ellipsis" />
          </div>
        </div>
      </div>
    </div>

    <div class="m-designer-card">
      <div class="m-designer-card-wrapper textarea-field">
        <div class="title">
          <van-field v-model="title3" type="textarea" rows="1" autosize label="03." placeholder="请输入标题" :required="required" />
          <van-icon name="jiantoushang" class-prefix="m-icon" color="#4A4A4A" />
          <van-icon name="jiantouxia" class-prefix="m-icon" color="#4A4A4A" />
        </div>
        <div class="value">
          <van-field type="textarea" rows="1" autosize maxlength="2000" show-word-limit readonly placeholder="可以填写任意文本" />
        </div>
        <div class="footer flex-end">
          <div class="right">
            <span><van-checkbox v-model="required">必填</van-checkbox></span>
            <van-icon name="ellipsis" />
          </div>
        </div>
      </div>
    </div>

    <div class="m-designer-card">
      <div class="m-designer-card-wrapper radio-field">
        <div class="title">
          <van-field v-model="title4" type="textarea" rows="1" autosize label="04." placeholder="请输入标题" :required="required" />
          <van-icon name="jiantoushang" class-prefix="m-icon" color="#4A4A4A" />
          <van-icon name="jiantouxia" class-prefix="m-icon" color="#4A4A4A" />
        </div>
        <div class="value">
          <van-field right-icon="remove" icon-prefix="m-icon" placeholder="请输入单选项名称">
            <template #right-icon>
              <van-icon name="remove" class-prefix="m-icon" color="#FF4848" />
            </template>
          </van-field>
          <van-field right-icon="remove" icon-prefix="m-icon" placeholder="请输入单选项名称">
            <template #right-icon>
              <van-icon name="remove" class-prefix="m-icon" color="#FF4848" />
            </template>
          </van-field>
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

    <div class="m-designer-card">
      <div class="m-designer-card-wrapper checkbox-field">
        <div class="title">
          <van-field v-model="title5" type="textarea" rows="1" autosize label="05." placeholder="请输入标题" :required="required" />
          <van-icon name="jiantoushang" class-prefix="m-icon" color="#4A4A4A" />
          <van-icon name="jiantouxia" class-prefix="m-icon" color="#4A4A4A" />
        </div>
        <div class="value">
          <van-field right-icon="remove" icon-prefix="m-icon" placeholder="请输入复选项名称">
            <template #right-icon>
              <van-icon name="remove" class-prefix="m-icon" color="#FF4848" />
            </template>
          </van-field>
          <van-field right-icon="remove" icon-prefix="m-icon" placeholder="请输入复选项名称">
            <template #right-icon>
              <van-icon name="remove" class-prefix="m-icon" color="#FF4848" />
            </template>
          </van-field>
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

    <div class="m-designer-card">
      <div class="m-designer-card-wrapper fileupload-field">
        <div class="title">
          <van-field v-model="title6" type="textarea" rows="1" autosize label="06." placeholder="请输入标题" :required="required" />
          <van-icon name="jiantoushang" class-prefix="m-icon" color="#999" />
          <van-icon name="jiantouxia" class-prefix="m-icon" color="#4A4A4A" />
        </div>
        <div class="uploader">
          <van-icon name="photograph" />
          <div><span>最多可以上传10个附件</span></div>
        </div>
        <div class="footer flex-end">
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
      title1: '第一个问题？',
      title2: '',
      title3: '',
      title4: '',
      title5: '',
      title6: ''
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
    padding: 8px 16px;
    margin-bottom: 10px;
    &-wrapper {
      font-size: 14px;

      .title {
        display: flex;
        align-items: center;
        .van-cell {
          padding: 8px 0;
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
        .m-icon {
          margin-left: 8px;
        }
      }
      .value {
        border-radius: 8px;
        background: #fff;
        margin: 8px 0;
        .van-cell {
          background: transparent;
          padding: 8px 16px;
        }
        .m-icon {
          font-size: 14px;
        }
      }
      .uploader {
        display: flex;
        flex-direction: column;
        border-radius: 8px;
        width: 107px;
        height: 107px;
        background: #fff;
        align-items: center;
        justify-content: center;
        color: #dcdee0;
        font-size: 24px;
        padding: 0 4px;
        box-sizing: content-box;

        span {
          font-weight: 500;
          font-size: 10px;
          color: #999999;
          line-height: 10px;
        }
      }
      .footer {
        padding: 8px 0;
        display: flex;
        justify-content: space-between;
        font-size: 12px;
        font-weight: 500;

        &.flex-end {
          justify-content: flex-end;
        }

        .left {
          color: var(--van-primary-color);
        }

        .right {
          display: flex;
          align-items: center;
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
          margin-left: 8px;
          font-size: 14px;
          line-height: 20px;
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
