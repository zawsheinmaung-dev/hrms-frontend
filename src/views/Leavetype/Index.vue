<script setup>
import BaseButton from '@/components/button/BaseButton.vue'
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import router from '@/router'
import { getLeavetypesState } from '@/stores/Leavetype'
import { computed, onMounted } from 'vue'

defineOptions({
  name: 'LeavetypeIndex',
})

const getLeaves = getLeavetypesState()
onMounted(() => {
  getLeaves.getLeavetypes()
})
const leavetypes = computed(() => getLeaves.leavetypes)

function createLeavetypePage()
{
    router.push({
        name:'LeavetypeCreate'
    })
}

function viewLeaveTypePage(id)
{
  router.push({
    name:'LeavetypeView',
    params:{
      id:id
    }
  })
}

function deleteLeavetype(id)
{

}
</script>
<template>
  <div>
    <div v-if="getLeaves.loading">
      <BasicLoading />
    </div>
    <div v-else-if="getLeaves.errors">
      <BaseError :errors="getLeaves.errors" />
    </div>
    <div>
      <div class="flex justify-between items-center p-3">
        <div>Filter</div>
        <BaseButton button-color="success" @click="createLeavetypePage"
          >+ <span class="hidden md:inline">Add New Leavetype</span></BaseButton
        >
      </div>
      <div class="border-b border-b-gray-400 my-2"></div>

      <div class="m-2 rounded-2xl overflow-x-auto shadow-sm">
        <table class="table-fixed min-w-[750px] w-full">
          <thead class="bg-gray-300 text-center">
            <tr>
              <td class="px-3 py-2">Name</td>
              <td class="px-3 py-2">Days Par Year</td>
              <td class="px-3 py-2">Paid Leave</td>
              <td class="px-3 py-2">Action</td>
            </tr>
          </thead>
          <tbody class="cursor-pointer text-center">
            <tr v-for="leavetype in leavetypes" :key="leavetype.id">
              <td class="px-3 py-2">{{ leavetype?.name }}</td>
              <td class="px-3 py-2">{{ leavetype?.days_allowed_per_year }}</td>
              <td class="px-3 py-2">{{ leavetype?.is_paid == true ? 'Yes' : 'No' }}</td>
              <td class="px-3 py-2">
                <BaseButton class="me-1" @click="viewLeaveTypePage(leavetype.id)">View</BaseButton>
                <BaseButton button-color="danger">Delete</BaseButton>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
