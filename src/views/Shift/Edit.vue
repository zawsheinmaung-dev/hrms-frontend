<script setup>
import BaseButton from '@/components/button/BaseButton.vue'
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import BasicInput from '@/components/inputs/BasicInput.vue'
import router from '@/router'
import { getShiftsState } from '@/stores/Shift'
import { computed, onMounted, reactive, watch } from 'vue'

defineOptions({
  name: 'ShiftEdit',
})
const props = defineProps({
  id: String,
})
const getShiftState = getShiftsState()
onMounted(() => {
  getShiftState.viewShift(props.id)
})

const editShiftForm = reactive({
  name: '',
  start_time: '',
  end_time: '',
  grace_minutes: '',
  break_minutes: '',
  working_days: [],
})
const shift = computed(() => getShiftState.shift)
watch(shift, (newShift) => {
  if (!newShift) return
  editShiftForm.name = newShift.name
  editShiftForm.start_time = newShift.start_time
  editShiftForm.end_time = newShift.end_time
  editShiftForm.grace_minutes = newShift.grace_minutes
  editShiftForm.break_minutes = newShift.break_minutes
  editShiftForm.working_days = newShift.working_days
})

function backIndex() 
{
    router.push({
        name:'ShiftIndex'
    })
}

function updateShift() 
{
  getShiftState.updateShift(props.id,editShiftForm)    
}

</script>
<template>
  <div>
    <div v-if="getShiftState.loading"><BasicLoading /></div>
    <div v-else-if="Object.keys(getShiftState.errors ?? {}).length">
      <BaseError :errors="getShiftState.errors" />
    </div>
    <div v-else-if="shift">
      <h5 class="text-xl font-bold">Shift Detail</h5>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
        <BasicInput label="Shift Name" v-model="editShiftForm.name" />
        <BasicInput label="Start Time" v-model="editShiftForm.start_time" type="time" />
        <BasicInput label="End Time" v-model="editShiftForm.end_time" type="time" />
        <BasicInput label="Grace Minutes" v-model="editShiftForm.grace_minutes" type="number" />
        <BasicInput label="Brake Minutes" v-model="editShiftForm.break_minutes" type="number" />
        <div>
          <label for="inputname" class="block text-gray-800 font-semibold text-sm"
            >Working Days</label
          >
          <div class="flex flex-wrap gap-1 mt-2">
            <div v-for="(workingDay, index) in getShiftState?.workingDays" :key="index">
              <label class="p-2 cursor-pointer"
                ><input
                  type="checkbox"
                  :value="workingDay"
                  class="sr-only peer"
                  v-model="editShiftForm.working_days"
                /><span
                  class="inline-flex justify-center w-20 border p-1 rounded-md peer-hover:bg-green-400 peer-checked:bg-green-600 uppercase"
                >
                  {{ workingDay }}
                </span></label
              >
            </div>
          </div>
        </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
        <BaseButton @click="backIndex">Back</BaseButton>
        <BaseButton button-color="success" @click="updateShift">Update</BaseButton>
      </div>
    </div>
  </div>
</template>
