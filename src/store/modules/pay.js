import { getAddress } from '@/api/pay'

export default {
  namespaced: true,
  state () {
    return {
      addressList: [],
      checkList: []
    }
  },
  mutations: {
    getAddress (state, addressList) {
      state.addressList = addressList || []
    },
    handlePay (state, checkList) {
      state.checkList = checkList
    }
  },
  actions: {
    async getAddressActions (context) {
      const { data } = await getAddress()
      context.commit('getAddress', data.list)
    }
  },
  getters: {
    longAddress (state) {
      if (!state.addressList.length) return ''
      const firstAddr = state.addressList[0]
      const region = firstAddr.region || { province: '', city: '', region: '' }
      return `${region.province}${region.city}${region.region}${firstAddr.detail || ''}`
    },
    longLongAddress (state) {
      console.log('原始地址列表：', state.addressList)
      // 用数组存储多个地址对象
      const longlongList = []

      if (state.addressList && state.addressList.length) {
        state.addressList.forEach((item, index) => {
          const region = item.region || { province: '', city: '', region: '' }
          // 解构赋值语法（键值对形式）
          const addressObj = {
            id: index + 1, // 用索引+1作为id
            name: item.name || '', // 姓名（假设item有name字段）
            tel: item.phone || '', // 电话（假设item有phone字段）
            address: `${region.province}${region.city}${region.region}${item.detail || ''}`, // 完整地址
            isDefault: item.isDefault || false // 是否默认地址（假设item可能有isDefault字段）
          }
          // 用push添加到数组
          longlongList.push(addressObj)
        })
      }

      console.log('处理后的地址列表：', longlongList)
      return longlongList // 返回包含所有地址对象的数组
    }
  }
}
