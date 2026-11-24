<script setup>
import BaseButton from '@/components/button/BaseButton.vue';
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import router from '@/router';
import { getPositionsState } from '@/stores/Position'
import { computed, onMounted } from 'vue'

defineOptions({
  name: 'PositionView',
})

const props = defineProps({
  id: String,
})

const getPositionState = getPositionsState()
onMounted(() => {
  getPositionState.viewPosition(props.id)
})
const position = computed(() => getPositionState.position)

function backIndex()
{
    router.push({
        name:'PositionIndex'
    })
}

function editPosition(id)
{
    router.push({
        name:'PositionEdit',
        params:{
            id:id
        }
    })
}
</script>
<template>
  <div>
    <div v-if="getPositionState.loading"><BasicLoading /></div>
    <div v-else-if="Object.keys(getPositionState.errors ?? {}).length">
      <BaseError :errors="getPositionState.errors" />
    </div>
    <div v-else-if="getPositionState.position">
      <div class="p-3">
        <h5 class="text-xl font-bold">Position Detail</h5>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
          <div>
            <p class="font-bold mb-2">Position Title</p>
            <p>{{ position.title }}</p>
          </div>
          <div>
            <p class="font-bold mb-2">Position Leve</p>
            <p>{{ position.level }}</p>
          </div>
          <div>
            <p class="font-bold mb-2">Employee Count</p>
            <p>{{ position?.employees_count ?? 0 }}</p>
          </div>
          <div>
            <p class="font-bold mb-2">Description</p>
            <p>{{ position.description ?? '-' }}</p>
          </div>
        </div>
        <div class="border-b border-b-gray-400 my-2"></div>
        <div class="p-3">
          <h5 class="text-xl font-bold">Employees</h5>
          <div class="m-2 rounded-2xl overflow-x-auto shadow-sm">
            <table class="table-fixed min-w-[750px] w-full">
              <thead class="bg-gray-300 text-center">
                <tr>
                  <td class="px-3 py-2">Employee Code</td>
                  <td class="px-3 py-2">Full Name</td>
                  <td class="px-3 py-2">Branch</td>
                  <td class="px-3 py-2">Department</td>
                  <td class="px-3 py-2">Join Date</td>
                </tr>
              </thead>
              <tbody class="cursor-pointer text-center">
                <tr v-for="employee in position?.employees" :key="employee.id">
                  <td class="px-3 py-2">{{ employee?.employee_code }}</td>
                  <td class="px-3 py-2">{{ employee?.first_name }} {{ employee?.last_name }}</td>
                  <td class="px-3 py-2">{{ employee?.branch?.name ?? '-' }}</td>
                  <td class="px-3 py-2">{{ employee?.department?.name ?? '-' }}</td>
                  <td class="px-3 py-2">{{ employee?.join_date }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="border-b border-b-gray-400 my-2"></div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
            <BaseButton>Back</BaseButton>
            <BaseButton button-color="success" @click="editPosition(position.id)">Edit</BaseButton>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
