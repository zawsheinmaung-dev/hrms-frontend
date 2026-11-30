<script setup>
import BaseButton from '@/components/button/BaseButton.vue'
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import BasicInput from '@/components/inputs/BasicInput.vue';
import router from '@/router';
import { getSalaryStructureState } from '@/stores/Salary/Structure'
import { reactive } from 'vue';

defineOptions({
  name: 'StructureCreate',
})
const getSalaryStructure = getSalaryStructureState()

const createStructureForm=reactive({
    name:'',
    description:''
})

function backIndex()
{
    router.push({
        name:'StructureIndex'
    })
}

function createStructure()
{
    getSalaryStructure.storeStructure(createStructureForm)
}
</script>
<template>
  <div>
    <div v-if="getSalaryStructure.loading">
      <BasicLoading />
    </div>
    <div v-else-if="getSalaryStructure.errors">
      <BaseError :errors="getSalaryStructure.errors" />
    </div>
    <div>
      <div>
        <h2 class="text-2xl font-bold p-3">Salary Sctucture Create</h2>
        <div>
          <h5 class="text-xl font-bold p-3">Sctucture Information</h5>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
            <BasicInput label="Salary Structure Name" placeholder="Salary Structure Name" v-model="createStructureForm.name"/>
            <BasicInput label="Description" placeholder="Description" v-model="createStructureForm.description"/>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
            <BaseButton @click="backIndex">Back</BaseButton>
            <BaseButton button-color="success" @click="createStructure">Create</BaseButton>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
