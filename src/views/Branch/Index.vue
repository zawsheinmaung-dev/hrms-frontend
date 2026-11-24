<script setup>
import BaseButton from '@/components/button/BaseButton.vue'
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import BranchTable from '@/components/table/BranchTable.vue'
import router from '@/router'
import { getBranchesState } from '@/stores/Branche'
import { onMounted } from 'vue'

defineOptions({
  name: 'BranchIndex',
})
const getAllBranches = getBranchesState()
onMounted(async () => {
  await getAllBranches.getBranches()
})

function createBranch()
{
  router.push({
    name:'BranchCreate'
  })
}
</script>
<template>
  <div>
    <div v-if="getAllBranches.loading"><BasicLoading /></div>
    <div v-else-if="Object.keys(getAllBranches.errors ?? {}).length"><BaseError :errors="getAllBranches?.errors" /></div>
    <div v-else-if="getAllBranches?.branches">
      <div class="flex justify-between items-center p-3">
        <div>filter</div>
        <div>
          <BaseButton button-color="success" @click="createBranch">+ Add New Branch</BaseButton>
        </div>
      </div>
      <BranchTable :branches="getAllBranches.branches" />
    </div>
  </div>
</template>
