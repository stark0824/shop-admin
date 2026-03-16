<template>
  <div>
    <el-card shadow="never">
      <template #header>
        <div class="flex justify-between">
          <span class="text-sm">{{ title }}</span>
          <el-tag type="danger" effect="light">{{ tips }}</el-tag>
        </div>
      </template>
      <div>
        <el-row :gutter="20">
          <el-col :span="6" :offset="0" v-for="(item,index) in data" :key="index">
            <el-card shadow="hover" class="border-0 bg-light-200">
              <div class="flex flex-col items-center justify-center cursor-pointer">
                <span class="text-xl mb-2">{{item.value}}</span>
                <span class="text-xs text-gray-500">{{item.label}}</span>
              </div>
            </el-card>
          </el-col>
        </el-row>
      </div>
    </el-card>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: ""
  },
  tips: {
    type: String,
    default: ""
  },
  data: {
    type: Array,
    default: []
  }
});
</script>