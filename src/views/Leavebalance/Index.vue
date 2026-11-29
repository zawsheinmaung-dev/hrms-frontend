<script setup>
import BaseButton from '@/components/button/BaseButton.vue';
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import router from '@/router';
import { getLeavebalanceState } from '@/stores/Leavebalance'
import { computed, onMounted } from 'vue'

defineOptions({
  name: 'LeavebalanceIndex',
})
const getLeavebalance = getLeavebalanceState()
onMounted(() => {
  getLeavebalance.getLeavebalances()
})
const leavebalances = computed(() => getLeavebalance.leavebalances)

function createLeaveBalancePage()
{
    router.push({
        name:'LeavebalanceCreate'
    })
}

function editLeaveBalancePage(id)
{
  //useing employee's id 
  router.push({
    name:'LeavebalanceEdit',
    params:{
      id:id
    }
  })
}

</script>
<template>
  <div>
    <div v-if="getLeavebalance.loading">
      <BasicLoading />
    </div>
    <div v-else-if="getLeavebalance.errors">
      <BaseError :errors="getLeavebalance.errors" />
    </div>
    <div>
      <div class="flex justify-between items-center p-3">
        <div>Filter</div>
        <BaseButton button-color="success" @click="createLeaveBalancePage"
          >+ <span class="hidden md:inline">Add Leavebalance</span></BaseButton
        >
      </div>
      <div class="border-b border-b-gray-400 my-2"></div>
      <div class="m-2 rounded-2xl overflow-x-auto shadow-sm">
        <table class="table-fixed min-w-[750px] w-full">
          <thead class="bg-gray-300 text-center">
            <tr>
              <td class="px-3 py-2">Employee Code</td>
              <td class="px-3 py-2">Total Allocated Days</td>
              <td class="px-3 py-2">Total Used Days</td>
              <td class="px-3 py-2">Total Remaining Days</td>
              <td class="px-3 py-2">Action</td>
            </tr>
          </thead>
          <tbody class="cursor-pointer text-center">
            <tr v-for="leavebalance in leavebalances" :key="leavebalance.employee_id">
              <td class="px-3 py-2">{{leavebalance?.employee?.employee_code}}
                <span class="inline-block">{{leavebalance?.employee?.first_name}} {{leavebalance?.employee?.last_name}}</span>
              </td>
              <td class="px-3 py-2">{{leavebalance?.total_allocated_days}}</td>
              <td class="px-3 py-2">{{ leavebalance?.total_used_days }}</td>
              <td class="px-3 py-2">{{ leavebalance?.total_remaining_days }}</td>
              <td class="px-3 py-2">
                <BaseButton class="me-1" @click="editLeaveBalancePage(leavebalance?.employee?.id)">Edit</BaseButton>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
