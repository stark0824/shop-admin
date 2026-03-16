<template>
  <div style="width: 100%;" class="flex items-center">
    <el-icon :size="20" v-if="modelValue" class="mr-2">
      <component :is="modelValue" />
    </el-icon>
    <el-select filterable :modelValue="modelValue" placeholder="请选择图标" @change="handleChange">
      <el-option v-for="item in icons" :key="item" :label="item" :value="item">
        <div class="flex items-center justify-center">
          <el-icon>
            <component :is="item" />
          </el-icon>
          <span class="text-gray-500 m-2 ml-auto">{{ item }}</span>
        </div>
      </el-option>
    </el-select>
  </div>
</template>
<script setup>
import { ref, reactive } from "vue";
import * as iconList from "@element-plus/icons-vue";
const icons = ref(Object.keys(iconList));
defineProps({
  modelValue: {
    type: String,
    default: ""
  }
});

const emit = defineEmits(["update:modelValue"]);

const handleChange = icon => {
  emit("update:modelValue", icon);
};
</script>