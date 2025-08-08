<template>
  <div class="address-container">
    <van-nav-bar
      title="收获地址"
      left-arrow
      @click-left="onClickLeft"
    />
    <van-address-list
      v-model="chosenAddressId"
      :list="longLongAddress"
      :disabled-list="disabledList"
      default-tag-text="默认"
      :add-button-text="buttonText"
      @add="onAdd"
      @edit="onEdit"
    >
      <template #item-bottom="{ item }">
        <div class="custom-icon-group">
          <van-icon
            name="edit"
            size="18"
            class="icon-item"
            @click.stop="handleEdit(item)"
          />
          <van-icon
            name="delete-o"
            size="18"
            class="icon-item"
            @click.stop="handleDelete(item)"
          />
        </div>
      </template>
    </van-address-list>
  </div>
</template>

<script>
import { Toast } from 'vant'
import { mapGetters } from 'vuex'

export default {
  created () {
    this.$store.dispatch('pay/getAddressActions')
  },
  data () {
    return {
      chosenAddressId: '1',
      buttonText: '添加新地址',
      disabledList: []
    }
  },
  methods: {
    onAdd () {
      Toast('新增地址')
    },
    onEdit (item, index) {
      Toast(`编辑地址: ${index}`)
    },
    onClickLeft () {
      this.$router.back()
    },
    handleEdit (item) {
      console.log('编辑地址', item)
    },
    handleDelete (item) {
      console.log('删除地址', item)
    }
  },
  computed: {
    ...mapGetters('pay', ['longLongAddress'])
  }
}
</script>

<style scoped>
/* 修复样式穿透：确保所有地址项应用样式 */
.address-container ::v-deep.van-address-item {
  position: relative;
  padding-right: 80px; /* 右侧预留图标空间 */
}

/* 隐藏所有默认编辑图标（穿透修复） */
.van-address-item__edit {
  display: none !important;
}

/* 图标组定位（固定在右下角） */
.custom-icon-group {
  position: absolute;
  right: 16px;   /* 距离右侧间距 */
  bottom: 12px;  /* 距离底部间距 */
  display: flex;
  gap: 16px;     /* 图标间距 */
}

/* 单个图标样式 */
.icon-item {
  color: #666;          /* 默认颜色 */
  font-size: 18px;      /* 图标大小 */
}

.icon-item:active {
  color: #fa2209;       /* 点击反馈色 */
}
</style>
