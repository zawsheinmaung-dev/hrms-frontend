<script setup>
import router from '@/router'
import BaseButton from '../button/BaseButton.vue'

defineOptions({
  name: 'EmployeeViewCard',
})

const props = defineProps({
  employee: Object,
})

function employeeIndex() {
  router.push({
    name: 'EmployeeIndex',
  })
}

function employeeEdit() {
  console.log('Employee View',props.employee.id);
  router.push({
    name: 'EmployeeEdit',
    params:{
      id:props.employee.id
    }
  })
}
</script>
<template>
  <div class="w-full p-2 bg-gray-300">
    <div>
      <div class="flex justify-between items-center my-4">
        <h5>Employee Detail</h5>
        <div class="flex gap-1">
          <span class="inline-block bg-green-500 rounded-2xl px-1.5 text-center">{{
            employee?.employment_status
          }}</span>
          <span class="inline-block bg-gray-500 rounded-2xl px-1.5 text-center">{{
            employee?.employee_code
          }}</span>
        </div>
      </div>

      <div class="border-b border-b-gray-400 my-2"></div>

      <h5 class="font-bold py-3">Person Information</h5>
      <div class="flex items-center gap-2">
        <div class="w-15 h-15 rounded-full flex items-center justify-center bg-amber-100">
          <span class="font-bold">{{ employee?.first_name?.charAt(0).toUpperCase() }}</span>
          <span class="font-bold">{{ employee?.last_name?.charAt(0).toUpperCase() }}</span>
        </div>
        <div class="text-gray-600 flex flex-col gap-2">
          <span class="text-sm font-bold"
            >{{ employee?.first_name }} {{ employee?.last_name }}</span
          >
          <span class="text-sm">{{ employee?.branch?.name ?? '-' }}</span>
          <span class="text-sm"
            >{{ employee?.department?.name ?? '-' }} . {{ employee?.position?.title ?? '-' }}</span
          >
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
        <div>
          <p class="text-xs text-gray-600 font-bold py-2">Gender</p>
          <p class="text-sm">{{ employee?.gender ?? '-' }}</p>
        </div>
        <div>
          <p class="text-xs text-gray-600 font-bold py-2">Date Of Birth</p>
          <p class="text-sm">{{ employee?.dob ?? '-' }}</p>
        </div>
        <div>
          <p class="text-xs text-gray-600 font-bold py-2">Phone</p>
          <p class="text-sm">{{ employee?.phone ?? '-' }}</p>
        </div>
        <div>
          <p class="text-xs text-gray-600 font-bold py-2">Email</p>
          <p class="text-sm">{{ employee?.personal_email ?? '-' }}</p>
        </div>
      </div>
      <div class="border-b border-b-gray-400 my-2"></div>
      <h5 class="font-bold py-3">Employee Infomation</h5>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
        <div>
          <p class="text-xs text-gray-600 font-bold py-2">Employee Code</p>
          <p class="text-sm">{{ employee?.employee_code ?? '-' }}</p>
        </div>
        <div>
          <p class="text-xs text-gray-600 font-bold py-2">Employee Status</p>
          <p class="text-sm">
            <span class="bg-green-500 rounded-2xl px-1.5">
              {{ employee?.employment_status ?? '-' }}
            </span>
          </p>
        </div>
        <div>
          <p class="text-xs text-gray-600 font-bold py-2">Branch</p>
          <p class="text-sm">{{ employee?.branch?.name ?? '-' }}</p>
        </div>
        <div>
          <p class="text-xs text-gray-600 font-bold py-2">Department</p>
          <p class="text-sm">{{ employee?.department?.name ?? '-' }}</p>
        </div>
        <div>
          <p class="text-xs text-gray-600 font-bold py-2">Position</p>
          <p class="text-sm">{{ employee?.position?.title ?? '-' }}</p>
        </div>
        <div>
          <p class="text-xs text-gray-600 font-bold py-2">Manager</p>
          <p class="text-sm">{{ employee?.manager?.name ?? '-' }}</p>
        </div>
        <div>
          <p class="text-xs text-gray-600 font-bold py-2">Employment Type</p>
          <p class="text-sm">{{ employee?.employment_type ?? '-' }}</p>
        </div>
        <div>
          <p class="text-xs text-gray-600 font-bold py-2">Join Date</p>
          <p class="text-sm">{{ employee?.join_date ?? '-' }}</p>
        </div>
      </div>

      <div class="border-b border-b-gray-400 my-2"></div>

      <h5 class="font-bold py-3">Address Information</h5>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
        <div>
          <p class="text-xs text-gray-600 font-bold py-2">Address</p>
          <p class="text-sm">{{ employee?.address ?? '-' }}</p>
        </div>
      </div>

      <div class="border-b border-b-gray-400 my-2"></div>

      <h5 class="font-bold py-3">Salary Information</h5>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
        <div>
          <p class="text-xs text-gray-600 font-bold py-2">Address</p>
          <p class="text-sm">{{ employee?.address ?? '-' }}</p>
        </div>
      </div>

      <div class="border-b border-b-gray-400 my-2"></div>

      <h5 class="font-bold py-3">Work Schedule</h5>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
        <div>
          <p class="text-xs text-gray-600 font-bold py-2">Address</p>
          <p class="text-sm">{{ employee?.address ?? '-' }}</p>
        </div>
      </div>

      <div class="border-b border-b-gray-400 my-2"></div>

      <h5 class="font-bold py-3">Attendance Summary</h5>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
        <div>
          <p class="text-xs text-gray-600 font-bold py-2">Address</p>
          <p class="text-sm">{{ employee?.address ?? '-' }}</p>
        </div>
      </div>
      <div class="border-b border-b-gray-400 my-2"></div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
        <BaseButton @click="employeeIndex">Back</BaseButton>
        <BaseButton @click="employeeEdit">Edit</BaseButton>
      </div>
    </div>
  </div>
</template>
