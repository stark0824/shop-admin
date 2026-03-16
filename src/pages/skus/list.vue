<template>
  <el-card shadow="never" class="border-0">
    <!-- 新增|刷新 -->
    <ListHeader
      layout="create,delete,refresh"
      @create="handleCreate"
      @refresh="getData"
      @delete="handleMultiDelete"
    />

    <el-table
      
      :data="tableData"
      stripe
      style="width: 100%"
      v-loading="loading"
      ref="multipleTableRef"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" :selectable="selectable" width="55" />
      <el-table-column prop="name" label="规格名称" />
      <el-table-column prop="default" label="规格描述" />
      <el-table-column prop="order" label="排序" />
      <el-table-column prop="create_time" label="创建时间" width="380px" />
      <el-table-column label="状态" width="120">
        <template #default="{ row }">
          <el-switch
            :modelValue="row.status"
            :active-value="1"
            :inactive-value="0"
            :loading="row.statusLoading"
            :disabled="row.super == 1"
            @change="handleStatusChange($event,row)"
          ></el-switch>
        </template>
      </el-table-column>

      <el-table-column label="操作" width="300px" align="center">
        <template #default="scope">
          <el-button size="small" text @click.stop="handleEdit(scope.row)">修改</el-button>

          <el-popconfirm
            title="是否要删除该规格?"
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
        <el-form-item label="规格名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入规格名称"></el-input>
        </el-form-item>

        <el-form-item label="排序" prop="order">
          <el-input-number v-model="form.order" :min="0" :max="999"></el-input-number>
        </el-form-item>

        <el-form-item label="状态" prop="status">
          <el-switch v-model="form.status" :active-value="1" :inactive-value="0"></el-switch>
        </el-form-item>

        <el-form-item label="规格值" prop="default">
          <TagInput v-model="form.default" />
        </el-form-item>
      </el-form>
    </FormDrawer>
  </el-card>
</template>
<script setup>
import { ref, reactive, computed } from "vue";
import ListHeader from "~/components/ListHeader.vue";
import FormDrawer from "~/components/FormDrawer.vue";
import TagInput from "~/components/TagInput.vue";
import { toast } from "~/composables/util";
import { useInitTable, useInitForm } from "~/composables/useCommon.js";
const treeHeight = ref(0);
import {
  getSkusList,
  createSkus,
  updateSkus,
  deleteSkus,
  updateSkusStatus
} from "~/api/skus.js";

const defaultExpandedKeys = ref([]);
const treeRef = ref(null);
const checkStrictly = ref(false);
const {
  searchForm,
  resetSearchForm,
  tableData,
  loading,
  currentPage,
  total,
  limit,
  getData,
  handleDelete,
  handleStatusChange,
  handleMultiDelete,
  multipleTableRef,
  handleSelectionChange
} = useInitTable({
  searchForm: {
    keyword: ""
  },
  getList: getSkusList,
  delete: deleteSkus,
  updateStatus: updateSkusStatus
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
    name: "",
    status: 1,
    default: "",
    order: 500
  },
  rules: {
    name: [
      {
        required: true,
        message: "请输入规格名称",
        trigger: "blur"
      }
    ],
    default: [
      {
        required: true,
        message: "请输入规格描述",
        trigger: "blur"
      }
    ]
  },
  getData,
  update: updateSkus,
  create: createSkus
});

const setRoleFormDrawerRef = ref(null);
const ruleList = ref([]);
const handleSetRoleSubmit = () => {
  setRoleFormDrawerRef.value.showLoading();
  setRoleRules(roleId.value, ruleIds.value)
    .then(res => {
      setRoleFormDrawerRef.value.close();
      toast("权限配置成功");
      getData();
    })
    .finally(() => {
      setRoleFormDrawerRef.value.hideLoading();
    });
};

// 当前用户拥有的权限ID
const ruleIds = ref([]);
const roleId = ref(null);
function openSetRule(row) {
  treeHeight.value = window.innerHeight - 170;
  checkStrictly.value = true;
  roleId.value = row.id;
  getRuleList(1).then(res => {
    ruleList.value = res.list;
    defaultExpandedKeys.value = res.list.map(o => o.id);
    setRoleFormDrawerRef.value.open(row);

    ruleIds.value = row.rules.map(o => o.id);
    setTimeout(() => {
      treeRef.value.setCheckedKeys(ruleIds.value);
      checkStrictly.value = false;
    }, 100);
  });
}

const handleTreeCheck = (...e) => {
  const { checkedKeys, halfCheckedKeys } = e[1];
  ruleIds.value = [...checkedKeys, ...halfCheckedKeys];
};
</script>