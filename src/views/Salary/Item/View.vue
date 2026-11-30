<script setup>
import BaseButton from '@/components/button/BaseButton.vue'
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import router from '@/router'
import { getSalaryItemState } from '@/stores/Salary/Item'
import { computed, onMounted } from 'vue'

defineOptions({
  name: 'ItemView',
})

const props = defineProps({
  id: String,
})

const getItem = getSalaryItemState()
onMounted(() => {
  getItem.viewItems(props.id)
})
const item = computed(() => getItem.salarytiem)

function backIndex() {
  router.push({
    name: 'ItemIndex',
  })
}

function editItemPage() {
  router.push({
    name: 'ItemEdit',
    params: {
      id: props.id,
    },
  })
}
</script>
<template>
  <div>
    <div v-if="getItem.loading">
      <BasicLoading />
    </div>
    <div v-else-if="getItem.errors">
      <BaseError :errors="getItem.errors" />
    </div>
    <div>
      <h2 class="text-2xl font-bold p-3">Salary Sctucture Item View</h2>
      <div>
        <h5 class="text-xl font-bold p-3">Sctucture Item Information</h5>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
          <div>
            <p class="font-bold mb-2">Sctucture Name</p>
            <p>{{ item?.structure?.name }}</p>
          </div>
          <div>
            <p class="font-bold mb-2">Item Name</p>
            <p>{{ item?.name }}</p>
          </div>
          <div>
            <p class="font-bold mb-2">Item type</p>
            <p>{{ item?.type }}</p>
          </div>
          <div>
            <p class="font-bold mb-2">Calculate type</p>
            <p>{{ item?.calculation_type }}</p>
          </div>
          <div>
            <p class="font-bold mb-2">Amount</p>
            <p>{{ item?.amount }}</p>
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
          <BaseButton @click="backIndex">Back</BaseButton>
          <BaseButton button-color="success" @click="editItemPage">Edit</BaseButton>
        </div>
      </div>
    </div>
  </div>
</template>
