<template>
  <div class="login">
    <!-- 头部 -->
    <van-nav-bar title="会员登录" left-arrow @click-left="$router.go(-1)"/>
    <!-- 主体 -->
    <div class="container">
      <div class="title">
      <h3>手机号登录</h3>
      <p>未注册的手机号登录后将自动注册</p>
      </div>
    <div class="form">
      <div class="form-item">
        <input v-model="mobile" class="inp" type="text" maxlength="11" placeholder="请输入手机号码">
      </div>
      <div class="form-item">
        <input v-model="picCode" class="inp" type="text" maxlength="5" placeholder="请输入图形验证码">
        <img v-if='picUrl' :src='picUrl' alt="" @click="getCode">
      </div>
      <div class="form-item">
        <input v-model="msgCode" class="inp" type="text" placeholder="请输入短信验证码">
        <button @click="getCode">{{ second === totalSecond ? '获取验证码' : second + '秒后重新发送' }}</button>
      </div>
    </div>
  <div @click="login" class="login-btn">登录</div>
    </div>
  </div>
</template>

<script>
import { getPicCode, getMsgCode, codeLogin } from '@/api/login'
// import { Toast } from 'vant'
export default {
  data () {
    return {
      picUrl: '',
      picKey: '',
      totalSecond: 5,
      second: 5,
      timer: null,
      picCode: '', // 图形验证码
      mobile: '', // 手机号
      msgCode: ''
    }
  },
  async created () {
    this.getpicCode()
  },
  destroyed () {
    clearInterval(this.timer)
  },
  methods: {
    async getpicCode () {
      const { data: { base64, key } } = await getPicCode()
      this.picKey = key
      this.picUrl = base64

      // Toast('提示内容')
      // this.$toast('获取成功')
      // this.$toast.success('成功文案')
    },
    async getCode () {
      if (!this.validFn()) {
        return
      }
      if (!this.timer && this.second === this.totalSecond) {
        // 发请求
        await getMsgCode(this.picCode, this.picKey, this.mobile)

        this.$toast('短信发送成功，注意查收')

        this.timer = setInterval(() => {
          this.second--

          if (this.second <= 0) {
            clearInterval(this.timer)
            this.timer = null
            this.second = this.totalSecond
          }
        }, 1000)
      }
    },
    // 校验输入框内容
    validFn () {
      if (!/^1[3-9]\d{9}$/.test(this.mobile)) {
        this.$toast('请输入正确的手机号')
        return false
      }
      if (!/^\w{4}$/.test(this.picCode)) {
        this.$toast('请输入正确的图形验证码')
        return false
      }
      return true
    },
    // 登录
    async login () {
      if (!this.validFn()) {
        return
      }
      if (!/^\d{6}$/.test(this.msgCode)) {
        this.$toast('请输入正确的手机验证码')
        return
      }
      try {
        const res = await codeLogin(this.msgCode, this.mobile)
        console.log('登录接口返回数据:', res) // 关键：查看 res 结构
        // 假设接口返回格式为 { status: 200, data: { token: 'xxx', userId: 'xxx' } }
        if (res.status === 200) {
          // 确认 res.data 中是否有 token
          console.log('登录返回的 token:', res.data.token)
          // 存入 Vuex
          this.$store.commit('user/setUserInfo', {
            token: res.data.token, // 确保从接口返回中正确提取 token
            userId: res.data.userId // 其他必要信息
          })
          // 打印 Vuex 存储结果
          console.log('登录后 Vuex userInfo:', this.$store.state.user.userInfo)
          // 正常情况下，这里应输出 { token: 'xxx', userId: 'xxx' }

          this.$toast('登录成功')
          const url = this.$route.query.backUrl || '/'
          this.$router.replace(url)
        }
      } catch (error) {
        console.error('登录失败:', error)
      }
    }
  }
}
</script>

<style lang='less' scoped>
.container {
  padding: 49px 29px;
  .title {
    margin-bottom: 20px ;
    h3 {
      font-size: 26px;
      font-weight: normal;
    }
    p {
      font-size: 14px;
      line-height: 40px;
      color: #b8b8b8;
    }
  }
  .form-item {
    border-bottom: 1px, solid #f3f1f2;
    padding: 8px;
    margin-bottom: 14px;
    display: flex;
    align-items: center;
    .inp {
      display: block;
      border: none;
       outline: none;
      height: 32px;
      font-size: 14px;
      flex: 1;
    }
    img {
       width: 94px;
      height: 31px;
    }
    button {
      height: 31px;
      border: none;
      font-size: 13px;
      color: #cea26a;
      background-color: transparent;
      padding-right: 9px;
    }
  }
  .login-btn {
    width: 100%;
    height: 42px;
    margin-top: 39px;
    background: linear-gradient(90deg,#ecb53c,#ff9211);
    color: #fff;
    border-radius: 39px;
    box-shadow: 0 10px 20px 0 rgba(0,0,0,.1);
    letter-spacing: 2px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>
