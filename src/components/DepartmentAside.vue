<template>
  <el-aside width="220px" class="image-aside" v-loading="loading">
    <div class="top">
      <!-- <AsideList
        :active="activeId == item.id"
        v-for="(item,index) in list"
        :key="index"
        @edit="handleEdit(item)"
        @delete="handleDelete(item)"
        @click="handleChangeActiveId(item)"
      >{{ item.name }}</AsideList>-->

      <el-menu
        default-active="2"
        class="el-menu-vertical-demo"
        @open="handleOpen"
        @close="handleClose"
        v-for="(item,index) in list"
        :key="index"
      >
        <el-sub-menu v-if="item.children && item.children.length > 0" :index="item.id">
          <template #title>
            <el-icon>
              <FolderRemove />
            </el-icon>
            {{ item.department_name }}
          </template>
          <el-menu-item
            v-for="(child,index) in item.children"
            :key="index"
            @click="handleChangeActiveId(child)"
          >
          <el-icon>
              <FolderRemove />
            </el-icon>
          {{ child.department_name }}</el-menu-item>
        </el-sub-menu>

        <el-menu-item v-else :index="item.department_id">
          <el-icon>
              <FolderRemove />
            </el-icon>
          <span>{{ item.department_name }}</span>
        </el-menu-item>
      </el-menu>
    </div>

    <div class="bottom">
      <el-pagination
        background
        layout="prev, next"
        :total="total"
        :current-page="currentPage"
        :page-sizes="limit"
        @current-change="getData"
      />
    </div>
  </el-aside>

  <FormDrawer :title="drawerTitle" ref="formDrawerRef" @submit="handleSubmit">
    <el-form :model="form" ref="formRef" :rules="rules" label-width="80px" :inline="false">
      <el-form-item label="图库名称" prop="name">
        <el-input v-model="form.name"></el-input>
      </el-form-item>

      <el-form-item label="排序" prop="sort">
        <el-input-number v-model="form.sort" :min="1" :max="1000" />
      </el-form-item>
    </el-form>
  </FormDrawer>
</template>
<script setup>
import { reactive, ref } from "vue";
import AsideList from "./AsideList.vue";
import FormDrawer from "./FormDrawer.vue";
import {
  getImagesClassLists,
  createdImagesClass,
  updateImagesClass,
  deleteImagesClass
} from "~/api/image.js";
import { toast } from "~/composables/util.js";

import { getDepartmentList } from "~/api/department.js";
const loading = ref(false);
const list = ref([]);

//分页
const currentPage = ref(1);
const total = ref(0);
const limit = ref(10);

function getData(p = null) {
  if (typeof p == "number") {
    currentPage.value = p;
  }
  loading.value = true;
  getDepartmentList(currentPage.value)
    .then(res => {
      console.log(res);
      list.value = res.list;
      total.value = res.totalCount;
      let item = list.value[0];
      if (item) {
        handleChangeActiveId(item);
      }
    })
    .finally(() => {
      loading.value = false;
    });
}

getData();

const formDrawerRef = ref(null);
const editId = ref(0);
const drawerTitle = editId.value > 0 ? "修改图库分类" : "新增图库分类";

const handleCreate = () => {
  form.name = "";
  form.sort = 50;
  formDrawerRef.value.open();
};
const form = reactive({
  name: "",
  sort: 50
});

const rules = {
  name: [{ required: true, message: "图库名称不能为空", trigger: "blur" }]
};

const formRef = ref(null);
const handleSubmit = () => {
  formDrawerRef.value.showLoading();
  formRef.value.validate(valid => {
    if (!valid) {
      return false;
    }
    const fun =
      editId.value > 0
        ? updateImagesClass(editId.value, form)
        : createdImagesClass(form);
    fun
      .then(res => {
        toast("创建成功");
        getData(editId.value > 0 ? currentPage.value : 1);
        formDrawerRef.value.close();
      })
      .finally(() => {
        formDrawerRef.value.hideLoading();
      });
  });
};

const activeId = ref(0);
const emit = defineEmits(["change"]);
const handleChangeActiveId = item => {
  activeId.value = item.id;
  //emit("change", item.id);
};

defineExpose({
  handleCreate
});

const handleEdit = item => {
  form.name = item.name;
  form.sort = item.order;
  editId.value = item.id;
  console.log(item);
  formDrawerRef.value.open();
};

const handleDelete = item => {
  formDrawerRef.value.showLoading();
  deleteImagesClass(item.id)
    .then(res => {
      toast("删除成功", "success", true);
      getData(1);
    })
    .finally(() => {
      formDrawerRef.value.showLoading();
    });
};
</script>

<style lang="postcss">
.image-aside {
  border-right: 1px solid #eee;
  position: relative;
}

.image-aside .top {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  bottom: 50px;
  overflow-y: auto;
}

.image-aside .bottom {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 50px;
  @apply flex items-center justify-center;
}
</style>