<script setup>
import BaseButton from '@/components/button/BaseButton.vue'
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import router from '@/router'
import { getSalaryItemState } from '@/stores/Salary/Item'
import { computed, onMounted } from 'vue'

defineOptions({
  name: 'ItemIndex',
})
const getSalaryItems = getSalaryItemState()
onMounted(() => {
  getSalaryItems.getSalaryItems()
})
const items = computed(()=>getSalaryItems.salarytiems)

function createItemPage() {
  router.push({
    name: 'ItmeCreate',
  })
}

function viewItemPage(id)
{
    router.push({
        name:'ItemView',
        params:{
            id:id
        }
    })
}
</script>
<template>
  <div>
    <div v-if="getSalaryItems.loading">
      <BasicLoading />
    </div>
    <div v-else-if="getSalaryItems.errors">
      <BaseError :errors="getSalaryItems.errors" />
    </div>
    <div>
      <div class="flex justify-between p-3 gap-3">
        <div>filter</div>
        <BaseButton @click="createItemPage"
          >+ <span class="hidden md:inline-block">Add New Items</span></BaseButton
        >
      </div>
      <div class="m-2 rounded-2xl overflow-x-auto shadow-sm">
        <table class="table-fixed min-w-[750px] w-full">
          <thead class="bg-gray-300 text-center">
            <tr>
              <td class="px-3 py-2">Item Name</td>
              <td class="px-3 py-2">Type</td>
              <td class="px-3 py-2">Calculation Type</td>
              <td class="px-3 py-2">Amount</td>
            
              <td class="px-3 py-2">Action</td>
            </tr>
          </thead>
          <tbody class="cursor-pointer text-center">
            <tr v-for="item in items" :key="item.id">
              <td class="px-3 py-2">{{item?.name }}</td>
              <td class="px-3 py-2">{{ item?.type }}</td>
              <td class="px-3 py-2">{{ item?.calculation_type }}</td>
              <td class="px-3 py-2">{{ item?.amount }}</td>
              <td class="px-3 py-2">
              <BaseButton class="me-1" @click="viewItemPage(item.id)">View</BaseButton>
                <BaseButton button-color="danger" >Delete</BaseButton>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
