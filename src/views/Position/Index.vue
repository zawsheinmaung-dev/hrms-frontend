<script setup>
import BaseButton from '@/components/button/BaseButton.vue'
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import router from '@/router'
import { getPositionsState } from '@/stores/Position'
import { onMounted } from 'vue'

defineOptions({
  name: 'PositionIndex',
})

const getPositionState = getPositionsState()
onMounted(() => {
  getPositionState.getPositions()
})

function createPosition()
{
    router.push({
        name:'PositionCreate'
    })
}

function viewPosition(id)
{
  router.push({
    name:'PositionView',
    params:{
      id:id
    }
  })
}

function deletePosition(id)
{
  if(!confirm('Are U Sure to Delete?')) return
  getPositionState.deletePosition(id)
}
</script>
<template>
  <div>
    <div v-if="getPositionState.loading"><BasicLoading /></div>
    <div v-else-if="Object.keys(getPositionState.errors ?? {}).length">
      <BaseError :errors="getPositionState.errors" />
    </div>
    <div v-else-if="getPositionState.positions">
      <div class="flex justify-between items-center p-3">
        <div>Filter</div>
        <BaseButton button-color="success" @click="createPosition"
          >+ <span class="hidden md:inline">Add New Position</span></BaseButton
        >
      </div>
      <div class="m-2 rounded-2xl overflow-hidden shadow-sm">
        <table class="table-fixed w-full">
          <thead class="bg-gray-300 text-center">
            <tr>
              <td class="px-3 py-2">Position Title</td>
              <td class="px-3 py-2">Position Level</td>
              <td class="px-3 py-2">Employee Count</td>
              <td class="px-3 py-2">Action</td>
            </tr>
          </thead>
          <tbody class="cursor-pointer text-center">
            <tr v-for="position in getPositionState.positions" :key="position.id">
                <td class="px-3 py-2">{{ position?.title ?? '-' }}</td>
                <td class="px-3 py-2">{{ position?.level ?? '-' }}</td>
                <td class="px-3 py-2">{{ position?.employees_count ?? 0 }}</td>
                <td class="px-3 py-2">
                    <BaseButton class="me-1" @click="viewPosition(position.id)">View</BaseButton>
                    <BaseButton button-color="danger" @click="deletePosition(position.id)">Delete</BaseButton>
                </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
