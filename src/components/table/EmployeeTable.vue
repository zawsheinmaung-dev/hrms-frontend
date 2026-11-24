<script setup>
import router from '@/router/index.js';
import BaseButton from '../button/BaseButton.vue'
import { getEmployeeState } from '@/stores/EmployeeStore.js';
import { reactive, ref } from 'vue';

defineOptions({
  name: 'EmployeeTable',
})
const props = defineProps({
  employees: {
    type: Array,
    default: () => [],
  },
})

const reLoadEmployees=ref(props.employees)
function viewEmployee(id)
{
  router.push({
    name:'EmployeeView',
    params:{
      id:id
    }
  })
  
}
const getEmployeeDelete=getEmployeeState()

async function deleteEmployee(employee)
{
  if(!confirm(`'Sure to Delete this Employee ${employee.first_name} ${employee.last_name}?'`)) return
  try {
    await getEmployeeDelete.deleteEmployee(employee.id)
    reLoadEmployees.value=reLoadEmployees.value.filter(emp=>emp.id !== employee.id)

  } catch (error) {
    console.log(error);
  }
}
</script>
<template>
  <div class="m-2 rounded-2xl overflow-hidden shadow-sm">
    <table class="table-fixed w-full ">
      <thead class="bg-gray-300 text-center">
        <tr>
          <td class="px-3 py-2">Employee Code</td>
          <td class="px-3 py-2">Full Name</td>
          <td class="px-3 py-2">Personal Email</td>
          <td class="px-3 py-2">Branch</td>
          <td class="px-3 py-2">Department</td>
          <td class="px-3 py-2">Action</td>
        </tr>
      </thead>
      <tbody class="cursor-pointer text-center">
        <tr v-for="employee in reLoadEmployees" :key="employee.id">
          <td class="px-3 py-2">{{ employee.employee_code }}</td>
          <td class="px-3 py-2">{{ employee.first_name }} {{ employee.last_name }}</td>
          <td class="px-3 py-2">{{ employee.personal_email }}</td>
          <td class="px-3 py-2">{{ employee.branch?.name ?? '-' }}</td>
          <td class="px-3 py-2">{{ employee.department?.name ?? '-' }}</td>
          <td class="py-2">
            <BaseButton button-color="success" class="me-1" @click="viewEmployee(employee.id)">View</BaseButton>
            <BaseButton button-color="danger" @click="deleteEmployee(employee)">Delete</BaseButton>
          </td>
        </tr>
        <tr v-if="employees.length === 0" class="py-3">
          <td><span class="text-red-400">Employee Not Found</span></td>
        </tr>
        <tr>
          <td class="py-3">
            <span>Employees</span>
            <span class="inline-flex ms-2 bg-amber-300 rounded-2xl px-1.5 text-sm">{{
              employees.length
            }}</span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
