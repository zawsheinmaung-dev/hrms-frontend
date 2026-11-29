<script setup>
import BaseButton from '@/components/button/BaseButton.vue'
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import BasicInput from '@/components/inputs/BasicInput.vue'
import router from '@/router'
import { getLeavetypesState } from '@/stores/Leavetype'
import { computed, onMounted, reactive, watch } from 'vue'

defineOptions({
  name: 'LeavetypeEdit',
})
const props = defineProps({
  id: String,
})
const getLevetype = getLeavetypesState()
onMounted(() => {
  getLevetype.viewLeavetype(props.id)
})
const leavetype = computed(() => getLevetype.leavetype)

const editLeavetypeForm = reactive({
  name: '',
  days_allowed_per_year: '',
  is_paid: '',
})

watch(leavetype, (newLeaveType) => {
  if (!newLeaveType) return
  editLeavetypeForm.name = newLeaveType.name
  editLeavetypeForm.days_allowed_per_year = newLeaveType.days_allowed_per_year
  editLeavetypeForm.is_paid = newLeaveType.is_paid
})

function backIndex() {
  router.push({
    name: 'LeavetypeIndex',
  })
}

function updateLeavetype() {
  getLevetype.updateLeavetype(props.id,editLeavetypeForm)
}
</script>
<template>
  <div>
    <div v-if="getLevetype.loading">
      <BasicLoading />
    </div>
    <div v-else-if="getLevetype.errors">
      <BaseError :errors="getLevetype.errors" />
    </div>
    <div>
      <h5 class="text-xl font-bold p-3">Leavetype Information</h5>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
        <BasicInput
          label="Leavetype Name"
          placeholder="Leavetype Name"
          v-model="editLeavetypeForm.name"
        />
        <BasicInput
          label="Allowed per yesr"
          placeholder="Allowed per yesr"
          v-model="editLeavetypeForm.days_allowed_per_year"
        />
        <div>
          <label>Paid Leave?</label>
          <input type="checkbox" v-model="editLeavetypeForm.is_paid" />
        </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
        <BaseButton @click="backIndex">Back</BaseButton>
        <BaseButton @click="updateLeavetype" button-color="success">Update</BaseButton>
      </div>
    </div>
  </div>
</template>
