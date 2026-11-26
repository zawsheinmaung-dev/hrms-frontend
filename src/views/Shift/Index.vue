<script setup>
import BaseButton from '@/components/button/BaseButton.vue'
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import router from '@/router'
import { getShiftsState } from '@/stores/Shift'
import { onMounted } from 'vue'

defineOptions({
  name: 'ShiftIndex',
})
const getShiftState = getShiftsState()
onMounted(() => {
  getShiftState.getShifts()
})

function createShift()
{
    router.push({
        name:'ShiftCreate'
    })
}

function viewShift(id)
{
  router.push({
    name:'ShiftView',
    params:{
      id:id
    }
  })
}
</script>
<template>
  <div>
    <div v-if="getShiftState.loading"><BasicLoading /></div>
    <div v-else-if="Object.keys(getShiftState.errors ?? {}).length">
      <BaseError :errors="getShiftState.errors" />
    </div>
    <div v-else-if="getShiftState.shifts">
      <div class="flex justify-between items-center p-3">
        <div>Filter</div>
        <BaseButton button-color="success" @click="createShift"
          >+ <span class="hidden md:inline">Add New Shift</span></BaseButton
        >
      </div>
      <div class="m-2 rounded-2xl overflow-x-auto shadow-sm">
        <table class="table-fixed min-w-[750px] w-full">
          <thead class="bg-gray-300 text-center">
            <tr>
              <td class="px-3 py-2">Shift Name</td>
              <td class="px-3 py-2">Start Time</td>
              <td class="px-3 py-2">End Time</td>
              <td class="px-3 py-2">Grace Minutes</td>
              <td class="px-3 py-2">Break Time(Minutes)</td>
              <td class="px-3 py-2">Working Days</td>
              <td class="px-3 py-2">Action</td>
            </tr>
          </thead>
          <tbody class="cursor-pointer text-center">
            <tr v-for="shift in getShiftState?.shifts" :key="shift.id">
              <td class="px-3 py-2" >{{ shift?.name }}</td>
              <td class="px-3 py-2" >{{ shift?.start_time }}</td>
              <td class="px-3 py-2" >{{ shift?.end_time }}</td>
              <td class="px-3 py-2" >{{ shift?.grace_minutes }}</td>
              <td class="px-3 py-2" >{{ shift?.break_minutes }}</td>
              <td class="px-3 py-2" >{{ shift?.working_days?.length }} Days</td>
              <td class="py-2" >
                <BaseButton class="me-1" @click="viewShift(shift.id)">View</BaseButton>
                <BaseButton button-color="danger">Delete</BaseButton>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
