<script setup>
import BaseButton from '@/components/button/BaseButton.vue';
import BaseError from '@/components/common/BaseError.vue'
import BasicLoading from '@/components/common/BasicLoading.vue'
import BasicDropDown from '@/components/inputs/BasicDropDown.vue';
import BasicInput from '@/components/inputs/BasicInput.vue';
import router from '@/router';
import { getSalaryItemState } from '@/stores/Salary/Item'
import { getSalaryStructureState } from '@/stores/Salary/Structure';
import { computed, onMounted, reactive, watch } from 'vue'

defineOptions({
  name: 'ItemEdit',
})

const props = defineProps({
  id: String,
})
const getItem = getSalaryItemState()
const getStructure=getSalaryStructureState()

onMounted(async () => {
  await getItem.viewItems(props.id)
  await getStructure.getSalaryStructures()
})
const item = computed(() => getItem.salarytiem)

const editItemForm = reactive({
  salary_structure_id: '',
  name: '',
  calculation_type: '',
  type: '',
  amount: '',
})
const type = [{ name: 'income' }, { name: 'deduction' }]
const calcu_type = [{ name: 'percentage' }, { name: 'fixed' }]

watch(item,(newItem)=>{
    if(!newItem) return
    editItemForm.salary_structure_id=newItem.salary_structure_id
    editItemForm.name=newItem.name
    editItemForm.calculation_type=newItem.calculation_type
    editItemForm.type=newItem.type
    editItemForm.amount=newItem.amount
})

function backIndex()
{
    router.push({
        name:'ItemIndex'
    })
}

function updateItem()
{
    getItem.updateItem(props.id,editItemForm)
}
</script>
<template>
  <div>
    <div v-if="getItem.loading">
      <BasicLoading />
    </div>
    <div v-else-if="getItem.errors">
      <BaseError :errors="getItem.errors" />
    </div>
    <div>
      <h2 class="text-2xl font-bold p-3">Salary Sctucture Edit</h2>
      <div>
        <h5 class="text-xl font-bold p-3">Sctucture Information</h5>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
            <BasicDropDown label="Structure Name" :options="getStructure.salarystructures" v-model="editItemForm.salary_structure_id"/>
            <BasicInput label="Structure Name" placeholder="Structure Name" v-model="editItemForm.name"/>
            <BasicDropDown label="Type" :options="type" v-model="editItemForm.type"/>
            <BasicDropDown label="Calculate Type" :options="calcu_type" v-model="editItemForm.calculation_type"/>
            <BasicInput label="Amount" type="number" v-model="editItemForm.amount"/>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
            <BaseButton @click="backIndex">Back</BaseButton>
            <BaseButton button-color="success" @click="updateItem">Update</BaseButton>
        </div>
      </div>
    </div>
  </div>
</template>
