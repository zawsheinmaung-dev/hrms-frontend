<script setup>
import BaseButton from '@/components/button/BaseButton.vue'
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import router from '@/router'
import { getBranchesState } from '@/stores/Branche'
import { computed, onMounted } from 'vue'

defineOptions({
  name: 'BranchView',
})

const props = defineProps({
  id: String,
})

const getBranch = getBranchesState()
onMounted(async () => {
  await getBranch.viewBranch(props.id)
})
const branch = computed(() => getBranch.branche)

function backIndex()
{
    router.push({
        name:'BranchIndex'
    })
}

function editBranch()
{
    router.push({
        name:'BranchEdit',
        params:{
            id:branch.value.id
        }
    })

}
</script>
<template>
  <div class="w-full p-2 bg-gray-300">
    <div v-if="getBranch.loading"><BasicLoading /></div>
    <div v-else-if="Object.keys(getBranch.errors ?? {}).length">
      <BaseError :errors="getBranch.errors" />
    </div>
    <div v-else-if="branch">
      <div>
        <div class="flex justify-between items-center my-4">
          <h5 class="text-xl font-bold">Branch Detail</h5>
          <div>
            <span class="inline-block bg-gray-500 rounded-2xl px-1.5 text-center">{{
              branch?.code ?? 'code not have'
            }}</span>
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
          <div>
            <h5 class="font-bold mb-2">Branch Code</h5>
            <p>{{ branch?.code ?? '-' }}</p>
          </div>
          <div>
            <h5 class="font-bold mb-2">Branch Name</h5>
            <p>{{ branch?.name ?? '-' }}</p>
          </div>
          <div>
            <h5 class="font-bold mb-2">Branch Manager</h5>
            <p>
              {{
                branch?.branch_manager
                  ? `${branch.branch_manager.first_name} ${branch.branch_manager.last_name}`
                  : 'Not Set Manager'
              }}
            </p>
          </div>
          <div>
            <h5 class="font-bold mb-2">Employee Count</h5>
            <p>{{ branch?.employees_count ?? '-' }}</p>
          </div>
          <div>
            <h5 class="font-bold mb-2">Department Count</h5>
            <p>{{ branch?.departments_count ?? '-' }}</p>
          </div>
          <div>
            <h5 class="font-bold mb-2">Address</h5>
            <p>{{ branch?.address ?? '-' }}</p>
          </div>
          <div>
            <h5 class="font-bold mb-2">Phone</h5>
            <p>{{ branch?.phone ?? '-' }}</p>
          </div>
        </div>
        <div class="border-b border-b-gray-400 my-2"></div>
        <div>
          <h5 class="font-bold mb-2">Departments</h5>
          <div
            v-for="department in branch?.departments"
            :key="department.id"
            class="flex justify-between p-3 border border-amber-50 rounded-2xl items-center"
          >
            <p class="font-bold">{{ department.name }}</p>
            <BaseButton button-color="success">View</BaseButton>
          </div>
        </div>
        <div class="text-gray-500 p-3" v-if="!branch?.departments?.length">
          No Departments Found
        </div>
      </div>
      <div class="border-b border-b-gray-400 my-2"></div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
        <BaseButton @click="backIndex">Back</BaseButton>
        <BaseButton button-color="success" @click="editBranch">Edit</BaseButton>
      </div>
    </div>
  </div>
</template>
