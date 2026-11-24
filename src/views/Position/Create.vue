<script setup>
import BaseButton from '@/components/button/BaseButton.vue'
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import BasicDropDown from '@/components/inputs/BasicDropDown.vue'
import BasicInput from '@/components/inputs/BasicInput.vue'
import router from '@/router'
import { getPositionsState } from '@/stores/Position'
import { onMounted, reactive } from 'vue'

defineOptions({
  name: 'PositionCreate',
})

const getPostionState = getPositionsState()
onMounted(() => {
  getPostionState.getPositions()
})
const positionCreateForm = reactive({
  title: '',
  level: '',
  description: '',
})

function backIndex() {
  router.push({
    name: 'PositionIndex',
  })
}

function createPosition() {
  getPostionState.storePosition(positionCreateForm)
}
</script>
<template>
  <div>
    <div v-if="getPostionState.loading"><BasicLoading /></div>
    <div v-else-if="Object.keys(getPostionState.errors ?? {}).length">
      <BaseError :errors="getPostionState.errors" />
    </div>
    <div>
      <h2 class="text-2xl font-bold p-3">Position Create</h2>
      <div>
        <h5 class="text-xl font-bold p-3">Position Information</h5>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
          <BasicInput
            label="Position Nmae"
            placeholder="Position Name"
            v-model="positionCreateForm.title"
          />
          <BasicDropDown
            label="Position Level"
            :options="getPostionState.levels"
            v-model="positionCreateForm.level"
          />
          <BasicInput
            label="Description"
            placeholder="Position Name"
            v-model="positionCreateForm.description"
          />
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
          <BaseButton @click="backIndex">Back</BaseButton>
          <BaseButton button-color="success" @click="createPosition">Create</BaseButton>
        </div>
      </div>
    </div>
  </div>
</template>
