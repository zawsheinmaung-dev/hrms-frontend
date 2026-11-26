<script setup>
import BaseButton from '@/components/button/BaseButton.vue';
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import router from '@/router';
import { getHolidaysState } from '@/stores/Holiday'
import { computed, onMounted } from 'vue'

defineOptions({
  name: 'HolidayView',
})

const props = defineProps({
  id: String,
})
const getHoliday = getHolidaysState()
onMounted(() => {
  getHoliday.viewHoliday(props.id)
})
const holiday = computed(()=>getHoliday.holiday)

function backIndex()
{
    router.push({
        name:'HolidayIndex'
    })
}

function viewHolidayPage()
{
    router.push({
        name:'HolidayEdit',
        params:{
            id:props.id
        }
    })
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
    <div v-else-if="holiday">
      <div class="p-3">
        <h5 class="text-xl font-bold">Holiday Detail</h5>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
          <div>
            <p class="font-bold mb-2">Holiday Name</p>
            <p>{{ holiday.name }}</p>
          </div>
          <div>
            <p class="font-bold mb-2">Holiday Date</p>
            <p>{{ holiday?.description }}</p>
          </div>
          <div>
            <p class="font-bold mb-2">Yearly</p>
            <p>{{ holiday?.is_recurring==true ? 'Yes' :'No' }}</p>
          </div>
          <div>
            <p class="font-bold mb-2">Description</p>
            <p>{{ holiday?.description }}</p>
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
            <BaseButton @click="backIndex">Back</BaseButton>
            <BaseButton button-color="success" @click="viewHolidayPage">Edit</BaseButton>
        </div>
      </div>
    </div>
  </div>
</template>
