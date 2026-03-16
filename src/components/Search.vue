<template>
  <el-form :model="searchForm" label-width="80px" class="mb-3" size="small">
    <el-row :gutter="20">
      <!-- <el-col :span="8" :offset="0">
        <el-form-item label="关键词">
          <el-input v-model="searchForm.title" placeholder="商品名称" clearable></el-input>
        </el-form-item>
      </el-col>-->
      <slot />
      <template v-if="showSearch">
        <slot name="show" />
      </template>
      <el-col :span="8" :offset="showSearch ? 0 : 8">
        <div class="flex items-center justify-end">
          <el-button type="primary" @click="$emit('search', searchForm)">搜索</el-button>
          <el-button @click="$emit('reset')">重置</el-button>
          <el-button v-if="hasShowSearch" type="primary" text @click="showSearch = !showSearch">
            {{showSearch ? "隐藏" : "显示"}}
            <el-icon class="ml-1">
              <component :is="showSearch ? 'ArrowUp' : 'ArrowDown'"></component>
            </el-icon>
          </el-button>
        </div>
      </el-col>
    </el-row>
  </el-form>
</template>

<script setup>
import { ref, useSlots } from "vue";

const showSearch = ref(false);
defineEmits(["search", "reset", "update:showSearch"]);

defineProps({
  searchForm: Object,
});
const slots = useSlots();

const hasShowSearch = ref(!!slots.show);
</script>