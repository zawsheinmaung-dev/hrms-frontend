<script setup>
import BaseButton from '@/components/button/BaseButton.vue';
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import BasicDropDown from '@/components/inputs/BasicDropDown.vue';
import BasicInput from '@/components/inputs/BasicInput.vue';
import BasicSearch from '@/components/inputs/BasicSearch.vue';
import router from '@/router';
import { getEmployeeState } from '@/stores/EmployeeStore';
import { getShiftsState } from '@/stores/Shift';
import { getShiftsAssignStatus } from '@/stores/ShiftAssign'
import { onMounted, reactive } from 'vue';

defineOptions({
  name: 'ShiftAssignCreate',
})
const getShiftAssign = getShiftsAssignStatus()
const getShiftState=getShiftsState()
const getEmployee =getEmployeeState()
onMounted(()=>{
    getShiftState.getShifts()
})

const createShiftForm =reactive({
    employee_id:'',
    shift_id:'',
    effective_date:''
})
function searchEmpl(employee)
{
    if(employee.trim().length <3) return
    getEmployee.searchEmployee(employee.trim().toLowerCase())
}

function selectEmp(employee)
{
    console.log(employee);
    
    createShiftForm.employee_id=employee.id
}

function createNewShiftAssign()
{
   getShiftAssign.storeShiftAssign(createShiftForm)
}

function backIndex()
{
    router.push({
        name:'ShiftAssignIndex'
    })
}
</script>
<template>
  <div>
    <div v-if="getShiftAssign.loading">
      <BasicLoading />
    </div>
    <div v-else-if="getShiftAssign.errors">
      <BaseError :errors="getShiftAssign.errors" />
    </div>
    <div>
      <div>
        <h2 class="text-2xl font-bold p-3">Shift Create</h2>
        <div>
          <h5 class="text-xl font-bold p-3">Shift Information</h5>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
            <BasicDropDown label="Shift Name" :options="getShiftState.shifts" v-model="createShiftForm.shift_id"/>
            <BasicSearch label="Select Employee" @search="searchEmpl" @select="selectEmp" :employees="getEmployee.employees"/>
            <BasicInput label="Effective Date " type="date" v-model="createShiftForm.effective_date"/>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
            <BaseButton @click="backIndex">Back</BaseButton>
            <BaseButton button-color="success" @click="createNewShiftAssign">Create</BaseButton>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
