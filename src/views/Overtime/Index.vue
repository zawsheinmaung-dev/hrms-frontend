<script setup>
import BaseButton from '@/components/button/BaseButton.vue';
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import BasicInput from '@/components/inputs/BasicInput.vue';
import { getOvertimesState } from '@/stores/Overtime'
import { computed, onMounted, reactive } from 'vue'

defineOptions({
  name: 'OvertimeIndex',
})

const getOvertime = getOvertimesState()
onMounted(() => {
  getOvertime.getOvertimes()
})
const overtimes = computed(() => getOvertime.overtimes)

const overtimeRequestForm=reactive({
  date:'',
  start_time:'',
  end_time:''
})
function requestOvertime()
{
  getOvertime.storeOvertime(overtimeRequestForm) 
}

function approvedOvertime(id)
{
    getOvertime.approvedOvertime(id)
}

function rejectOvertime(id)
{
    getOvertime.rejectedOvertime(id)
}
</script>
<template>
  <div>
    <div v-if="getOvertime.loading">
      <BasicLoading />
    </div>
    <div v-else-if="getOvertime.errors">
      <BaseError :errors="getOvertime.errors" />
    </div>
    <div>
      <div class="p-3">
      <h2 class="text-2xl font-bold p-3">Overtime Request</h2>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
          <BasicInput label="Request Date" type="date" v-model="overtimeRequestForm.date"/>
          <BasicInput label="Start Time" type="time" v-model="overtimeRequestForm.start_time"/>
          <BasicInput label="End Time Time" type="time" v-model="overtimeRequestForm.end_time"/>
        </div>
        <div>
          <BaseButton @click="requestOvertime">Request Overtime</BaseButton>
        </div>
        <div class="border-b border-b-gray-400 my-2"></div>
        <div class="m-2 rounded-2xl overflow-x-auto shadow-sm">
          <table class="table-fixed min-w-[750px] w-full">
            <thead class="bg-gray-300 text-center">
              <tr>
                <td class="px-3 py-2">Employee Name</td>
                <td class="px-3 py-2">Request Date</td>
                <td class="px-3 py-2">Start Time</td>
                <td class="px-3 py-2">End Time</td>
                <td class="px-3 py-2">Status</td>
                <td class="px-3 py-2">Action</td>
              </tr>
            </thead>
            <tbody class="cursor-pointer text-center">
              <tr v-for="overtime in overtimes" :key="overtime.id">
                <td class="px-3 py-2">
                  {{ overtime?.employee?.first_name }} {{ overtime?.employee?.last_name }}
                </td>
                <td class="px-3 py-2">{{ overtime?.date }}</td>
                <td class="px-3 py-2">{{ overtime?.start_time ?? '-' }}</td>
                <td class="px-3 py-2">{{ overtime?.end_time ?? '-' }}</td>
                <td class="px-3 py-2">{{ overtime?.status ?? '-' }}</td>
                <td class="py-2">
                  <div class="flex gap-0.5">
                    <BaseButton button-color="success" @click="approvedOvertime(overtime.id)" :class="{disable :overtime?.status !=='pending'}" >Approve</BaseButton>
                  <BaseButton button-color="danger" :class="{disable :overtime?.status !=='pending'}" @click="rejectOvertime(overtime.id)">Reject</BaseButton>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>
