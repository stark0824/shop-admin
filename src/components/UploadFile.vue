<template>
  <el-upload drag :action="uploadImageAction" multiple :headers="{token}" name="img" :data="data" :on-success="handleSuccess" :on-error="handleError">
    <el-icon class="el-icon--upload">
      <upload-filled />
    </el-icon>
    <div class="el-upload__text">
      将文件拖放到此处或
      <em>点击上传</em>
    </div>
    <template #tip>
      <div class="el-upload__tip">文件小于500kb的jpg/png文件</div>
    </template>
  </el-upload>
</template>
<script setup>
import { uploadImageAction } from "~/api/image.js";
import { getToken } from "~/composables/auth.js";
import { toast } from "~/composables/util.js";
const token = getToken();
defineProps({
  data: {
    type: Object,
    default: {}
  }
});

const emit = defineEmits(["success"]);

const handleSuccess = (response, uploadFile,uploadFiles) => {
    console.log(response);
    emit("success", {
        uploadFile,
        uploadFiles,
        response
    });
}

const handleError = (err, uploadFile,uploadFiles) => {
    let message = JSON.parse(err.message).msg || "上传失败";
    emit("error", {
        uploadFile,
        uploadFiles,
        err
    });
    toast(message, "error");
}
</script>