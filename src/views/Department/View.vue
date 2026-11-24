<script setup>
import BaseButton from '@/components/button/BaseButton.vue'
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import EmployeeTable from '@/components/table/EmployeeTable.vue'
import router from '@/router'
import { getDepartmentsState } from '@/stores/Department'
import { computed, onMounted } from 'vue'

defineOptions({
  name: 'DepartmentView',
})
const props = defineProps({
  id: String,
})
const getDepartmentState = getDepartmentsState()
onMounted(() => {
  getDepartmentState.viewDepartment(props.id)
})

const department = computed(() => getDepartmentState.department)
const reLoadEmployees = computed(() => department.value.employees)

function backIndex() {
  router.push({
    name: 'DepartmentIndex',
  })
}

function editDepartment(id) {
  router.push({
    name: 'DepartmentEdit',
    params: {
      id: id,
    },
  })
}
</script>

<template>
  <div class="w-full p-2 bg-gray-300">
    <div v-if="getDepartmentState.loading"><BasicLoading /></div>
    <div v-else-if="Object.keys(getDepartmentState.errors ?? {}).length">
      <BaseError :errors="getDepartmentState.errors" />
    </div>
    <div v-else-if="department">
      <div>
        <div class="flex justify-between items-center my-4">
          <h5 class="text-xl font-bold">Department Detail</h5>
          <div>
            <span class="inline-block bg-gray-500 rounded-2xl px-2 py-1.5 text-center">{{
              department?.code ?? 'code not have'
            }}</span>
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
          <div>
            <p class="font-bold mb-2">Department Code</p>
            <p>{{ department?.code ?? '-' }}</p>
          </div>
          <div>
            <p class="font-bold mb-2">Department Code</p>
            <p>{{ department?.name ?? '-' }}</p>
          </div>
          <div>
            <p class="font-bold mb-2">Brnch</p>
            <p>{{ department?.branch?.name ?? '-' }}</p>
          </div>
          <div>
            <p class="font-bold mb-2">Head Department</p>
            <p>{{ department?.head_department?.name ?? '-' }}</p>
          </div>
          <div>
            <p class="font-bold mb-2">Department Head</p>
            <p>
              {{ department?.department_manager?.first_name ?? '-' }}
              {{ department?.department_manager?.last_name ?? '-' }}
            </p>
          </div>
          <div>
            <p class="font-bold mb-2">Employee Count</p>
            <p>{{ department?.employees_count ?? 0 }}</p>
          </div>
        </div>
        <div class="border-b border-b-gray-400 my-2"></div>
        <h3 class="p-3 text-xl font-bold">Employees</h3>
        <div class="m-2 rounded-2xl overflow-hidden shadow-sm">
          <table class="table-fixed w-full">
            <thead class="bg-gray-300 text-center">
              <tr>
                <td class="px-3 py-2">Employee Code</td>
                <td class="px-3 py-2">Full Name</td>
                <td class="px-3 py-2">Position</td>
                <td class="px-3 py-2">Action</td>
              </tr>
            </thead>
            <tbody class="cursor-pointer text-center">
              <tr v-for="employee in reLoadEmployees" :key="employee.id">
                <td class="px-3 py-2">{{ employee?.employee_code }}</td>
                <td class="px-3 py-2">{{ employee?.first_name }} {{ employee.last_name }}</td>
                <td class="px-3 py-2">{{ employee?.position?.title ?? '-' }}</td>
                <td class="px-3 py-2">
                  <BaseButton class="me-1"
                    ><span class="text-xl text-center inline md:hidden">👁️</span
                    ><span class="hidden md:inline">View</span></BaseButton
                  >
                  <BaseButton button-color="danger"
                    ><span class="text-xl text-center inline md:hidden">x</span
                    ><span class="hidden md:inline">Remove</span></BaseButton
                  >
                </td>
              </tr>
              <div v-if="!reLoadEmployees?.length">
                <span class="text-red-700">No Employees Found</span>
              </div>
            </tbody>
          </table>
        </div>
        <div class="border-b border-b-gray-400 my-2"></div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
          <BaseButton @click="backIndex">Back</BaseButton>
          <BaseButton button-color="success" @click="editDepartment(department.id)"
            >Edit</BaseButton
          >
        </div>
      </div>
    </div>
  </div>
</template>
