<script setup>
import BaseButton from '@/components/button/BaseButton.vue'
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import BasicInput from '@/components/inputs/BasicInput.vue'
import BasicSearch from '@/components/inputs/BasicSearch.vue'
import router from '@/router'
import { getBranchesState } from '@/stores/Branche'
import { getDepartmentsState } from '@/stores/Department'
import { getEmployeeState } from '@/stores/EmployeeStore'
import { computed, onMounted, reactive, ref, watch } from 'vue'

defineOptions({
  name: 'DepartmentEdit',
})

const props = defineProps({
  id: String,
})
const getDepartmentState = getDepartmentsState()
const getBranchState = getBranchesState()
const getEmployeesState = getEmployeeState()

onMounted(() => {
  getDepartmentState.viewDepartment(props.id)
})
const department = computed(() => getDepartmentState.department)
const showBranchSearch = ref(false)
const showDepartmentSearch = ref(false)
const searchBranchText = ref(department?.value?.branch?.name)
const serachDepartmentText = ref(department?.value?.head_department?.name)

const departmentEdit = reactive({
  name: '',
  branch_id:'',
  head_department_id:'',
  head_emp_id:'',
  description:''
})

watch(department,(newDep)=>{
    if(!newDep) return
    departmentEdit.name =newDep.name,
    departmentEdit.branch_id=newDep.branch_id,
    departmentEdit.head_department_id=newDep.head_department_id,
    departmentEdit.head_emp_id=newDep.head_emp_id,
    departmentEdit.description=newDep.description,
    searchBranchText.value=newDep.branch?.name
    serachDepartmentText.value=newDep.head_department?.name
})

function searchBranch() {
  if (searchBranchText.value.trim().length < 3) {
    showBranchSearch.value = false
    return
  }
  getBranchState.searchBranch(searchBranchText.value.trim().toLocaleLowerCase())
  showBranchSearch.value = true
}

function selectBranch(branch) {
  searchBranchText.value = branch.name
  departmentEdit.branch_id=branch.id
  showBranchSearch.value = false
}
function searchParentDepartment() {
  if (serachDepartmentText.value.trim().length < 3) {
    showDepartmentSearch.value = false
    return
  }
  getDepartmentState.searchDepartment(serachDepartmentText.value.trim().toLocaleLowerCase())
  showDepartmentSearch.value = true
}

function selectParentDepartment(department) {
  serachDepartmentText.value = department.name
  departmentEdit.head_department_id=department.id
  showDepartmentSearch.value = false
}

function searchDepartmentHead(value) {
  if (value.trim().length < 3) return
  getEmployeesState.searchEmployee(value.trim().toLowerCase())
}

function selectDepartmentHead(value) {
    departmentEdit.head_emp_id=value.id
}

function backIndex() {
  router.push({
    name: 'DepartmentIndex',
  })
}

function updateDepartment(id)
{
    console.log(departmentEdit);
    
    getDepartmentState.updateDepartment(id,departmentEdit)
}
</script>

