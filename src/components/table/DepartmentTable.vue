<script setup>
import router from '@/router/index.js';
import BaseButton from '../button/BaseButton.vue'

defineOptions({
  name: 'DepartmentTable',
})

const props = defineProps({
  departments: Array,
})

function viewDepartment(id)
{
    router.push({
      name:'DepartmentView',
      params:{
        id:id
      }
    })
}

function deleteDepartment(id)
{

}
</script>
<template>
  <div class="m-2 rounded-2xl overflow-hidden shadow-sm">
    <table class="table-fixed w-full">
      <thead class="bg-gray-300 text-center">
        <tr>
          <th class="px-3 py-2">Department Code</th>
          <th class="px-3 py-2">Department Name</th>
          <th class="px-3 py-2">Branch</th>
          <th class="px-3 py-2">Employee Count</th>
          <th class="px-3 py-2">Action</th>
        </tr>
      </thead>
      <tbody class="cursor-pointer text-center">
        <tr v-for="department in departments" :key="department.id">
          <td class="px-3 py-2">{{ department?.code }}</td>
          <td class="px-3 py-2">{{ department?.name }}</td>
          <td class="px-3 py-2">{{ department?.branch?.name ?? '-' }}</td>
          <td class="px-3 py-2">{{ department?.employees_count ?? 0 }}</td>
          <td class="px-3 py-2">
            <BaseButton class="me-1" @click="viewDepartment(department.id)">View</BaseButton>
            <BaseButton button-color="danger" @click="deleteDepartment(department.id)">Delete</BaseButton>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
