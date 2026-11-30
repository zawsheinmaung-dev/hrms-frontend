<script setup>
import BaseButton from '@/components/button/BaseButton.vue'
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import BasicInput from '@/components/inputs/BasicInput.vue'
import router from '@/router'
import { getSalaryStructureState } from '@/stores/Salary/Structure'
import { computed, onMounted } from 'vue'

defineOptions({
  name: 'StructureView',
})
const props = defineProps({
  id: String,
})
const getStructure = getSalaryStructureState()
onMounted(() => {
  getStructure.viewStructure(props.id)
})
const salarystructure = computed(() => getStructure.salarystructure)

function backIndex() {
  router.push({
    name: 'StructureIndex',
  })
}

function editStructurePage() {
  router.push({
    name: 'StructureEdit',
    params: {
      id: props.id,
    },
  })
}
</script>
<template>
  <div>
    <div v-if="getStructure.loading">
      <BasicLoading />
    </div>
    <div v-else-if="getStructure.errors">
      <BaseError :errors="getStructure.errors" />
    </div>
    <div>
      <h2 class="text-2xl font-bold p-3">Salary Sctucture View</h2>
      <div>
        <h5 class="text-xl font-bold p-3">Sctucture Information</h5>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
          <div>
            <p class="font-bold mb-2">Name</p>
            <p>{{ salarystructure?.name }}</p>
          </div>
          <div>
            <p class="font-bold mb-2">Description</p>
            <p>{{ salarystructure?.description }}</p>
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
          <BaseButton @click="backIndex">Back</BaseButton>
          <BaseButton button-color="success" @click="editStructurePage">Edit</BaseButton>
        </div>
      </div>
    </div>
  </div>
</template>
