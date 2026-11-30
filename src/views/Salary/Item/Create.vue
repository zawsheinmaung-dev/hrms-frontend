<script setup>
import BaseButton from '@/components/button/BaseButton.vue'
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import BasicDropDown from '@/components/inputs/BasicDropDown.vue'
import BasicInput from '@/components/inputs/BasicInput.vue'
import router from '@/router'
import { getSalaryItemState } from '@/stores/Salary/Item'
import { getSalaryStructureState } from '@/stores/Salary/Structure'
import { onMounted, reactive } from 'vue'

defineOptions({
  name: 'ItemCreate',
})
const type = [{ name: 'income' }, { name: 'deduction' }]
const calcu_type = [{ name: 'percentage' }, { name: 'fixed' }]

const getItmes = getSalaryItemState()
const getStructure = getSalaryStructureState()
onMounted(() => {
  getStructure.getSalaryStructures()
})

const createItemForm=reactive({
  salary_structure_id:'',
  name:'',
  calculation_type:'',
  type:'',
  amount:''
})

function backIndex()
{
  router.push({
    name:'ItemIndex'
  })
}

function createTiem()
{
  console.log(createItemForm);
  getItmes.storeItmes(createItemForm)
}
</script>
<template>
  <div>
    <div v-if="getItmes.loading">
      <BasicLoading />
    </div>
    <div v-else-if="getItmes.errors">
      <BaseError :errors="getItmes.errors" />
    </div>
    <div>
      <h2 class="text-2xl font-bold p-3">Salary Sctucture Create</h2>
      <div>
        <h5 class="text-xl font-bold p-3">Sctucture Information</h5>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
          <BasicDropDown label="Structure Name" :options="getStructure.salarystructures" v-model="createItemForm.salary_structure_id"/>
          <BasicInput label="Item Name" placeholder="Item Name" v-model="createItemForm.name"/>
          <BasicDropDown label="Item Type" :options="type" v-model="createItemForm.type"/>
          <BasicDropDown label="Calculate Type" :options="calcu_type" v-model="createItemForm.calculation_type"/>
          <BasicInput label="Amount" :options="getStructure.amount" v-model="createItemForm.salary_structure_id" type="number"/>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
          <BaseButton @click="backIndex">Back</BaseButton>
          <BaseButton button-color="success" @click="createTiem">Create</BaseButton>
        </div>
      </div>
    </div>
  </div>
</template>
