<script setup>
import BaseButton from '@/components/button/BaseButton.vue'
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import DepartmentTable from '@/components/table/DepartmentTable.vue'
import router from '@/router'
import { getDepartmentsState } from '@/stores/Department'
import { onMounted } from 'vue'

defineOptions({
  name: 'DepartmentIndex',
})
const getDepartmentState = getDepartmentsState()
onMounted(() => {
  getDepartmentState.getDepartments()
})

function createDepartmentPage()
{
  router.push({
    name:'DepartmentCreate'
  })
}
</script>

<template>
  <div>
    <div v-if="getDepartmentState.loading"><BasicLoading /></div>
    <div v-else-if="Object.keys(getDepartmentState.errors ?? {}).length">
      <BaseError :errors="getDepartmentState.errors" />
    </div>
    <div v-else-if="getDepartmentState.departments">
        <div class="flex justify-between items-center p-3">
            <div>Filter</div>
            <BaseButton button-color="success" @click="createDepartmentPage">+ <span class="hidden md:inline">Add New Department</span></BaseButton>
        </div>
      <DepartmentTable :departments="getDepartmentState.departments" />
    </div>
  </div>
</template>
