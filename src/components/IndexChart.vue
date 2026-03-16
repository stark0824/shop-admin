<template>
  <el-card shadow="never">
    <template #header>
      <div class="flex justify-between">
        <span class="text-sm">订单统计</span>
        <div>
          <el-check-tag
            :checked="current == item.value"
            v-for="(item,index) in options "
            :key="index"
            style="margin-right: 8px"
            @click="handleChoose(item.value)"
          >{{item.text}}</el-check-tag>
        </div>
      </div>
    </template>
    <!-- card body -->
    <div ref="el" id="chart" style="width:100%;height:300px;"></div>
  </el-card>
</template>
<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { useResizeObserver } from "@vueuse/core";
import * as echarts from "echarts";
import { getStatistics3 } from "../api/index";

const current = ref("week");
const options = [
  {
    value: "month",
    text: "近1个月"
  },
  {
    value: "week",
    text: "近1周"
  },
  {
    value: "hour",
    text: "近24小时"
  }
];

const handleChoose = type => {
  current.value = type;
  getData();
};

var myChart = null;
onMounted(() => {
  var chartDom = document.getElementById("chart");
  if (chartDom) {
    myChart = echarts.init(chartDom);
    myChart.showLoading();
    getData();
  }
});

function getData() {
  let option = {
    xAxis: {
      type: "category",
      data: []
    },
    yAxis: {
      type: "value"
    },
    series: [
      {
        data: [],
        type: "bar"
      }
    ]
  };
  getStatistics3(current.value).then(res => {
    console.log(res);
    option.xAxis.data = res.x;
    option.series[0].data = res.y;
    myChart.setOption(option);
    myChart.hideLoading();
  });

  onBeforeUnmount(() => {
    if (myChart) myChart.dispose(myChart);
  });
}

const el = ref(null);
useResizeObserver(el, entries => {
  if(myChart) myChart.resize();
});
</script>