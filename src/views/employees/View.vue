<script setup>
import EmployeeViewCard from '@/components/cards/EmployeeViewCard.vue'
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import { getEmployeeState } from '@/stores/EmployeeStore'
import { onMounted } from 'vue'

defineOptions({
  name: 'EmployeeView',
})
const props = defineProps({
  id: String,
})

const getEmployee = getEmployeeState()
onMounted(() => {
  getEmployee.viewEmployee(props.id)
  
})
</script>
<template>
  <div>
    <div v-if="getEmployee.loading"><BasicLoading /></div>
    <div v-else-if="getEmployee?.errors?.length > 0"><BaseError :errors="getEmployee.errors" /></div>
    <div v-else><EmployeeViewCard :employee="getEmployee.employee" /></div>
  </div>
</template>
