<script setup>
import EmployeeEditCard from '@/components/cards/EmployeeEditCard.vue'
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import { getEmployeeState } from '@/stores/EmployeeStore'
import { onMounted } from 'vue'

defineOptions({
  name: 'EmployeeEdit',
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
    <div>
      <div v-if="getEmployee?.loading"><BasicLoading /></div>
      <div v-else-if="!getEmployee.employee && Object.keys(getEmployee?.errors ?? {}).length > 0">
        <BaseError :errors="getEmployee?.errors" />
      </div>
      <div v-else-if="getEmployee?.employee">
        <EmployeeEditCard :employee="getEmployee.employee" />
      </div>
    </div>
  </div>
</template>
