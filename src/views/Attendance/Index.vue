<script setup>
import BaseButton from '@/components/button/BaseButton.vue'
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import BasicInput from '@/components/inputs/BasicInput.vue'
import { getAttendancesState } from '@/stores/Attendance'
import { computed, onMounted, ref } from 'vue'

defineOptions({
  name: 'AttendanceIndex',
})
const getAttendances = getAttendancesState()
onMounted(() => {
  getAttendances.getAttendances()
})
const attendances = computed(() => getAttendances.attendances)
const checkIn=ref(new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',hour12:false}))
const checkOut=ref(new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',hour12:false}))

function attendanceCheckIn()
{
    getAttendances.checkIn()
}

function attendanceCheckOut()
{
    getAttendances.checkOut()
}

function viewAttendance(id)
{

}
</script>
<template>
  <div>
    <div>
      <div v-if="getAttendances.loading">
        <BasicLoading />
      </div>
      <div v-else-if="getAttendances.errors">
        <BaseError :errors="getAttendances.errors" />
      </div>
      <div class="p-3">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
            <div>
                <BasicInput label="Check In" type="time" v-model="checkIn"/>
                <BaseButton class="w-full mt-3" @click="attendanceCheckIn">Check In</BaseButton>
            </div>
            <div>
                <BasicInput label="Check Out" type="time" v-model="checkOut"/>
                <BaseButton class="w-full mt-3" @click="attendanceCheckOut">Check Out</BaseButton>
            </div>
        </div>
      <div class="border-b border-b-gray-400 my-2"></div>
        <div class="m-2 rounded-2xl overflow-x-auto shadow-sm">
          <table class="table-fixed min-w-[750px] w-full">
            <thead class="bg-gray-300 text-center">
              <tr>
                <td class="px-3 py-2">Employee Name</td>
                <td class="px-3 py-2">Attendance Date</td>
                <td class="px-3 py-2">Check In</td>
                <td class="px-3 py-2">Check Out</td>
                <td class="px-3 py-2">Status</td>
                <td class="px-3 py-2">Action</td>
              </tr>
            </thead>
            <tbody class="cursor-pointer text-center">
              <tr v-for="attendance in attendances" :key="attendance.id">
                <td class="px-3 py-2">
                  {{ attendance?.employee?.first_name }} {{ attendance?.employee?.last_name }}
                </td>
                <td class="px-3 py-2">{{ attendance?.attendance_date }}</td>
                <td class="px-3 py-2">{{ attendance?.check_in ?? '-' }}</td>
                <td class="px-3 py-2">{{ attendance?.check_out ?? '-' }}</td>
                <td class="px-3 py-2">{{ attendance?.status ?? '-' }}</td>
                <td class="px-3 py-2">
                  <BaseButton @click="viewAttendance(attendance.id)">View Details</BaseButton>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>
