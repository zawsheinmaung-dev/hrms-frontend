<script setup>
import BaseButton from '@/components/button/BaseButton.vue'
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import router from '@/router'
import { getSalaryStructureState } from '@/stores/Salary/Structure'
import { computed, onMounted } from 'vue'

defineOptions({
  name: 'StructureIndex',
})
const getSalaryStructure = getSalaryStructureState()

onMounted(()=>{
  getSalaryStructure.getSalaryStructures()
})
const structures=computed(()=>getSalaryStructure.salarystructures)
function createStructurePage() {
  router.push({
    name: 'StructureCreate',
  })
}

function viewStructurePage(id)
{
router.push({
    name:'StructureView',
    params:{
      id:id
    }
  })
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
      <div class="flex justify-between p-3 gap-3">
        <div>filter</div>
        <BaseButton @click="createStructurePage"
          >+ <span class="hidden md:inline-block">Add New Structure</span></BaseButton
        >
      </div>
      <div class="m-2 rounded-2xl overflow-x-auto shadow-sm">
        <table class="table-fixed min-w-[750px] w-full">
          <thead class="bg-gray-300 text-center">
            <tr>
              <td class="px-3 py-2">Structure Name</td>
              <td class="px-3 py-2">Start Time</td>
            
              <td class="px-3 py-2">Action</td>
            </tr>
          </thead>
          <tbody class="cursor-pointer text-center">
            <tr v-for="structure in structures" :key="structure.id">
              <td class="px-3 py-2">{{ structure?.name }}</td>
              <td class="px-3 py-2">{{ structure?.description }}</td>
              <td class="px-3 py-2">
              <BaseButton class="me-1" @click="viewStructurePage(structure.id)">View</BaseButton>
                <BaseButton button-color="danger" >Delete</BaseButton>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
