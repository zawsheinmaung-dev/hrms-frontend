<script setup>
import BaseButton from '@/components/button/BaseButton.vue';
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import BasicInput from '@/components/inputs/BasicInput.vue';
import router from '@/router';
import { getSalaryStructureState } from '@/stores/Salary/Structure'
import { computed, onMounted, reactive, watch } from 'vue'

defineOptions({
  name: 'StructureEdit',
})

const props = defineProps({
  id: String,
})

const getStructure = getSalaryStructureState()
onMounted(() => {
  getStructure.viewStructure(props.id)
})
const structure = computed(() => getStructure.salarystructure)

const ediStructureForm = reactive({
  name: '',
  description: '',
})

watch(structure, (newStructure) => {
  if (!newStructure) return
  ediStructureForm.name = newStructure.name
  ediStructureForm.description = newStructure.description
})

function backIndex()
{
    router.push({
        name:'StructureIndex'
    })
}

function updateStructure()
{
    getStructure.updateStructure(props.id,ediStructureForm)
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
      <h2 class="text-2xl font-bold p-3">Salary Sctucture Edit</h2>
      <div>
        <h5 class="text-xl font-bold p-3">Sctucture Information</h5>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
          <BasicInput
            label="Salary Structure Name"
            placeholder="Salary Structure Name"
            v-model="ediStructureForm.name"
          />
          <BasicInput
            label="Description"
            placeholder="Description"
            v-model="ediStructureForm.description"
          />
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
          <BaseButton @click="backIndex">Back</BaseButton>
          <BaseButton button-color="success" @click="updateStructure">Update</BaseButton>
        </div>
      </div>
    </div>
  </div>
</template>
