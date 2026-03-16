<template>
  <el-main class="image-main" v-loading="loading">
    <div class="top p-3">
      <!-- <div v-for="(item,index) in list" :key="index">111</div> -->
      <el-row :gutter="10">
        <el-col :span="6" :offset="0" v-for="(item,index) in list" :key="index">
          <el-card shadow="hover" class="relative mb-3" :body-style="{'padding':0}" :class="{'border-blue-500':item.checked}">
            <el-image
              :src="item.url"
              fit="fill"
              class="w-full h-[150px]"
              style="width: 100%;"
              :preview-src-list="[item.url]"
              show-progress
              :initial-index="0"
            ></el-image>
            <div class="image-title">{{ item.name }}</div>
            <div class="flex items-center justify-center p-2">
              <el-checkbox v-if="openChoose"  v-model="item.checked" @change="handleChooseChange(item)"/>
              <el-button type="primary" size="small" text @click="handleRename(item)">重命名</el-button>
              <el-popconfirm
                title="是否要删除该图片?"
                confirm-button-text="确认"
                cancel-button-text="取消"
                @confirm="handleDelete(item)"
              >
                <template #reference>
                  <el-button type="primary" size="small" text class="!m-0">删除</el-button>
                </template>
              </el-popconfirm>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>
    <div class="bottom">
      <el-pagination
        background
        layout="prev,pager, next"
        :total="total"
        :current-page="currentPage"
        :page-size="limit"
        @current-change="getData"
      />
    </div>
  </el-main>

  <el-drawer v-model="drawer" title="上传图片">
    <uploadFile :data="{image_class_id:classId}" @success="handleUploadSuccess" />
  </el-drawer>
</template>
<script setup>
import { ref,computed } from "vue";
import { getImageList, updateImage, deleteImage } from "~/api/image.js";
import { showPrompt, toast } from "~/composables/util.js";
import uploadFile from "~/components/UploadFile.vue";
//分页
const currentPage = ref(1);
const total = ref(0);
const limit = ref(10);
const loading = ref(false);
const list = ref([]);
const classId = ref(0);
const drawer = ref(false);

const props = defineProps({
  openChoose: {
    type: Boolean,
    default: false
  },
  limit: {
    type: Number,
    default: 1
  }
});
function getData(p = null) {
  if (typeof p == "number") {
    currentPage.value = p;
  }
  loading.value = true;
  console.log(currentPage.value);
  getImageList(classId.value, currentPage.value, 12)
    .then(res => {
      console.log(res);
      list.value = res.list.map(o => {
        o.checked = false;
        return o;
      });
      total.value = res.totalCount;
    })
    .finally(() => {
      loading.value = false;
    });
}

const loadData = (id) => {
  currentPage.value = 1;
  classId.value = id;
  console.log(classId.value);
  getData(classId.value, currentPage.value);
};

const handleRename = item => {
  showPrompt("重命名", item.name)
    .then(({ value }) => {
      loading.value = true;
      updateImage(item.id, value)
        .then(res => {
          toast("修改成功");
          item.name = value;
        })
        .catch(() => {
          toast("修改失败", "error");
        });
    })
    .finally(() => {
      loading.value = false;
    });
};

const handleDelete = item => {
  loading.value = true;
  deleteImage([item.id])
    .then(res => {
      toast("删除成功");
      getData();
    })
    .catch(() => {
      toast("删除失败", "error");
    })
    .finally(() => {
      loading.value = false;
    });
};

const openUploadFile = () => {
  drawer.value = true;
};

const handleUploadSuccess = () => {
  drawer.value = false;
  getData(1);
};


const checkedImages = computed(() => {
  return list.value.filter(o => o.checked);
});

const emit = defineEmits(["choose"]);
const handleChooseChange = (item) => {
  if(item.checked && checkedImages.value.length > props.limit){
    item.checked = false;
    toast(`最多只能选择${props.limit}张图片`, "error");
  }

  emit("choose", checkedImages.value)
};

defineExpose({
  loadData,
  openUploadFile
});
</script>
<style lang="postcss">
.image-main {
  position: relative;
}

.image-main .top {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  bottom: 50px;
  overflow-y: auto;
}

.image-main .bottom {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 50px;
  @apply flex items-center justify-center;
}

.image-title {
  position: absolute;
  top: 122px;
  left: -1px;
  right: -1px;
  @apply text-sm truncate text-gray-100 bg-opacity-50 bg-gray-800 px-2 py-1;
}
</style>