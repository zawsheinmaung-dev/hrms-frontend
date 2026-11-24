<script setup>
import BaseButton from '@/components/button/BaseButton.vue'
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import BasicDropDown from '@/components/inputs/BasicDropDown.vue'
import BasicInput from '@/components/inputs/BasicInput.vue'
import router from '@/router'
import { getPositionsState } from '@/stores/Position'
import { computed, onMounted, reactive, watch } from 'vue'

defineOptions({
  name: 'PositionEdit',
})

const props = defineProps({
  id: String,
})

const getPositionState = getPositionsState()
onMounted(() => {
  getPositionState.viewPosition(props.id)
})
const positon = computed(() => getPositionState.position)
watch(positon, (newPosition) => {
  positionEditForm.title = newPosition.title
  positionEditForm.level = newPosition.level
  positionEditForm.description = newPosition.description
})
const positionEditForm = reactive({
  title: '',
  level: '',
  description: '',
})

function backIndex()
{
    router.push({
        name:'PositionIndex'
    })
}

function updatePosition()
{
    console.log(positionEditForm);
    
    getPositionState.updatePosition(props.id,positionEditForm)
}
</script>
<template>
  <div>
    <div v-if="getPositionState?.loading"><BasicLoading /></div>
    <div v-else-if="Object.keys(getPositionState?.errors ?? {}).length">
      <BaseError :errors="getPostionState.errors" />
    </div>
    <div v-else-if="positon">
      <h2 class="text-2xl font-bold p-3">Position Edit</h2>
      <div>
        <h5 class="text-xl font-bold p-3">Position Information</h5>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
          <BasicInput label="Position Title" v-model="positionEditForm.title" />
          <BasicDropDown label="Level" :options="getPositionState.levels" />
          <BasicInput label="Description" v-model="positionEditForm.description"/>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
            <BaseButton class="me-1" @click="backIndex">Back</BaseButton>
            <BaseButton button-color="success" @click="updatePosition">Update</BaseButton>
        </div>
      </div>
    </div>
  </div>
</template>
