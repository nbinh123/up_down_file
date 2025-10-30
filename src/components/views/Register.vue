<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
      <!-- Logo -->
      <div class="flex flex-col items-center mb-6">
        <img
          src="https://upload.wikimedia.org/wikipedia/vi/thumb/8/8f/Logo_dhxd_dn.png/220px-Logo_dhxd_dn.png"
          alt="Logo"
          class="w-16 h-16 mb-2"
        />
        <h2 class="text-lg font-semibold text-gray-800 uppercase">
          Trường Đại học Kiến Trúc Đà Nẵng
        </h2>
        <h3 class="text-xl font-bold text-blue-700 mt-1">Đăng ký tài khoản</h3>
      </div>

      <!-- Form -->
      <form @submit.prevent="register" class="space-y-4">
        <!-- Username -->
        <div>
          <label class="block text-gray-700 mb-1">Tài khoản <span class="text-red-500">*</span></label>
          <div class="flex items-center border rounded-lg px-3">
            <i class="fa fa-user text-gray-400 mr-2"></i>
            <input
              v-model="form.username"
              type="text"
              placeholder="Nhập tên tài khoản"
              class="w-full py-2 focus:outline-none"
              required
            />
          </div>
        </div>

        <!-- Email -->
        <div>
          <label class="block text-gray-700 mb-1">Địa chỉ email <span class="text-red-500">*</span></label>
          <div class="flex items-center border rounded-lg px-3">
            <i class="fa fa-envelope text-gray-400 mr-2"></i>
            <input
              v-model="form.email"
              type="email"
              placeholder="Nhập email"
              class="w-full py-2 focus:outline-none"
              required
            />
          </div>
        </div>

        <!-- Full name -->
        <div>
          <label class="block text-gray-700 mb-1">Họ tên</label>
          <div class="flex items-center border rounded-lg px-3">
            <i class="fa fa-id-card text-gray-400 mr-2"></i>
            <input
              v-model="form.fullname"
              type="text"
              placeholder="Nhập họ tên"
              class="w-full py-2 focus:outline-none"
            />
          </div>
        </div>

        <!-- Password -->
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-gray-700 mb-1">Mật khẩu <span class="text-red-500">*</span></label>
            <div class="flex items-center border rounded-lg px-3">
              <i class="fa fa-lock text-gray-400 mr-2"></i>
              <input
                v-model="form.password"
                type="password"
                placeholder="********"
                class="w-full py-2 focus:outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label class="block text-gray-700 mb-1">Nhập lại mật khẩu <span class="text-red-500">*</span></label>
            <div class="flex items-center border rounded-lg px-3">
              <i class="fa fa-lock text-gray-400 mr-2"></i>
              <input
                v-model="form.confirmPassword"
                type="password"
                placeholder="********"
                class="w-full py-2 focus:outline-none"
                required
              />
            </div>
          </div>
        </div>

        <!-- Submit -->
        <button
          type="submit"
          class="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Đăng ký
        </button>
      </form>

      <!-- Login link -->
      <div class="text-center mt-6 text-gray-600">
        Bạn đã có tài khoản?
        <router-link to="/login" class="text-blue-600 font-medium hover:underline">
          Đăng nhập ngay
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from "vue";

const form = reactive({
  username: "",
  email: "",
  fullname: "",
  password: "",
  confirmPassword: "",
});

function register() {
  // Gọi API backend của bạn ở đây, ví dụ:
  console.log("Đăng ký:", form);
  alert("Đăng ký thành công!");
}
</script>

<!-- Font Awesome CDN -->
<!-- Thêm vào đây hoặc trong index.html -->
<style>
@import url("https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css");
</style>
