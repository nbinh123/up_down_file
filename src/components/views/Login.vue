<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="bg-white shadow-lg rounded-2xl w-96 p-8">
      <h2 class="text-2xl font-bold text-center text-gray-800 mb-6">Đăng nhập</h2>

      <div class="space-y-4">
        <div>
          <label class="block text-sm text-gray-600 mb-1">Tên đăng nhập</label>
          <input v-model="username" type="text"
                 placeholder="Nhập tên đăng nhập"
                 class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
        </div>

        <div>
          <label class="block text-sm text-gray-600 mb-1">Mật khẩu</label>
          <input v-model="password" type="password"
                 placeholder="Nhập mật khẩu"
                 class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
        </div>

        <button @click="login"
                class="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
          Đăng nhập
        </button>

        <p class="text-center text-sm text-gray-500 mt-4">
          Chưa có tài khoản?
          <router-link to="/register" class="text-blue-600 hover:underline">Đăng ký ngay</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import axios from "axios"
import { ref } from "vue"
import { useRouter } from "vue-router"

const username = ref("")
const password = ref("")
const router = useRouter()

const login = async () => {
  try {
    const res = await axios.post("http://localhost:5000/user/login", {
      username: username.value,
      password: password.value
    })
    alert(res.data.message)
    localStorage.setItem("token", res.data.token)
    router.push("/dashboard")
  } catch (err) {
    alert(err.response?.data?.message || "Lỗi đăng nhập")
  }
}
</script>
