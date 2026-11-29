<script setup>
import BaseButton from '@/components/button/BaseButton.vue'
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import BasicDropDown from '@/components/inputs/BasicDropDown.vue'
import BasicInput from '@/components/inputs/BasicInput.vue'
import BasicSearch from '@/components/inputs/BasicSearch.vue'
import router from '@/router'
import { getLeaverequestState } from '@/stores/Leaverequest'
import { getLeavetypesState } from '@/stores/Leavetype'
import { computed, onMounted, reactive } from 'vue'

defineOptions({
  name: 'LeaverequestIndex',
})
const getLeaverequest = getLeaverequestState()
const getLeavetype = getLeavetypesState()
onMounted(async () => {
  getLeaverequest.getLeaverequests()
  getLeavetype.getLeavetypes()
})
const leaverequests = computed(() => getLeaverequest.leaverequests)
const leaveRequestForm = reactive({
  leave_type_id: '',
  start_date: '',
  end_date: '',
  reason: '',
})

function storeLeaverequest() {
  console.log(leaveRequestForm)

  getLeaverequest.storeLeaverequest(leaveRequestForm)
}

function approvedRequest(id) {
  getLeaverequest.approvedRequest(id)
}

function rejectedRequest(id) {
  getLeaverequest.rejectedRequest(id)
}

function viewLeaverequestPage(id) 
{
  router.push({
    name:'LeaverequestView',
    params:{
      id:id
    }
  })
}
</script>
<template>
  <div>
    <div v-if="getLeaverequest.loading">
      <BasicLoading />
    </div>
    <div v-else-if="getLeaverequest.errors">
      <BaseError :errors="getLeaverequest.errors" />
    </div>
    <div>
      <div>
        <div class="grid grid-cols-1 md:grid-cols-3 p-3 gap-3">
          <BasicDropDown
            label="Leave Type"
            :options="getLeavetype.leavetypes"
            v-model="leaveRequestForm.leave_type_id"
          />
          <BasicInput label="From Date" type="date" v-model="leaveRequestForm.start_date" />
          <BasicInput label="To Date" type="date" v-model="leaveRequestForm.end_date" />
        </div>
        <div class="grid grid-cols- md:grid-cols-2 p-3 gap-3">
          <BasicInput label="Reason" placeholder="Reason" v-model="leaveRequestForm.reason" />
          <BaseButton @click="storeLeaverequest">Request</BaseButton>
        </div>
      </div>
      <div class="border-b border-b-gray-400 my-2"></div>
      <div class="m-2 rounded-2xl overflow-x-auto shadow-sm">
        <table class="table-fixed min-w-[850px] w-full">
          <thead class="bg-gray-300 text-center">
            <tr>
              <td class="px-3 py-2">Employee</td>
              <td class="px-3 py-2">From</td>
              <td class="px-3 py-2">To</td>
              <td class="px-3 py-2">Total Request Days</td>
              <td class="px-3 py-2">Status</td>
              <td class="px-3 py-2">Action</td>
            </tr>
          </thead>
          <tbody class="cursor-pointer text-center">
            <tr v-for="leaverequest in leaverequests" :key="leaverequest.id">
              <td class="px-3 py-2">
                <span>{{ leaverequest?.employee?.employee_code }}</span>
                <span class="mt-1 block"
                  >{{ leaverequest?.employee?.first_name }}
                  {{ leaverequest?.employee?.last_name }}</span
                >
              </td>
              <td class="px-3 py-2">{{ leaverequest?.start_date }}</td>
              <td class="px-3 py-2">{{ leaverequest?.end_date }}</td>
              <td class="px-3 py-2">{{ leaverequest?.total_days }}</td>
              <td
                class="px-3 py-2"
                :class="{
                  'text-red-500': leaverequest?.status === 'rejected',
                  'text-green-500': leaverequest?.status === 'approved',
                }"
              >
                {{ leaverequest?.status }}
              </td>
              <td class="px-3 py-2">
                <div class="flex flex-wrap gap-1">
                  <BaseButton @click="viewLeaverequestPage(leaverequest.id)">View</BaseButton>
                  <template v-if="leaverequest.status === 'pending'"
                    ><BaseButton button-color="success" @click="approvedRequest(leaverequest.id)"
                      >Approved</BaseButton
                    >
                    <BaseButton button-color="danger" @click="rejectedRequest(leaverequest.id)"
                      >Rejected</BaseButton
                    ></template
                  >
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
