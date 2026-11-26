<script setup>
import BaseButton from '@/components/button/BaseButton.vue'
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import router from '@/router'
import { getShiftsState } from '@/stores/Shift'
import { computed, onMounted } from 'vue'

defineOptions({
  name: 'ShiftView',
})

const props = defineProps({
  id: String,
})

const getShiftState = getShiftsState()
onMounted(() => {
  getShiftState.viewShift(props.id)
})
const shift = computed(() => getShiftState.shift)

function backIndex()
{
    router.push({
        name:'ShiftIndex'
    })
}

function editShift()
{
    router.push({
        name:'ShiftEdit',
        params:{
            id:props.id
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
    <div v-else-if="shift">
      <div class="p-3">
        <h5 class="text-xl font-bold">Shift Detail</h5>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
          <div>
            <p class="font-bold mb-2">Shift Name</p>
            <p>{{ shift?.name }}</p>
          </div>
          <div>
            <p class="font-bold mb-2">Start Time</p>
            <p>{{ shift?.start_time }}</p>
          </div>
          <div>
            <p class="font-bold mb-2">End Time</p>
            <p>{{ shift?.end_time }}</p>
          </div>
          <div>
            <p class="font-bold mb-2">Grace Minutes</p>
            <p>{{ shift?.grace_minutes }}</p>
          </div>
          <div>
            <p class="font-bold mb-2">Break Minutes</p>
            <p>{{ shift?.break_minutes }}</p>
          </div>
          <div>
            <p class="font-bold mb-2">‌Assign Employee Count</p>
            <p>{{ shift?.shift_assignments_count }}</p>
          </div>
        </div>
        <div class="border-b border-b-gray-400 my-2"></div>
        <h3 class="p-3 text-xl font-bold">Employees</h3>
        <div class="m-2 rounded-2xl overflow-hidden shadow-sm">
          <table class="table-fixed w-full">
            <thead class="bg-gray-300 text-center">
              <tr>
                <td class="px-3 py-2">Employee Code</td>
                <td class="px-3 py-2">Full Name</td>
                <td class="px-3 py-2">Position</td>
                <td class="px-3 py-2">Action</td>
              </tr>
            </thead>
            <tbody class="cursor-pointer text-center">
              <tr v-for="assign in shift?.shift_assignments" :key="assign.id">
                <td class="px-3 py-2">{{ assign?.employee?.employee_code }}</td>
                <td class="px-3 py-2">
                  {{ assign?.employee?.first_name }} {{ assign?.employee?.last_name }}
                </td>
                <td class="px-3 py-2">{{ assign?.employee?.position?.title ?? '-' }}</td>
                <td class="px-3 py-2">
                  <BaseButton class="me-1"
                    ><span class="text-xl text-center inline md:hidden">👁️</span
                    ><span class="hidden md:inline">View</span></BaseButton
                  >
                  <BaseButton button-color="danger"
                    ><span class="text-xl text-center inline md:hidden">x</span
                    ><span class="hidden md:inline">Remove</span></BaseButton
                  >
                </td>
              </tr>
              <div v-if="!shift.shift_assignments?.length">
                <span class="text-red-700">No Employees Found</span>
              </div>
            </tbody>
          </table>
        </div>
        <div class="border-b border-b-gray-400 my-2"></div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
          <BaseButton @click="backIndex">Back</BaseButton>
          <BaseButton button-color="success" @click="editShift">Edit</BaseButton>
        </div>
      </div>
    </div>
  </div>
</template>
