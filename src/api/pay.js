import request from '@/utils/request'

export const getAddress = () => {
  return request.get('/address/list')
}

// 获取收获地址详情
// export const getAddressDetail = (addressId) => {
//   return request.get('/address/detail', {
//     params: {
//       addressId
//     }
//   })
// }
