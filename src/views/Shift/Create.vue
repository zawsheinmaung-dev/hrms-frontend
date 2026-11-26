<script setup>
import BaseButton from '@/components/button/BaseButton.vue'
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import BasicCheckbox from '@/components/inputs/BasicCheckbox.vue'
import BasicInput from '@/components/inputs/BasicInput.vue'
import router from '@/router'
import { getShiftsState } from '@/stores/Shift'
import { onMounted, reactive } from 'vue'

defineOptions({
  name: 'ShiftCreate',
})

const getShiftState = getShiftsState()
onMounted(() => {
  getShiftState.getShifts()
})
const createhift = reactive({
  name: '',
  start_time: '',
  end_time: '',
  grace_minutes: '',
  break_minutes: '',
  working_days: [],
})

function backIndex() 
{
  router.push({
    name:'ShiftIndex'
  })
}

function createNewShift() {
  getShiftState.storeShift(createhift)
}


</script>
<template>
  <div>
    <div v-if="getShiftState.loading"><BasicLoading /></div>
    <div v-else-if="Object.keys(getShiftState.errors ?? {}).length">
      <BaseError :errors="getShiftState.errors" />
    </div>
    <div>
      <h2 class="text-2xl font-bold p-3">Shift Create</h2>
      <div>
        <h5 class="text-xl font-bold p-3">Shift Information</h5>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
          <BasicInput label="Shift Name" placeholder="Shift Name" v-model="createhift.name" />
          <BasicInput
            label="Start Time"
            placeholder="Start Time"
            type="time"
            v-model="createhift.start_time"
          />
          <BasicInput
            label="End Time"
            placeholder="End Time"
            type="time"
            v-model="createhift.end_time"
          />
          <BasicInput
            label="Grace Minutes"
            placeholder="Grace Minutes"
            type="number"
            v-model="createhift.grace_minutes"
          />
          <BasicInput
            label="Brake Minutes"
            placeholder="Brake Minutes"
            type="number"
            v-model="createhift.break_minutes"
          />
          <div>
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
                      v-model="createhift.working_days"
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
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
        <BaseButton @click="backIndex">Back</BaseButton>
        <BaseButton button-color="success" @click="createNewShift">Create</BaseButton>
        </div>
      </div>
    </div>
  </div>
</template>
