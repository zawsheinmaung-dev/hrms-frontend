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
  name: 'BranchEdit',
})

const props = defineProps({
  id: String,
})
const getBranch = getBranchesState()
const getBranchManager = getEmployeeState()
const getDepartmentState=getDepartmentsState()

onMounted(async () => {
  await getBranch.viewBranch(props.id)
})

const branch = computed(() => getBranch.branche)
const departments = ref([])
const editBranchForm = reactive({
  name: '',
  address: '',
  phone: '',
  manager_id: '',
})

watch(branch, (newBranch) => {
  if (!newBranch) return
  editBranchForm.name = newBranch.name ?? ''
  editBranchForm.address = newBranch.address ?? ''
  editBranchForm.phone = newBranch.phone ?? ''
  editBranchForm.manager_id = newBranch.manager_id ?? ''
  departments.value = newBranch.departments
})
function searchManager(value) {
  if (value.trim().length <= 3) return
  getBranchManager.searchEmployee(value.trim())
}

function selectManager(value) {
  editBranchForm.manager_id = value.id
}

async function updateBranch(id) {
  await getBranch.updateBranch(id, editBranchForm)
}

function backIndex() {
  router.push({
    name: 'BranchIndex',
  })
}


async function removeDepartment(id)
{
  await getDepartmentState.removeDepartmentFromBranch(id)
  departments.value =departments.value.filter(dep=>dep.id !==id)
}

</script>
<template>
  <div class="w-full p-3 bg-gray-300">
    <div v-if="getBranch.loading"><BasicLoading /></div>
    <div v-else-if="Object.keys(getBranch.errors ?? {}).length">
      <BaseError :errors="getBranch.errors" />
    </div>
    <div v-else-if="branch">
      <div>
        <div class="flex justify-between items-center my-4 p-3">
          <h5 class="text-xl font-bold">Branch Edit</h5>
          <p class="inline-block bg-gray-500 rounded-2xl p-1.5 text-center">
            {{ branch?.code ?? 'code not have' }}
          </p>
        </div>
      </div>
      <div class="grid grid-cols-1 p-3 gap-3">
        <BasicInput label="Branch Name" v-model="editBranchForm.name" />
        <BasicInput label="Branch Address" v-model="editBranchForm.address" />
        <BasicInput label="Branch Phone" v-model="editBranchForm.phone" />
      </div>
      <div class="border-b border-b-gray-400 my-2"></div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
        <h5 class="text-xl font-bold">Departments</h5>
      </div>
      <div >
        <div
          v-for="department in departments"
          :key="department.id"
          class="flex justify-between p-4 items-center"
        >
          <h5>{{ department.name }}</h5>
          <BaseButton button-color="danger" @click="removeDepartment(department.id)">Remove Department</BaseButton>
        </div>
      </div>
      <div v-if="!departments.length" class="p-4">
        <p>Department not found</p>
      </div>
      <div class="border-b border-b-gray-400 my-2"></div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
        <BasicInput label="Branch Phone" v-model="editBranchForm.phone" />
        <BasicSearch
          label="Branch Manager"
          v-model="editBranchForm.manager_id"
          @search="searchManager"
          @select="selectManager"
          :selected-employee="getBranch?.branche?.branch_manager"
          :employees="getBranchManager.employees"
        />
        <BaseButton @click="backIndex">Back</BaseButton>
        <BaseButton button-color="success" @click="updateBranch(branch.id)">Save</BaseButton>
      </div>
    </div>
  </div>
</template>
