<script setup>
import BaseButton from '@/components/button/BaseButton.vue';
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import router from '@/router';
import { getLeavetypesState } from '@/stores/Leavetype'
import { computed, onMounted } from 'vue'

defineOptions({
  name: 'LeavetypeView',
})

const props = defineProps({
  id: String,
})
const getLeaveType = getLeavetypesState()
onMounted(() => {
  getLeaveType.viewLeavetype(props.id)
})
const leavetype = computed(() => getLeaveType.leavetype)

function backIndex()
{
    router.push({
        name:'LeavetypeIndex'
    })
}

function editLeavetypePage()
{
    router.push({
        name:'LeavetypeEdit',
        params:{
            id:props.id
        }
    })
}

</script>
<template>
  <div>
    <div v-if="getLeaveType.loading">
      <BasicLoading />
    </div>
    <div v-else-if="getLeaveType.errors">
      <BaseError :errors="getLeaveType.errors" />
    </div>
    <div>
      <h5 class="text-xl font-bold p-3">Leavetype Information</h5>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
         <div>
            <p class="font-bold mb-2">Name</p>
            <p>{{ leavetype?.name ?? '-' }}</p>
          </div>
         <div>
            <p class="font-bold mb-2">Allowed Per Year</p>
            <p>{{ leavetype?.days_allowed_per_year ?? '-' }}</p>
          </div>
          <div>
            <p class="font-bold mb-2">Paid Leave?</p>
            <p>{{ leavetype?.is_paid ==true ? 'Yes' :'No' }}</p>
          </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
        <BaseButton @click="backIndex">Back</BaseButton>
        <BaseButton button-color="success" @click="editLeavetypePage">Edit</BaseButton>
      </div>
    </div>
  </div>
</template>
