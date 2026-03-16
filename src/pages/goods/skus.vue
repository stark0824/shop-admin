<template>
  <FormDrawer ref="formDrawerRef" title="设置商品规格" size="70%" @submit="submit" destroy-on-close>
    <el-form :model="form">
      <el-form-item prop="sku_type">
        <el-radio-group label="规格类型" v-model="form.sku_type">
          <el-radio :label="0" border>单规格</el-radio>
          <el-radio :label="1" border>多规格</el-radio>
        </el-radio-group>
      </el-form-item>

      <template v-if="form.sku_type == 0">
        <el-form-item label="市场价格">
          <el-input v-model="form.sku_value.oprice" placeholder="市场价格">
            <template #append>元</template>
          </el-input>
        </el-form-item>

        <el-form-item label="销售价格">
          <el-input v-model="form.sku_value.pprice" placeholder="销售价格">
            <template #append>元</template>
          </el-input>
        </el-form-item>

        <el-form-item label="成本价格">
          <el-input v-model="form.sku_value.cprice" placeholder="成本价格">
            <template #append>元</template>
          </el-input>
        </el-form-item>

        <el-form-item label="重量">
          <el-input v-model="form.sku_value.weight" placeholder="重量">
            <template #append>公斤</template>
          </el-input>
        </el-form-item>

        <el-form-item label="体积">
          <el-input v-model="form.sku_value.volume" placeholder="体积">
            <template #append>立方米</template>
          </el-input>
        </el-form-item>
      </template>

      <template v-else>
        <SkuCard />
        <SkuTable />
      </template>
    </el-form>
  </FormDrawer>
</template>
<script setup>
import { ref, reactive } from "vue";
import FormDrawer from "~/components/FormDrawer.vue";
import SkuCard from "./components/SkuCard.vue";
import SkuTable from "./components/SkuTable.vue";
import { readGoods, updateGoodsSkus } from "~/api/goods";
import { toast } from "~/composables/util";

import { goodsId,initSkuCardList,sku_list } from "~/composables/useSku.js";

const formDrawerRef = ref(null);

const form = reactive({
    stock_display:0,
  sku_type: 0,
  sku_value: {
    oprice: 0,
    pprice: 0,
    cprice: 0,
    weight: 0,
    volume: 0
  }
});

const open = row => {
  goodsId.value = row.id;
  row.skusLoading = true;
  readGoods(goodsId.value)
    .then(res => {
      form.sku_type = res.sku_type;
      form.sku_value = res.sku_value || {
        oprice: 0,
        pprice: 0,
        cprice: 0,
        weight: 0,
        volume: 0
      };
      console.log(res);

      initSkuCardList(res);


      formDrawerRef.value.open();
    })
    .finally(() => {
      row.skusLoading = false;
    });
};
const emit = defineEmits(["reloadData"]);

const submit = () => {
  formDrawerRef.value.showLoading();
  sku_list

  let data = {
    sku_type: form.sku_type,
    sku_value: form.sku_value,
  }

  if(form.sku_type == 1){
    data.goodsSkus = sku_list.value
  }

  updateGoodsSkus(goodsId.value, data)
    .then(res => {
      toast("设置商品规格成功");
      formDrawerRef.value.close();
      emit("reloadData");
    })
    .finally(() => {
      formDrawerRef.value.hideLoading();
    });
};

defineExpose({
  open
});
</script>
