<script setup>
import BaseButton from '@/components/button/BaseButton.vue'
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import BasicInput from '@/components/inputs/BasicInput.vue'
import router from '@/router'
import { getHolidaysState } from '@/stores/Holiday'
import { computed, onMounted, reactive, watch } from 'vue'

defineOptions({
  name: 'HolidayEdit',
})

const props = defineProps({
  id: String,
})
const editHolidayForm = reactive({
  name: '',
  holiday_date: '',
  is_recurring: false,
  description: '',
})
const getHoliday = getHolidaysState()
onMounted(() => {
  getHoliday.viewHoliday(props.id)
})
const holiday = computed(() => getHoliday.holiday)

watch(holiday, (newHoliday) => {
  if (!newHoliday) return
  editHolidayForm.name = newHoliday.name
  editHolidayForm.holiday_date = newHoliday.holiday_date
  editHolidayForm.is_recurring = newHoliday.is_recurring
  editHolidayForm.description = newHoliday.description
})

function backIndex() {
  router.push({
    name: 'HolidayIndex',
  })
}

function editHoliday() {
//   getHoliday.updateHoliday(props.id, editHolidayForm)
console.log(editHolidayForm);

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
    <div >
      <h5 class="text-xl font-bold p-3">Holiday Information</h5>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
        <BasicInput
          label="Holiday Name"
          placeholder="Holiday Name"
          v-model="editHolidayForm.name"
        />
        <BasicInput
          label="Holiday Date"
          placeholder="Holiday Date"
          v-model="editHolidayForm.holiday_date"
          type="date"
        />
        <div>
          <label for="" class="block text-gray-800 font-semibold text-sm">Yearly?</label>
          <input type="checkbox" v-model="editHolidayForm.is_recurring" />
        </div>
        <BasicInput
          label="Description"
          placeholder="Description"
          v-model="editHolidayForm.description"
        />
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
        <BaseButton @click="backIndex">Back</BaseButton>
        <BaseButton button-color="success" @click="editHoliday">Edit</BaseButton>
      </div>
    </div>
  </div>
</template>
