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
import { onMounted, reactive, ref } from 'vue'

defineOptions({
  name: 'DepartmentCreate',
})

const getDepartmentState = getDepartmentsState()
const getBranchState = getBranchesState()
const getEmployeesState = getEmployeeState()
const showBranchSearch = ref(false)
const showDepartmentSearch = ref(false)
const searchBranchText = ref('')
const serachDepartmentText = ref('')

onMounted(async () => {
  await getBranchState.getBranches()
})

function searchDepartmentHead(value) {
  if (value.trim().length < 3) return
  getEmployeesState.searchEmployee(value.trim().toLowerCase())
}

function selectDepartmentHead(value) {
  createDepartment.head_emp_id=value.id
}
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
  createDepartment.branch_id=branch.id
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
  createDepartment.head_department_id=department.id
  showDepartmentSearch.value = false
}

const createDepartment =reactive({
    name:'',
    branch_id:null,
    head_department_id:null,
    head_emp_id:null,
    description:''

})

function backIndex()
{
    router.push({
        name:'DepartmentIndex'
    })
}

function createNewDepartment()
{
    getDepartmentState.storeDepartment(createDepartment)
}
</script>

<template>
  <div>
    <div v-if="getDepartmentState.loading"><BasicLoading /></div>
    <div v-else-if="Object.keys(getDepartmentState.errors ?? {}).length">
      <BaseError :errors="getDepartmentState.errors" />
    </div>
    <div>
      <h2 class="text-2xl font-bold p-3">Department Create</h2>
      <div>
        <h5 class="text-xl font-bold p-3">Department Information</h5>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
          <BasicInput label="Department Name" placeholder="Department Name" v-model="createDepartment.name"/>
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
              <label class="block text-gray-800 font-semibold text-sm">
                Search Parent Department</label
              >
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
            placeholder="Search Department Head"
            :employees="getEmployeesState.employees"
            @search="searchDepartmentHead"
            @select="selectDepartmentHead"
          />
        </div>
        <div class="grid grid-cols-1 p-3">
        <textarea
        v-model="createDepartment.description"
          class="w-full py-1.5 px-2 outline-none placeholder-gray-500 text-sm border ring-1 ring-inset ring-gray-400 focus:text-gray-800 transition duration-300 pr-3 gap-2 bg-white border-gray-500/30 rounded-sm" rows="4"
        ></textarea>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
        <BaseButton @click="backIndex">Back</BaseButton>
        <BaseButton button-color="success" @click="createNewDepartment">Create</BaseButton>
      </div>
      </div>
      
    </div>
  </div>
</template>
