<template>
  <div>
    <el-drawer v-model="showDrawer" :title="title" :close-on-click-modal="false" :size="size" :destroy-on-close="destroyOnClose">
      <div class="formDrawer">
        <div class="body">
            <slot></slot>
        </div>
        <div class="actions">
            <el-button type="primary" @click="submit" :loading="loading">{{confirmText}}</el-button>
            <el-button type="default" @click="close">取消</el-button>
        </div>
      </div>
    </el-drawer>
  </div>
</template>

<script setup>
import { fa } from "element-plus/es/locales.mjs";
import { ref } from "vue";
const showDrawer = ref(false);
const loading = ref(false);

//抽屉的打开和关闭
const open = () => {
  showDrawer.value = true;
};

const close = () => {
  showDrawer.value = false;
};

//加载的打开和关闭
const showLoading = () => {
  loading.value = true;
};
const hideLoading = () => {
  loading.value = false;
};

const emit = defineEmits(['submit'])

const submit = () => {
  emit('submit')
}

//向父组件暴漏方法
defineExpose({
    open,
    close,
    showLoading,
    hideLoading
});

const props = defineProps({
  title: String,
  size: {
    type: String,
    default: "45%"
  },
  destroyOnClose: {
    type: Boolean,
    default: true
  },
  confirmText: {
    type: String,
    default: "确定"
  }
})

</script>
<style lang="postcss">
.formDrawer {
  width: 100%;
  height: 100%;
  position: relative;
  @apply flex flex-col;
}

.formDrawer .body {
  flex: 1;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 50px;
  overflow-y:auto;
}

.formDrawer .actions {
  height: 50px;
  @apply mt-auto flex items-center
}
</style>