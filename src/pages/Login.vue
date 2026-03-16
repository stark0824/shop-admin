<template>
  <el-row class="login-container">
    <el-col :lg="16" :md="12" class="left">
      <div>
        <div class="text-5xl text-light-50 mb-4">划水鸭 AI商城</div>
        <div class="text-gray-200 text-sm">链接人的智慧，创造品牌价值</div>
      </div>
    </el-col>
    <el-col :lg="8" :md="12" class="right">
      <h2 class="font-bold text-gray-800 text-3xl"></h2>
      <div class="flex items-center justify-center my-5 text-gray-300 space-x-4">
        <span class="h-[1px] w-16 bg-gray-200"></span>
        <span>账号密码登录</span>
        <span class="h-[1px] w-16 bg-gray-200"></span>
      </div>
      <!-- 表单 -->
      <!-- 使用 el-form 组件创建表单 -->
      <el-form :rules="rules" ref="formRef" :model="form" label-width="auto" class="w-[250px]">
        <el-form-item prop="username">
          <el-input v-model="form.username" placeholder="请输入用户名">
            <template #prefix>
              <el-icon class="el-input__icon">
                <Avatar />
              </el-icon>
            </template>
          </el-input>
        </el-form-item>
        <el-form-item prop="password">
          <el-input show-password v-model="form.password" type="password" placeholder="请输入密码">
            <template #prefix>
              <el-icon class="el-input__icon">
                <Lock />
              </el-icon>
            </template>
          </el-input>
        </el-form-item>

        <el-form-item>
          <el-button
            type="primary"
            @click="onSubmit"
            class="w-[250px]"
            color="#626aef"
            :loading="loading"
          >登 录</el-button>
        </el-form-item>
      </el-form>
      <!-- el-form end -->
    </el-col>
  </el-row>
</template>
<script setup>
import { ref, reactive,onMounted,onBeforeUnmount } from "vue";
import { toast } from "~/composables/util";
import { useRouter } from "vue-router";
import { useStore } from "vuex";

const store = useStore();
const router = useRouter();

// do not use same name with ref
const form = reactive({
  username: "15117995393",
  password: "123456"
});

const rules = {
  username: [
    { required: true, message: "用户名不能为空", trigger: "blur" },
    { min: 3, max: 11, message: "用户名长度为1-11个字符", trigger: "blur" }
  ],
  password: [
    { required: true, message: "密码不能为空", trigger: "blur" },
    { min: 3, max: 12, message: "密码长度为3-12个字符", trigger: "blur" }
  ]
};

const formRef = ref(null);
const loading = ref(false);
const onSubmit = () => {
  formRef.value.validate(valid => {
    if (!valid) {
      return false;
    }
    loading.value = true;

    store.dispatch("login", {
        username: form.username,
        password: form.password
      })
      .then(() => {
        toast("登录成功", "success");
        router.push({ path: "/" });
      }).finally(() => {
        loading.value = false;
      });
  });
};

// 监听回车事件
function onKeyUp(e){
    if(e.key == "Enter") onSubmit()
}

// 添加键盘监听
onMounted(()=>{
    document.addEventListener("keyup",onKeyUp)
})
// 移除键盘监听
onBeforeUnmount(()=>{
    document.removeEventListener("keyup",onKeyUp)
})
</script>

<style lang="postcss" scoped>
.login-container {
  @apply min-h-screen bg-indigo-500;
}

.login-container .left,
.login-container .right {
  @apply flex items-center justify-center;
}

.login-container .right {
  @apply bg-light-50 flex-col;
}
</style>