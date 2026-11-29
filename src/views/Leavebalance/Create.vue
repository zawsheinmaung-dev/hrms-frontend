<script setup>
import BaseButton from '@/components/button/BaseButton.vue'
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import BasicDropDown from '@/components/inputs/BasicDropDown.vue'
import BasicInput from '@/components/inputs/BasicInput.vue'
import BasicSearch from '@/components/inputs/BasicSearch.vue'
import router from '@/router'
import { getEmployeeState } from '@/stores/EmployeeStore'
import { getLeavebalanceState } from '@/stores/Leavebalance'
import { getLeavetypesState } from '@/stores/Leavetype'
import { computed, onMounted, reactive } from 'vue'

defineOptions({
  name: 'LeavebalanceCreate',
})
const getLeavebalance = getLeavebalanceState()
const getEmployee = getEmployeeState()
const getLeavetype = getLeavetypesState()

onMounted(() => {
  getLeavetype.getLeavetypes()
})
const leavetypes = computed(() => getLeavetype.leavetypes)

function searchEmployee(value) {
  if (value.trim().length < 3) return
  getEmployee.searchEmployee(value.trim().toLowerCase())
}

function selectEmployee(value) {
  createLeavebalanceForm.employee_id = value.id
}

const createLeavebalanceForm = reactive({
  employee_id: '',
  leave_type_id: '',
  year:''
})

function backIndex() {
  router.push({
    name: 'LeavebalanceIndex',
  })
}

function createLeavebalance()
{
    console.log(createLeavebalanceForm);
    
    getLeavebalance.storeLeavebalance(createLeavebalanceForm)
}
</script>
<template>
  <div>
    <div v-if="getLeavebalance.loading">
      <BasicLoading />
    </div>
    <div v-else-if="getLeavebalance.errors">
      <BaseError :errors="getLeavebalance.errors" />
    </div>
    <div>
      <h5 class="text-xl font-bold p-3">Add New Leavebalance</h5>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
        <BasicSearch
          label="Search Employee"
          placeholder="Search Employee"
          @search="searchEmployee"
          @select="selectEmployee"
          :employees="getEmployee.employees"
        />
        <BasicDropDown label="Leave Type" :options="leavetypes" v-model="createLeavebalanceForm.leave_type_id"/>
        <BasicInput label="Year" v-model="createLeavebalanceForm.year" placeholder="Year" type="number"/>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
        <BaseButton @click="backIndex">Back</BaseButton>
        <BaseButton button-color="success" @click="createLeavebalance">Create</BaseButton>
      </div>
    </div>
  </div>
</template>
