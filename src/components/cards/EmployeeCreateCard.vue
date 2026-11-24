<script setup>
import { onMounted, reactive } from 'vue'
import BasicDropDown from '../inputs/BasicDropDown.vue'
import BasicInput from '../inputs/BasicInput.vue'
import { getBranchesState } from '@/stores/Branche'
import { getDepartmentsState } from '@/stores/Department'
import { getPositionsState } from '@/stores/Position'
import BasicSearch from '../inputs/BasicSearch.vue'
import { getEmployeeState } from '@/stores/EmployeeStore.js'
import BaseButton from '../button/BaseButton.vue'
import router from '@/router/index.js'

defineOptions({
  name: 'EmployeeCreateCard',
})
const employeeCreateForm = reactive({
  first_name: '',
  last_name: '',
  gender: '',
  dob: '',
  national_id: '',
  personal_email: '',
  address: '',
  branch_id: '',
  department_id: '',
  position_id: '',
  manager_id: '',
  join_date: '',
  employment_type: '',
  phone:''
})
const genders = [{ name: 'male' }, { name: 'female' }, { name: 'other' }]

const getAllBranches = getBranchesState()
const getAllDepartments = getDepartmentsState()
const getAllPositions = getPositionsState()
const getAllEmployee = getEmployeeState()

onMounted(() => {
  getAllBranches.getBranches()
  getAllDepartments.getDepartments()
  getAllPositions.getPositions()
  getAllEmployee.getEmployees()
})

function backIndex() {
  router.push({
    name: 'EmployeeIndex',
  })
}

function searchManager(value) {
  if (value.trim().length <= 2) return
  getAllEmployee.searchEmployee(value.trim())
}

function createNewEmployee() {
  getAllEmployee.storeEmployee(employeeCreateForm)
}
</script>
<template>
  <div>
    <h2 class="text-2xl font-bold p-3">Employee Create</h2>
    <div>
      <h5 class="text-xl font-bold p-3">Personal Information</h5>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
        <BasicInput label="First Name" v-model="employeeCreateForm.first_name" />
        <BasicInput label="First Name" v-model="employeeCreateForm.last_name" />
        <BasicDropDown label="Gender" :options="genders" v-model="employeeCreateForm.gender"/>
        <BasicInput label="DOB" v-model="employeeCreateForm.dob" />
        <BasicInput label="National Id" v-model="employeeCreateForm.national_id" />
        <BasicInput label="Phone" v-model="employeeCreateForm.phone" />
        <BasicInput label="Personal Email" v-model="employeeCreateForm.personal_email" />
      </div>
      <div class="border-b border-b-gray-400 my-2"></div>
      <h5 class="text-xl font-bold p-3">Employment Information</h5>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
        <BasicInput label="Join Date" type="date" v-model="employeeCreateForm.join_date" />
        <BasicDropDown
          label="Employment Type"
          :options="getAllEmployee.employmentType"
          v-model="employeeCreateForm.employment_type"
        />
      </div>
      <div class="border-b border-b-gray-400 my-2"></div>
      <h5 class="text-xl font-bold p-3">Organization Information</h5>
      <div class="grid grid-cols-1 md:grid-cols-4 gap-3 p-3">
        <BasicDropDown
          label="Branch"
          :options="getAllBranches.branches"
          v-model="employeeCreateForm.branch_id"
        />
        <BasicDropDown
          label="Department"
          :options="getAllDepartments.departments"
          v-model="employeeCreateForm.department_id"
        />
        <BasicDropDown
          label="Position"
          :options="getAllPositions.positions"
          v-model="employeeCreateForm.position_id"
        />
        <BasicSearch
          label="Manager"
          @search="searchManager"
          v-model="employeeCreateForm.manager_id"
          :employees="getAllEmployee.employees"
        />
      </div>
    </div>
    <div class="border-b border-b-gray-400 my-2"></div>
    <h5 class="text-xl font-bold p-3">Address Information</h5>
    <div class="grid grid-cols-1 md:grid-cols-4 gap-3 p-3">
      <BasicInput label="Address" v-model="employeeCreateForm.address" />
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
      <BaseButton @click="backIndex">Back</BaseButton>
      <BaseButton button-color="success" @click="createNewEmployee">Create</BaseButton>
    </div>
  </div>
</template>