<template>
  <div class="w-full p-3">
    <div v-if="getDepartmentState.loading"><BasicLoading /></div>
    <div v-else-if="Object.keys(getDepartmentState.errors ?? {}).length">
      <BaseError :errors="getDepartmentState.errors" />
    </div>
    <div>
      <div class="flex justify-between items-center my-4 p-3">
        <h5 class="text-xl font-bold">Department Edit</h5>
        <p class="inline-block bg-gray-500 rounded-2xl p-1.5 text-center">
          {{ department?.code ?? 'code not have' }}
        </p>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 p-3 gap-3">
      <BasicInput label="Department Name" v-model="departmentEdit.name" />
      <div>
        <div class="relative">
          <label class="block text-gray-800 font-semibold text-sm"> Search Branch </label>
          <div
            class="flex items-center border ring-1 ring-inset ring-gray-400 focus:text-gray-800 transition duration-300 pr-3 gap-2 bg-white border-gray-500/30 rounded-md overflow-hidden mt-2"
          >
            <input
              type="text"
              @input="searchBranch"
              v-model="searchBranchText"
              placeholder="Search Parent Branch"
              class="w-full py-1.5 px-2 outline-none placeholder-gray-500 text-sm"
            />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              x="0px"
              y="0px"
              width="22"
              height="22"
              viewBox="0 0 30 30"
              fill="#6B7280"
            >
              <path
                d="M 13 3 C 7.4889971 3 3 7.4889971 3 13 C 3 18.511003 7.4889971 23 13 23 C 15.396508 23 17.597385 22.148986 19.322266 20.736328 L 25.292969 26.707031 A 1.0001 1.0001 0 1 0 26.707031 25.292969 L 20.736328 19.322266 C 22.148986 17.597385 23 15.396508 23 13 C 23 7.4889971 18.511003 3 13 3 z M 13 5 C 17.430123 5 21 8.5698774 21 13 C 21 17.430123 17.430123 21 13 21 C 8.5698774 21 5 17.430123 5 13 C 5 8.5698774 8.5698774 5 13 5 z"
              ></path>
            </svg>
          </div>
          <div
            v-if="showBranchSearch && getBranchState?.branches?.length"
            class="absolute top-full left-0 w-full z-50 bg-white shadow-md rounded-md max-h-60 overflow-y-auto"
          >
            <button
              v-for="branche in getBranchState?.branches"
              :key="branche.id"
              @click="selectBranch(branche)"
              class="bg-gray-500 w-full py-1.5 mb-1 rounded-md text-sm cursor-pointer"
            >
              {{ branche?.name }} - {{ branche?.code }}
            </button>
          </div>
        </div>
      </div>
      <div>
        <div class="relative">
          <label class="block text-gray-800 font-semibold text-sm"> Search Parent Department</label>
          <div
            class="flex items-center border ring-1 ring-inset ring-gray-400 focus:text-gray-800 transition duration-300 pr-3 gap-2 bg-white border-gray-500/30 rounded-md overflow-hidden mt-2"
          >
            <input
              type="text"
              @input="searchParentDepartment"
              v-model="serachDepartmentText"
              placeholder="Search Parent Department"
              class="w-full py-1.5 px-2 outline-none placeholder-gray-500 text-sm"
            />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              x="0px"
              y="0px"
              width="22"
              height="22"
              viewBox="0 0 30 30"
              fill="#6B7280"
            >
              <path
                d="M 13 3 C 7.4889971 3 3 7.4889971 3 13 C 3 18.511003 7.4889971 23 13 23 C 15.396508 23 17.597385 22.148986 19.322266 20.736328 L 25.292969 26.707031 A 1.0001 1.0001 0 1 0 26.707031 25.292969 L 20.736328 19.322266 C 22.148986 17.597385 23 15.396508 23 13 C 23 7.4889971 18.511003 3 13 3 z M 13 5 C 17.430123 5 21 8.5698774 21 13 C 21 17.430123 17.430123 21 13 21 C 8.5698774 21 5 17.430123 5 13 C 5 8.5698774 8.5698774 5 13 5 z"
              ></path>
            </svg>
          </div>
          <div
            v-if="showDepartmentSearch && getDepartmentState?.departments?.length"
            class="absolute top-full left-0 w-full z-50 bg-white shadow-md rounded-md max-h-60 overflow-y-auto"
          >
            <button
              v-for="department in getDepartmentState?.departments"
              :key="department.id"
              @click="selectParentDepartment(department)"
              class="bg-gray-500 w-full py-1.5 mb-1 rounded-md text-sm cursor-pointer"
            >
              {{ department?.name }} - {{ department?.code }}
            </button>
          </div>
        </div>
      </div>
      <BasicSearch
        label="Department Head"
        @search="searchDepartmentHead"
        @select="selectDepartmentHead"
        :employees="getEmployeesState.employees"
        :selectedEmployee="department?.department_manager"
        v-model="departmentEdit.head_emp_id"
      />
      <BasicInput label="Description" v-model="departmentEdit.description" />
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 p-3 gap-3">
      <BaseButton @click="backIndex">Back</BaseButton>
      <BaseButton buttonColor="success" @click="updateDepartment(department.id)">Save</BaseButton>
    </div>
  </div>
</template>
