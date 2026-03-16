<template>
  <div>
    <template v-if="panels.length == 0">
      <el-row :gutter="20">
      <el-col :span="6" v-for="i in 4" :key="i">
        <!--骨架屏效果-->
        <el-skeleton style="width: 100%" animated loading>
          <template #template>
            <el-card shadow="never" class="border-0">
              <template #header>
                <div class="flex justify-between">
                  <el-skeleton-item variant="text" style="width: 50%" />
                  <el-skeleton-item variant="text" style="width: 10%" />
                </div>
              </template>

              <el-skeleton-item variant="h3" style="width: 50%" />
              <el-divider />
              <div class="flex justify-between text-sm text-gray-500">
                <el-skeleton-item variant="text" style="width: 50%" />
                <el-skeleton-item variant="text" style="width: 10%" />
              </div>
            </el-card>
          </template>
        </el-skeleton>
      </el-col>
    </el-row>
    </template>

    <el-row :gutter="20">
      <el-col :span="6" :offset="0" v-for="(item,index) in panels" :key="index">
        <el-card shadow="never" class="border-0">
          <template #header>
            <div class="flex justify-between">
              <span class="text-sm">{{ item.title }}</span>
              <el-tag :type="item.unitColor" effect="light">{{ item.unit }}</el-tag>
            </div>
          </template>

          <span class="text-3xl font-bold text-gray-500">
            
            <!-- {{ item.value }} -->
            <CountTo :value="item.value" :duration="5000" />
            </span>
          <el-divider />
          <div class="flex justify-between text-sm text-gray-500">
            <span>{{ item.subTitle }}</span>
            <span>{{ item.subValue }}</span>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <IndexNavs />

    <el-row :gutter="20" class="mt-5">
      <el-col :span="12" :offset="0">
        <IndexChart />
      </el-col>
      <el-col :span="12" :offset="0">
        <IndexCard title="店铺及商品提示" tips="店铺及商品提示" :data="goods" class="mb-3"/>
        <IndexCard title="交易提示" tips="需要立即处理的交易订单" :data="order"/>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { getStatistics1,getStatistics2 } from "~/api/index.js";
import CountTo from "~/components/CountTo.vue";
import IndexNavs from "~/components/IndexNavs.vue";
import IndexChart from "../components/IndexChart.vue";
import IndexCard from "../components/IndexCard.vue";
const panels = ref([]);
const goods = ref([]);
const order = ref([]);

getStatistics1().then(res => {
  panels.value = res.panels;
});

getStatistics2().then(res => {
  goods.value = res.goods;
  order.value = res.order;
});
</script>