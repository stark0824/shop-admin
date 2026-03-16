<template>
  <el-card shadow="never" class="border-0">
    <!-- 新增|刷新 -->
    <ListHeader @create="handleCreate" @refresh="getData" />

    <el-table :data="tableData" stripe style="width: 100%" v-loading="loading">
      <el-table-column prop="title" label="公告标题" />
      <el-table-column prop="create_time" label="创建时间" width="380px" />
      <el-table-column label="操作" width="180px" align="center">
        <template #default="scope">
          <el-button size="small" text @click.stop="handleEdit(scope.row)">修改</el-button>

          <el-popconfirm
            title="是否要删除该公告?"
            confirm-button-text="确认"
            cancel-button-text="取消"
            @confirm="handleDelete(scope.row.id)"
          >
            <template #reference>
              <el-button size="small" type="danger" text>删除</el-button>
            </template>
          </el-popconfirm>
        </template>
      </el-table-column>
    </el-table>

    <div class="flex items-center justify-center mt-5">
      <el-pagination
        background
        layout="prev,pager, next"
        :total="total"
        :current-page="currentPage"
        :page-sizes="limit"
        @current-change="getData"
      />
    </div>
    <FormDrawer ref="formDrawerRef" :title="drawerTitle" @submit="handleSubmit">
      <el-form
        :model="form"
        ref="formRef"
        :rules="rules"
        label-width="80px"
        :inline="false"
        size="normal"
      >
        <el-form-item label="公告标题" prop="title">
          <el-input v-model="form.title" placeholder="请输入公告标题"></el-input>
        </el-form-item>

        <el-form-item label="公告内容" prop="content">
          <el-input
            type="textarea"
            v-model="form.content"
            rows="5"
            maxlength="500"
            placeholder="请输入公告内容"
            show-word-limit
          ></el-input>
        </el-form-item>
      </el-form>
    </FormDrawer>
  </el-card>
</template>
<script setup>
import { ref, reactive, computed } from "vue";
import ListHeader from "~/components/ListHeader.vue";
import FormDrawer from "~/components/FormDrawer.vue";
import { toast } from "~/composables/util";
import { useInitTable, useInitForm } from "~/composables/useCommon.js";

import {
  getNoticeList,
  createNotice,
  updateNotice,
  deleteNotice
} from "~/api/notice.js";

const {
  searchForm,
  resetSearchForm,
  tableData,
  loading,
  currentPage,
  total,
  limit,
  getData,
  handleDelete
} = useInitTable({
  searchForm: {
    keyword: ""
  },
  getList: getNoticeList,
  delete: deleteNotice
});

const {
  formDrawerRef,
  formRef,
  form,
  roles,
  drawerTitle,
  handleSubmit,
  handleEdit,
  handleCreate
} = useInitForm({
  form: {
    title: "",
    content: ""
  },
  rules: {
    title: [
      {
        required: true,
        message: "请输入公告标题",
        trigger: "blur"
      }
    ],
    content: [
      {
        required: true,
        message: "请输入公告内容",
        trigger: "blur"
      }
    ]
  },
  getData,
  update: updateNotice,
  create: createNotice
});
</script>