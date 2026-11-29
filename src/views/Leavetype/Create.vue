<script setup>
import BaseButton from '@/components/button/BaseButton.vue';
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import BasicInput from '@/components/inputs/BasicInput.vue';
import router from '@/router';
import { getLeavetypesState } from '@/stores/Leavetype'
import { reactive } from 'vue';

defineOptions({
  name: 'LeavetypeCreate',
})
const getLeavetype = getLeavetypesState()

const createLeavetypeForm=reactive({
    name:'',
    days_allowed_per_year:'',
    is_paid:''
})

function backIndex()
{
    router.push({
        name:'LeavetypeIndex'
    })
}

function createLeavetype()
{
    getLeavetype.storeLeavetype(createLeavetypeForm)    
}
</script>
<template>
  <div>
    <div v-if="getLeavetype.loading">
      <BasicLoading />
    </div>
    <div v-else-if="getLeavetype.errors">
      <BaseError :errors="getLeavetype.errors" />
    </div>
    <div>
      <h2 class="text-2xl font-bold p-3">Leavetype Create</h2>
      <div>
        <h5 class="text-xl font-bold p-3">Leavetype Information</h5>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
            <BasicInput label="Leavetype Name" placeholder="Leavetype name" v-model="createLeavetypeForm.name"/>
            <BasicInput label="Day Allowed per Year" placeholder="Day Allowed per Year" v-model="createLeavetypeForm.days_allowed_per_year" type="number"/>
            
            <div>
                <label >Paid Leave?</label>
                <input type="checkbox" v-model="createLeavetypeForm.is_paid">
            </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
            <BaseButton @click="backIndex">Back</BaseButton>
            <BaseButton button-color="success" @click="createLeavetype">Create</BaseButton>
        </div>
      </div>
    </div>
  </div>
</template>
