<template>
  <div class="f-menu" :style="{ width: $store.state.asideWidth }">
      <el-menu
        :collapse="isCollapse"
        :default-active="defaultActive"
        unique-opened
        class="el-menu-vertical-demo"
        :collapse-transition = "false"
        v-for="(item,index) in asideMenus" :key="index"
        @select="handleSelect"
      >
        <el-sub-menu v-if="item.child && item.child.length > 0">
          <template #title>
            <el-icon>
              <component :is="item.icon"></component>
            </el-icon>
            <span>{{ item.name }}</span>
          </template>
          <el-menu-item v-for="(child,childIndex) in item.child" :key="childIndex" :index="child.frontpath">
            <el-icon>
              <component :is="child.icon"></component>
            </el-icon>
            {{ child.name }}
          </el-menu-item>
        </el-sub-menu>


        <el-menu-item v-else :index="item.frontpath">
          <span>{{ item.name }}</span>
        </el-menu-item>
      </el-menu>
  </div>
</template>

<script setup>
import { computed,ref, registerRuntimeCompiler } from "vue";
import { useRouter,useRoute,onBeforeRouteUpdate  } from "vue-router";
import { useStore } from "vuex";
const router = useRouter();
const route = useRoute();
const store = useStore();
const defaultActive = ref(route.path);

onBeforeRouteUpdate((to, from) => {
  defaultActive.value = to.path;
});

const asideMenus = computed(() => store.state.menus);

// 侧边栏折叠
const isCollapse = computed(() => store.state.asideWidth === "64px");


const handleSelect = (e) => {
    console.log(e)
    router.push(e)
}

</script>

<style lang="postcss" scoped>
  .f-menu {
    transition: all 0.2s;
    position: absolute;
    top: 64px;
    bottom: 0;
    left: 0;
    overflow-y: auto;
    overflow-x: hidden;
    @apply shadow-md fixed bg-light-50;
  }

  .f-menu::-webkit-scrollbar{
    width: 0px;
  }
</style>