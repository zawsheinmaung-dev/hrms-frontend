<script setup>
import BaseButton from '@/components/button/BaseButton.vue'
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import BasicInput from '@/components/inputs/BasicInput.vue'
import BasicSearch from '@/components/inputs/BasicSearch.vue'
import router from '@/router'
import { getBranchesState } from '@/stores/Branche'
import { getEmployeeState } from '@/stores/EmployeeStore'
import { reactive } from 'vue'

defineOptions({
  name: 'BranchCreate',
})

const getBranchState = getBranchesState()
const getEmployee = getEmployeeState()

function searchBranchManager(value) {
  if (value.trim().length < 3) return
  getEmployee.searchEmployee(value.trim().toLowerCase())
}

function selectBranchManager(value) {
  createBranch.manager_id = value.id
}

const createBranch = reactive({
  name: '',
  manager_id:null,
  address: '',
  phone: '',
})

function backIndex() {
  router.push({
    name: 'BranchIndex',
  })
}

async function createNewBranch() {
  try {
    await getBranchState.storeBranch(createBranch)
    resetValue()
  } catch (error) {
    console.log(error);
    
  }
}

function resetValue() {
  Object.assign(createBranch, {
    name: '',
    manager_id:null,
    address: '',
    phone: '',
  })
}
</script>
<template>
  <div>
    <div v-if="getBranchState.loading"><BasicLoading /></div>
    <div v-else-if="Object.keys(getBranchState.errors ?? {}).length">
      <BaseError :errors="getBranchState.errors" />
    </div>
    <div>
      <h2 class="text-2xl font-bold p-3">Branch Create</h2>
    <div>
      <h5 class="text-xl font-bold p-3">Branch Information</h5>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
        <BasicInput label="Branch Name" v-model="createBranch.name" placeholder="Branch Nmae" />
        <BasicSearch
          label="Branch Manager"
          @search="searchBranchManager"
          @select="selectBranchManager"
          :employees="getEmployee.employees"
          placeholder="Search Branch Manager"
        />
        <BasicInput
          label="Branch Address"
          v-model="createBranch.address"
          placeholder="Branch Address"
        />
        <BasicInput label="Branch Phone" v-model="createBranch.phone" placeholder="Branch Phone" />
        <BaseButton @click="backIndex">Back</BaseButton>
        <BaseButton button-color="success" @click="createNewBranch">Create</BaseButton>
      </div>
    </div>
    </div>
  </div>
</template>
