<script setup>
import BaseButton from '@/components/button/BaseButton.vue'
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import router from '@/router'
import { getShiftsAssignStatus } from '@/stores/ShiftAssign'
import { onMounted } from 'vue'

defineOptions({
  name: 'ShiftAssignIndex',
})

const getShiftAssign = getShiftsAssignStatus()
onMounted(() => {
  getShiftAssign.getShiftAssign()
})

function newShiftAssign()
{
    router.push({
        name:'ShiftAssignCreate'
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
    <div v-else-if="getShiftAssign.shiftAssigns">
      <div class="flex justify-between gap-3 p-3">
        <div>Filter</div>
        <BaseButton button-color="success" @click="newShiftAssign"
          >+ <span class="hidden md:inline">Add New ShiftAssign</span></BaseButton
        >
      </div>
      <div class="m-2 rounded-2xl overflow-x-auto shadow-sm">
        <table class="table-fixed min-w-[750px] w-full">
          <thead class="bg-gray-300 text-center">
            <tr>
              <td class="px-3 py-2">Shift Name</td>
              <td class="px-3 py-2">Start Time</td>
              <td class="px-3 py-2">End Time</td>
              <td class="px-3 py-2">Employee Name</td>
              <td class="px-3 py-2">Action</td>
            </tr>
          </thead>
          <tbody class="cursor-pointer text-center">
            <tr v-for="shiftAssign in getShiftAssign.shiftAssigns" :key="shiftAssign.id">
              <td class="px-3 py-2">{{shiftAssign?.shift?.name}}</td>
              <td class="px-3 py-2">{{shiftAssign?.shift?.start_time}}</td>
              <td class="px-3 py-2">{{shiftAssign?.shift?.end_time}}</td>
              <td class="px-3 py-2">{{shiftAssign?.employee?.first_name}} {{ shiftAssign?.employee?.last_name }}</td>
              <td class="px-3 py-2">
                <BaseButton class="me-1">View</BaseButton>
                <BaseButton button-color="danger">Delete</BaseButton>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
