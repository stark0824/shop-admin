<template>
  <div>
    <div class="f-tag-list" :style="{ left: $store.state.asideWidth }">
      <el-tabs
        v-model="activeTag"
        type="card"
        class="flex-1"
        @tab-remove="removeTab"
        style="min-width:100px"
        @tab-change="changeTab"
      >
        <el-tab-pane
          :closable="item.path != '/'"
          v-for="item in tabList"
          :key="item.path"
          :label="item.title"
          :name="item.path"
        ></el-tab-pane>
      </el-tabs>

      <!-- 标签下拉菜单 --->
      <span class="tag-btn">
        <el-dropdown @command="handleClose">
          <span class="el-dropdown-link">
            <el-icon>
              <arrow-down />
            </el-icon>
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="clearOther">关闭其他</el-dropdown-item>
              <el-dropdown-item command="clearAll">关闭全部</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </span>
    </div>
    <div style="height:44px;"></div>
  </div>
</template>

<script setup>
import { useTabList } from "~/composables/useTabList.js";

const { tabList, activeTag, removeTab, changeTab, handleClose } = useTabList();

</script>

<style lang="postcss" scoped>
.f-tag-list {
  @apply fixed bg-gray-100 flex items-center px-2;
  top: 64px;
  right: 0;
  height: 44px;
  z-index: 100;
}

.tag-btn {
  @apply bg-white rounded ml-auto flex items-center justify-center px-2;
  height: 32px;
}

:deep(.el-tabs__header) {
  @apply mb-0;
  border: 0 !important;
}

:deep(.el-tabs__nav) {
  border: 0 !important;
}

:deep(.el-tabs__item) {
  border: 0 !important;
  height: 32px;
  line-height: 32px;
  @apply bg-white mx-1 rounded;
}

:deep(.el-tabs__nav-prev),
:deep(.el-tabs__nav-next) {
  height: 32px;
  line-height: 32px;
}

:deep(.is-disabled) {
  @apply text-gray-300;
  cursor: not-allowed;
}
</style>