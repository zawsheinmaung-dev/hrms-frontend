<script setup>
import { onMounted, reactive, ref } from 'vue'
import BasicInput from '../inputs/BasicInput.vue'
import BasicDropDown from '../inputs/BasicDropDown.vue'
import BaseButton from '../button/BaseButton.vue'
import { getBranchesState } from '@/stores/Branche.js'
import { getDepartmentsState } from '@/stores/Department.js'
import { getPositionsState } from '@/stores/Position.js'
import BasicSearch from '../inputs/BasicSearch.vue'
import { getEmployeeState } from '@/stores/EmployeeStore.js'

defineOptions({
  name: 'EmployeeEditCard',
})

const props = defineProps({
  employee: Object,
})

const genders = [{ name: 'male' }, { name: 'female' }, { name: 'other' }]
const employeeEditForm = reactive({
  first_name: props?.employee?.first_name ?? '',
  last_name: props?.employee?.last_name ?? '',
  gender: props?.employee?.gender ?? '',
  dob: props?.employee?.dob ?? '',
  national_id: props?.employee?.national_id ?? '',
  phone: props?.employee?.phone ?? '',
  personal_email: props?.employee?.personal_email ?? '',
  address: props?.employee?.address ?? '',
  employee_code: props?.employee?.employee_code ?? '',
  branch_id: props?.employee?.branch_id ?? '',
  department_id: props?.employee?.department_id ?? '',
  position_id: props?.employee?.position_id ?? '',
  manager_id: props?.employee?.manager_id ?? '',
  employment_status: props?.employee?.employment_status ?? '',
  employment_type: props?.employee?.employment_type ?? '',
  join_date: props?.employee?.join_date ?? '',
  address: props?.employee?.address ?? '',
  personal_email: props?.employee?.personal_email ?? '',
  resign_date: props?.employee?.resign_date ?? '',
})

const getAllBranches = getBranchesState()
const getAllDepartments = getDepartmentsState()
const getAllPositions = getPositionsState()
const getAllEmployee = getEmployeeState()

onMounted(() => {
  getAllBranches.getBranches()
  getAllDepartments.getDepartments()
  getAllPositions.getPositions()
})

const searchKey = ref('')
function searchManager(value) {
  searchKey.value = value
  if (searchKey.value.length < 2) return
  getAllEmployee.searchEmployee(searchKey.value)
}

function selectManager(value) {
  employeeEditForm.manager_id = value.id
}

function updateEmployeeInfomation() {
  getAllEmployee.updateEmployee(props?.employee?.id, employeeEditForm)
}
</script>
<template>
  <div>
    <h2 class="text-2xl font-bold p-3">Employee Edit</h2>
    <div>
      <h5 class="text-xl font-bold p-3">Personal Information</h5>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
        <BasicInput label="First Name" v-model="employeeEditForm.first_name" />
        <BasicInput label="Last Name" v-model="employeeEditForm.last_name" />
        <BasicDropDown label="Gender" v-model="employeeEditForm.gender" :options="genders" />
        <BasicInput label="DOB" type="date" v-model="employeeEditForm.dob" />
        <BasicInput label="National ID" v-model="employeeEditForm.national_id" />
        <BasicInput label="Phone" v-model="employeeEditForm.phone" />
        <BasicInput label="Personal Email" v-model="employeeEditForm.personal_email" />
      </div>
    </div>
    <div class="border-b border-b-gray-400 my-2"></div>
    <div>
      <h5 class="text-xl font-bold p-3">Employment Information</h5>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
        <div>
          <span class="font-bold text-xs block mb-2">Employee Code</span>
          <span class="bg-green-500 rounded-2xl px-1.5 text-center">{{
            employeeEditForm.employee_code
          }}</span>
        </div>
        <div>
          <p class="text-xs text-gray-600 font-bold py-2">Employee Status</p>
          <p class="text-sm">
            <span class="bg-green-500 rounded-2xl px-1.5">
              {{ employeeEditForm?.employment_status ?? '-' }}
            </span>
          </p>
        </div>

        <!-- <div>
          <p class="text-xs text-gray-600 font-bold py-2">Join Date</p>
          <p class="text-sm">{{ employeeEditForm?.join_date ?? '-' }}</p>
        </div> -->
        <BasicInput label="Personal Email" v-model="employeeEditForm.personal_email" />
        <BasicInput label="Resign Date" v-model="employeeEditForm.resign_date" type="date"/>
        <BasicDropDown
          label="Employment Type"
          :options="getAllEmployee.employmentType"
          v-model="employeeEditForm.employment_type"
        />
      </div>
      <div class="grid grid-cols-1 md:grid-cols-4 gap-3 p-3">
        <BasicDropDown
          label="Branches"
          v-model="employeeEditForm.branch_id"
          :options="getAllBranches.branches"
        />

        <BasicDropDown
          label="Departments"
          v-model="employeeEditForm.department_id"
          :options="getAllDepartments.departments"
        />
        <BasicDropDown
          label="Position"
          v-model="employeeEditForm.position_id"
          :options="getAllPositions.positions"
        />
        <BasicSearch
          label="Manager"
          placeholder="Search Manager"
          @search="searchManager"
          @select="selectManager"
          :employees="getAllEmployee.employees"
          :selected-employee="getAllEmployee?.employee?.manager"
        />
      </div>
    </div>
    <div class="border-b border-b-gray-400 my-2"></div>
    <div>
      <h5 class="text-xl font-bold p-3">Address Information</h5>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
        <BasicInput label="Address" v-model="employeeEditForm.address" />
      </div>
    </div>
    <div>
      <h5 class="text-xl font-bold p-3">Salary Information</h5>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
        <BasicInput label="Address" v-model="employeeEditForm.address" />
      </div>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
      <BaseButton>Back</BaseButton>
      <BaseButton @click="updateEmployeeInfomation">Update</BaseButton>
    </div>
  </div>
</template>
