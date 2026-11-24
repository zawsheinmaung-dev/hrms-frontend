<script setup>
import router from '@/router/index.js'
import BaseButton from '../button/BaseButton.vue'
import { getBranchesState } from '@/stores/Branche.js';
import { ref } from 'vue';

defineOptions({
  name: 'BranchTable',
})
const props = defineProps({
  branches: {
    type: Array,
    default: () => [],
  },
})

const getBranchState =getBranchesState()
const allBranches =ref(props.branches)
function viewBranch(branch) {
  router.push({
    name: 'BranchView',
    params: { id: branch.id },
  })
}

async function deleteBranch(id)
{
  if(!confirm('Are U Sure delete Branch/?')) return
  await getBranchState.deleteBranch(id)
  allBranches.value =allBranches.value.filter(bch=>bch.id !==id)
}
</script>
<template>
  <div class="m-2 rounded-2xl overflow-hidden shadow-sm">
    <table class="table-fixed w-full">
      <thead class="bg-gray-300 text-center">
        <tr>
          <td class="px-3 py-2">Branch Code</td>
          <td class="px-3 py-2">Branch Name</td>
          <td class="px-3 py-2">Branch Manager</td>
          <td class="px-3 py-2">Branch Address</td>
          <td class="px-3 py-2">Department Count</td>
          <td class="px-3 py-2">Employee Count</td>
          <td class="px-3 py-2">Action</td>
        </tr>
      </thead>
      <tbody class="cursor-pointer text-center">
        <tr v-for="branch in allBranches" :key="branch.id">
          <td class="px-3 py-2">{{ branch?.code ?? '-' }}</td>
          <td class="px-3 py-2">{{ branch?.name }}</td>
          <td class="px-3 py-2">{{
                branch?.branch_manager
                  ? `${branch.branch_manager.first_name} ${branch.branch_manager.last_name}`
                  : 'Not Set Manager'
              }}</td>
          <td class="px-3 py-2">{{ branch?.address }}</td>
          <td class="px-3 py-2">{{ branch?.departments_count ?? '0' }}</td>
          <td class="px-3 py-2">{{ branch?.employees_count ?? '0' }}</td>
          <td class="py-2">
            <BaseButton button-color="success" class="me-1" @click="viewBranch(branch)"
              >View</BaseButton
            >
            <BaseButton button-color="danger" @click="deleteBranch(branch.id)">Delete</BaseButton>
          </td>
        </tr>
        <tr v-if="branches?.length === 0" class="py-3">
          <td><span class="text-red-400">Branches Not Found</span></td>
        </tr>
        <tr>
          <td class="py-3">
            <span>Branches</span>
            <span class="inline-flex ms-2 bg-amber-300 rounded-2xl px-1.5 text-sm">{{
              branches?.length
            }}</span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
