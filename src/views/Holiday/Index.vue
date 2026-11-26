<script setup>
import BaseButton from '@/components/button/BaseButton.vue'
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import router from '@/router'
import { getHolidaysState } from '@/stores/Holiday'
import { onMounted } from 'vue'

defineOptions({
  name: 'HolidayIndex',
})

const getHoliday = getHolidaysState()
onMounted(() => {
  getHoliday.getHolidays()
})

function createHolidayPage()
{
    router.push({
        name:'HolidayCreate'
    })
}

function viewHolidayPage(id)
{
    router.push({
        name:'HolidayView',
        params:{
            id:id
        }
    })
}

function deleteHoliday(id)
{

}
</script>
<template>
  <div>
    <div v-if="getHoliday.loading">
      <BasicLoading />
    </div>
    <div v-else-if="getHoliday.errors">
      <BaseError :errors="getHoliday.errors" />
    </div>
    <div v-else-if="getHoliday.holidays">
      <div class="flex justify-between items-center p-3">
        <div>Filter</div>
        <BaseButton button-color="success" @click="createHolidayPage"
          >+ <span class="hidden md:inline">Add New Holiday</span></BaseButton
        >
      </div>
      <div class="m-2 rounded-2xl overflow-x-auto shadow-sm">
        <table class="table-fixed min-w-[750px] w-full">
          <thead class="bg-gray-300 text-center">
            <tr>
              <td class="px-3 py-2">Name</td>
              <td class="px-3 py-2">Date</td>
              <td class="px-3 py-2">Every Years</td>
              <td class="px-3 py-2">Action</td>
            </tr>
          </thead>
          <tbody class="cursor-pointer text-center">
            <tr v-for="holiday in getHoliday.holidays" :key="holiday.id">
                <td class="px-3 py-2">{{ holiday?.name}}</td>
                <td class="px-3 py-2">{{ holiday?.holiday_date}}</td>
                <td class="px-3 py-2">{{ holiday?.is_recurring===true ? 'Yes' :'No'}}</td>
                <td class="px-3 py-2">
                    <BaseButton class="me-1" @click="viewHolidayPage(holiday.id)">View</BaseButton>
                    <BaseButton button-color="danger">Delete</BaseButton>
                </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
