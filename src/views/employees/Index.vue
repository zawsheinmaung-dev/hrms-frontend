<script setup>
import BaseButton from '@/components/button/BaseButton.vue'
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import EmployeeTable from '@/components/table/EmployeeTable.vue'
import router from '@/router'
import { getEmployeeState } from '@/stores/EmployeeStore'
import { onMounted } from 'vue'

defineOptions({
  name: 'EmployeeIndex',
})
const getEmployees = getEmployeeState()

onMounted(() => {
  getEmployees.getEmployees()
  console.log('index')
})
function addNewEmployee()
{
  router.push({
    name:'EmployeeCreate'
  })
}
</script>
<template>
  <div>
    <div class="m-2 p-3 flex justify-between items-center">
      <div>filter</div>
      <div><BaseButton button-color="success" @click="addNewEmployee">+ Add New Employee</BaseButton></div>
    </div>
    <div v-if="getEmployees.loading">
      <BasicLoading />
    </div>
    <div v-else-if="Object.keys(getEmployees.errors ?? {}).length > 0">
      <BaseError :errors="getEmployees.errors" />
    </div>
    <div v-else-if="getEmployees?.employees">
      <EmployeeTable :employees="getEmployees?.employees"></EmployeeTable>
    </div>
  </div>
</template>
