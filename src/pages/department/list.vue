<template>
    <el-container class="bg-white rounded" :style="{height: (h + 'px')}">
      <el-header class="image-header">
        <el-button type="primary" @click="handleOpenCreate">新增分类</el-button>
        <el-button type="warning" @click="openOpenUpload"> 上传图片</el-button>
      </el-header>
      <el-container>
        <!--aside-->
        <DepartmentAside ref="DepartmentAsideRef" @change="handleAisdeChange"/>
        <!--main-->
        <DepartmentMain ref="DepartmentMainRef"/>
      </el-container>
    </el-container>
</template>

<script setup>
import { ref } from 'vue'
import DepartmentAside from '~/components/DepartmentAside.vue';
import DepartmentMain from '~/components/DepartmentMain.vue';
const windowHeight = window.innerHeight || document.body.clientHeight
const h = windowHeight - 64 - 44 -40
const DepartmentAsideRef = ref(null)
const DepartmentMainRef = ref(null)
const handleOpenCreate = () => {
  DepartmentAsideRef.value.handleCreate()
}

const handleAisdeChange = (id) => {
  DepartmentMainRef.value.loadData(id)
}

const openOpenUpload = () => {
  DepartmentMainRef.value.openUploadFile()
}

</script>

<style lang="postcss" scoped>
.image-header{
  border-bottom: 1px solid #eeeeee;
  @apply flex items-center;
}
</style>