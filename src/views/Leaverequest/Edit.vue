<script setup>
import BaseButton from '@/components/button/BaseButton.vue'
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import BasicDropDown from '@/components/inputs/BasicDropDown.vue'
import BasicInput from '@/components/inputs/BasicInput.vue'
import router from '@/router'
import { getLeaverequestState } from '@/stores/Leaverequest'
import { getLeavetypesState } from '@/stores/Leavetype'
import { computed, onMounted, reactive, watch } from 'vue'

defineOptions({
  name: 'LeaverequestEdit',
})
const props = defineProps({
  id: String,
})
const getLeaverequest = getLeaverequestState()
const getLeavetype = getLeavetypesState()
onMounted(async () => {
  await getLeaverequest.viewLeaverequest(props.id)
  await getLeavetype.getLeavetypes()
})
const leaverequest = computed(() => getLeaverequest.leaverequest)

const editLeaverequestForm = reactive({
  leave_type_id: '',
  start_date: '',
  end_date: '',
  reason: '',
})

watch(leaverequest, (newLeaverequest) => {
  if (!newLeaverequest) return
  editLeaverequestForm.leave_type_id = newLeaverequest.leave_type_id
  editLeaverequestForm.start_date = newLeaverequest.start_date
  editLeaverequestForm.end_date = newLeaverequest.end_date
  editLeaverequestForm.reason = newLeaverequest.reason
})

function backIndex()
{
    router.push({
        name:'LeaverequestIndex'
    })
}

function updateLeaverequest()
{
    getLeaverequest.updateLeaverequest(props.id,editLeaverequestForm)    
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
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
            <BasicDropDown
              label="Leave Type"
              :options="getLeavetype.leavetypes"
              v-model="editLeaverequestForm.leave_type_id"
            />
            <div>
              <p>Total Request Days</p>
              <h4 class="font-bold text-xl mt-2">{{ leaverequest?.total_days }}</h4>
            </div>
            <BasicInput label="From" type="date" v-model="editLeaverequestForm.start_date" />
            <BasicInput label="To" type="date" v-model="editLeaverequestForm.end_date" />
            <BasicInput label="Reason"  v-model="editLeaverequestForm.reason" />
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
            <BaseButton @click="backIndex">Back</BaseButton>
            <BaseButton button-color="success" @click="updateLeaverequest">Update</BaseButton>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
