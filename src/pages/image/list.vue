<template>
    <el-container class="bg-white rounded" :style="{height: (h + 'px')}">
      <el-header class="image-header">
        <el-button type="primary" @click="handleOpenCreate">新增分类</el-button>
        <el-button type="warning" @click="openOpenUpload"> 上传图片</el-button>
      </el-header>
      <el-container>
        <!--aside-->
        <ImageAside ref="ImageAsideRef" @change="handleAisdeChange"/>
        <!--main-->
        <ImageMain ref="ImageMainRef"/>
      </el-container>
    </el-container>
</template>

<script setup>
import { ref } from 'vue'
import ImageAside from '~/components/ImageAside.vue';
import ImageMain from '~/components/ImageMain.vue';
const windowHeight = window.innerHeight || document.body.clientHeight
const h = windowHeight - 64 - 44 -40
const ImageAsideRef = ref(null)
const ImageMainRef = ref(null)
const handleOpenCreate = () => {
  ImageAsideRef.value.handleCreate()
}

const handleAisdeChange = (id) => {
  ImageMainRef.value.loadData(id)
}

const openOpenUpload = () => {
  ImageMainRef.value.openUploadFile()
}

</script>

<style lang="postcss" scoped>
.image-header{
  border-bottom: 1px solid #eeeeee;
  @apply flex items-center;
}
</style>