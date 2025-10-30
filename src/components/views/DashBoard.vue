<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-10 px-6 flex justify-center">
    <div class="w-full max-w-3xl bg-white rounded-3xl shadow-2xl p-8 transition-all duration-300 hover:shadow-blue-200">
      <h1 class="text-3xl font-extrabold text-center text-indigo-600 mb-10">Bảng điểm sinh viên</h1>

      <!-- Nhập ID sinh viên -->
      <div class="flex items-center gap-3 mb-8">
        <input
          v-model="studentId"
          type="number"
          placeholder="Nhập ID sinh viên..."
          class="flex-1 border-2 border-indigo-300 focus:border-indigo-500 focus:ring-0 rounded-xl p-3 text-gray-700 placeholder-gray-400 transition-all"
        />
        <button
          @click="fetchStudent"
          class="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold shadow hover:shadow-lg transition-all"
        >
          Lấy điểm
        </button>
      </div>

      <!-- Hiển thị điểm -->
      <transition name="fade">
        <div v-if="student" class="bg-indigo-50 rounded-2xl p-6 border border-indigo-200 mb-10">
          <h2 class="text-xl font-semibold mb-3 text-indigo-700 text-center">
            {{ student.name }}
          </h2>
          <div class="grid grid-cols-3 gap-6 text-center">
            <div class="bg-white p-4 rounded-xl shadow">
              <p class="text-gray-500 text-sm mb-1">Toán</p>
              <p class="text-2xl font-bold text-indigo-600">{{ student.math }}</p>
            </div>
            <div class="bg-white p-4 rounded-xl shadow">
              <p class="text-gray-500 text-sm mb-1">Văn</p>
              <p class="text-2xl font-bold text-indigo-600">{{ student.literature }}</p>
            </div>
            <div class="bg-white p-4 rounded-xl shadow">
              <p class="text-gray-500 text-sm mb-1">Anh</p>
              <p class="text-2xl font-bold text-indigo-600">{{ student.english }}</p>
            </div>
          </div>
        </div>
      </transition>

      <!-- Upload file -->
      <div class="border-t border-gray-200 pt-8">
        <h2 class="text-xl font-semibold mb-4 text-gray-700 text-center">Upload File</h2>

        <div class="flex flex-col items-center gap-4">
          <input
            type="file"
            @change="onFileChange"
            class="border border-gray-300 rounded-xl p-3 w-full max-w-md text-gray-600 cursor-pointer hover:border-indigo-400"
          />

          <button
            @click="upload"
            :disabled="uploading"
            class="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-semibold shadow hover:shadow-lg transition-all disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            <span v-if="!uploading">Tải lên</span>
            <span v-else>Đang tải lên...</span>
          </button>

          <!-- Progress bar -->
          <div v-if="progress > 0 && progress < 100" class="w-full max-w-md mt-2">
            <div class="w-full bg-gray-200 rounded-full h-3">
              <div
                class="bg-green-500 h-3 rounded-full transition-all"
                :style="{ width: progress + '%' }"
              ></div>
            </div>
            <p class="text-center text-sm text-gray-500 mt-1">{{ progress.toFixed(0) }}%</p>
          </div>

          <!-- Hiển thị file upload -->
          <div v-if="uploadedFileUrl" class="text-center mt-4">
            <p class="text-sm text-gray-700 mb-2">
              Upload thành công:
              <a
                :href="uploadedFileUrl"
                target="_blank"
                class="text-indigo-600 font-medium underline"
                >{{ uploadedFileUrl }}</a
              >
            </p>
            <button
              @click="downloadFile"
              class="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg font-medium shadow hover:shadow-md"
            >
              Tải file về
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import axios from "axios";

const studentId = ref("");
const student = ref(null);
const selectedFile = ref(null);
const uploadedFileUrl = ref("");
const progress = ref(0);
const uploading = ref(false);

// Lấy điểm sinh viên
const fetchStudent = async () => {
  console.log(studentId)
  try {
    const res = await axios.get(`http://localhost:5000/user/score/${studentId._value}`);
    student.value = res.data;
  } catch (err) {
    alert("Không tìm thấy sinh viên này!");
  }
};

// Chọn file
const onFileChange = (e) => {
  selectedFile.value = e.target.files[0];
};

// Upload file
const upload = async () => {
  if (!selectedFile.value) return alert("Chọn file trước!");
  const formData = new FormData();
  formData.append("file", selectedFile.value);
  uploading.value = true;
  progress.value = 0;

  try {
    const res = await axios.post("http://localhost:5000/api/students/upload", formData, {
      onUploadProgress: (e) => {
        progress.value = (e.loaded / e.total) * 100;
      },
    });

    uploadedFileUrl.value = res.data.url;
    uploading.value = false;
    progress.value = 100;
  } catch (err) {
    uploading.value = false;
    alert("Lỗi upload file!");
  }
};

// Tải file về
const downloadFile = async () => {
  const filename = uploadedFileUrl.value.split("/").pop();
  const res = await axios.get(`http://localhost:5000/api/students/download/${filename}`, {
    responseType: "blob",
  });
  const url = window.URL.createObjectURL(new Blob([res.data]));
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
};
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
