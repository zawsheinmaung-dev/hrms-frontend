<script setup>
import BaseButton from '@/components/button/BaseButton.vue'
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import BasicDropDown from '@/components/inputs/BasicDropDown.vue'
import BasicInput from '@/components/inputs/BasicInput.vue'
import BasicSearch from '@/components/inputs/BasicSearch.vue'
import router from '@/router'
import { getEmployeeState } from '@/stores/EmployeeStore'
import { getLeavebalanceState } from '@/stores/Leavebalance'
import { getLeavetypesState } from '@/stores/Leavetype'
import { computed, onMounted, reactive, ref } from 'vue'

defineOptions({
  name: 'LeavebalanceEdit',
})

const props = defineProps({
  //using employee's is
  id: String,
})
const getLeavebalance = getLeavebalanceState()
const getLeavetype = getLeavetypesState()
onMounted(async () => {
  await getLeavebalance.viewLeaveblance(props.id)
  await getLeavetype.getLeavetypes()
})
const leavebalance = computed(() => getLeavebalance.leavebalance)
const employeeLeabebalance = computed(() => leavebalance?.value?.leavebalance)
const showLeavebalance = ref(false)

const addNewLeavebalance = reactive({
  employee_id: props.id,
  leave_type_id: '',
  year: '',
})
function addLeavebalance() {
  console.log(addNewLeavebalance)

  getLeavebalance.storeLeavebalance(addNewLeavebalance)
}
function removeLeavebalance(balanceId) {
  getLeavebalance.removeLeavebalance(id)
  employeeLeabebalance.value = employeeLeabebalance.value.filter((id) => id !== balanceId)
}

function backIndex()
{
  router.push({
    name:'LeavebalanceIndex'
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
    <h5 class="text-xl font-bold p-3">Leave Balance — Employee Detail</h5>
    <div class="rounded border m-2">
      <div class="flex justify-between items-center px-3">
        <h5 class="text-xl font-bold p-3">Employee Information</h5>
        <div>
          <span class="inline-block bg-green-500 rounded-2xl px-1.5 text-center">{{
            leavebalance?.employment_status
          }}</span>
        </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
        <div>
          <p>Employee Code</p>
          <h4 class="font-bold text-xl mt-2">{{ leavebalance?.employee_code }}</h4>
        </div>
        <div>
          <p>Employee Name</p>
          <h4 class="font-bold text-xl mt-2">
            {{ leavebalance?.first_name }} {{ leavebalance?.last_name }}
          </h4>
        </div>
        <div>
          <p>Department</p>
          <h4 class="font-bold text-xl mt-2">{{ leavebalance?.department?.name ?? '-' }}</h4>
        </div>
        <div>
          <p>Year</p>
          <h4 class="font-bold text-xl mt-2">2026</h4>
        </div>
      </div>
      <div>
        <div class="border-b border-b-gray-400 my-2"></div>
        <p class="p-3 cursor-pointer" @click="showLeavebalance = true" v-if="!showLeavebalance">
          + Add New Leave Balance
        </p>
        <p class="p-3 cursor-pointer" @click="showLeavebalance = false" v-else>close</p>
        <div v-if="showLeavebalance">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
            <BasicDropDown
              label="Leave Type"
              :options="getLeavetype.leavetypes"
              v-model="addNewLeavebalance.leave_type_id"
            />
            <BasicInput
              label="Year"
              placeholder="Year"
              type="number"
              v-model="addNewLeavebalance.year"
            />
            <div>
              <BaseButton class="w-full" button-color="success" @click="addLeavebalance"
                >Add</BaseButton
              >
            </div>
          </div>
        </div>
        <div class="m-2 rounded-2xl overflow-x-auto shadow-sm">
          <table class="table-fixed min-w-[750px] w-full">
            <thead class="bg-gray-300 text-center">
              <tr>
                <td class="px-3 py-2">Leave Type</td>
                <td class="px-3 py-2">Allocated Days</td>
                <td class="px-3 py-2">Used Days</td>
                <td class="px-3 py-2">Remaining Days</td>
                <td class="px-3 py-2">Action</td>
              </tr>
            </thead>
            <tbody class="cursor-pointer text-center">
              <tr v-for="lb in employeeLeabebalance" :key="lb.id">
                <td class="px-3 py-2">{{ lb?.leavetype?.name }}</td>
                <td class="px-3 py-2">{{ lb?.allocated_days }}</td>
                <td class="px-3 py-2">{{ lb?.used_days }}</td>
                <td class="px-3 py-2">{{ lb?.remaining_days }}</td>
                <td class="px-3 py-2">
                  <BaseButton button-color="danger" @click="removeLeavebalance(lb.id)"
                    >Remove</BaseButton
                  >
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <BaseButton @click="backIndex">Back</BaseButton>
      </div>
    </div>
  </div>
</template>
