<script setup>
import BaseButton from '@/components/button/BaseButton.vue'
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import router from '@/router'
import { getLeaverequestState } from '@/stores/Leaverequest'
import { computed, onMounted } from 'vue'

defineOptions({
  name: 'LeaverequestView',
})
const props = defineProps({
  id: String,
})
const getLeaverequest = getLeaverequestState()
onMounted(() => {
  getLeaverequest.viewLeaverequest(props?.id)
})
const leaverequest = computed(() => getLeaverequest.leaverequest)

function backIndex() {
  router.push({
    name: 'LeaverequestIndex',
  })
}

function editLeverequestPage() {
  router.push({
    name: 'LeaverequestEdit',
    params: {
      id: props.id,
    },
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
      <h5 class="text-xl font-bold p-3">Leave Request — Employee Detail</h5>
      <div class="rounded border m-2">
        <div class="flex justify-between items-center px-3">
          <h5 class="text-xl font-bold p-3">Employee Information</h5>
          <div>
            <span class="inline-block p-2 bg-green-500 rounded-2xl px-1.5 text-center">{{
              leaverequest?.employee?.employment_status
            }}</span>
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
          <div>
            <p>Employee Code</p>
            <h4 class="font-bold text-xl mt-2">{{ leaverequest?.employee?.employee_code }}</h4>
          </div>
          <div>
            <p>Employee Name</p>
            <h4 class="font-bold text-xl mt-2">
              {{ leaverequest?.employee?.first_name }} {{ leaverequest?.employee?.last_name }}
            </h4>
          </div>
          <div>
            <p>Department</p>
            <h4 class="font-bold text-xl mt-2">{{ leaverequest?.employee?.department?.name }}</h4>
          </div>
          <div>
            <p>Position</p>
            <h4 class="font-bold text-xl mt-2">{{ leaverequest?.employee?.position?.title }}</h4>
          </div>
        </div>
        <div class="border-b border-b-gray-400 my-2"></div>

        <h5 class="text-xl font-bold p-3">Request Information</h5>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
          <div>
            <p>Leave Type</p>
            <h4 class="font-bold text-xl mt-2">{{ leaverequest?.leavetype?.name }}</h4>
          </div>
          <div>
            <p>Total Request Days</p>
            <h4 class="font-bold text-xl mt-2">{{ leaverequest?.total_days }}</h4>
          </div>
          <div>
            <p>From</p>
            <h4 class="font-bold text-xl mt-2">{{ leaverequest?.start_date }}</h4>
          </div>
          <div>
            <p>To</p>
            <h4 class="font-bold text-xl mt-2">{{ leaverequest?.end_date }}</h4>
          </div>
          <div>
            <p>Status</p>
            <h4 class="font-bold text-xl mt-2">{{ leaverequest?.status }}</h4>
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
          <BaseButton @click="backIndex">Back</BaseButton>
          <BaseButton
            
            button-color="success"
            @click="editLeverequestPage"
            >Edit</BaseButton
          >
        </div>
      </div>
    </div>
  </div>
</template>
