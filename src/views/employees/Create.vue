<script setup>
import EmployeeCreateCard from '@/components/cards/EmployeeCreateCard.vue';
import BaseError from '@/components/common/BaseError.vue';
import BasicLoading from '@/components/common/BasicLoading.vue';
import { getEmployeeState } from '@/stores/EmployeeStore';

defineOptions({
  name: 'EmployeeCreate',
})
const getAllEmployees=getEmployeeState()
</script>
<template>
  <div>{{ getAllEmployees?.errors }}err
    <div v-if="getAllEmployees?.loading"><BasicLoading /></div>
      <div v-else-if="Object.keys(getAllEmployees?.errors ?? {}).length > 0">
        <BaseError :errors="getAllEmployees?.errors" />
      </div>
      <div >
        <EmployeeCreateCard />
      </div>
  </div>
</template>
