<script setup>
defineOptions({
  name: 'BasicCheckbox',
})

defineProps({
  label: {
    type: String,
    default: 'CheckBox',
  },
  workingDays: {
    type: Array,
    default: ()=>[],
  },
  selectedDays:{
    type:Array,
    default:()=>[]
  }
})

const emit = defineEmits(['update:workingDays'])

function checkWorkingDays(event) {
  emit('update:workingDays',event.target.value)
}
</script>

<template>
  <div>
    <label for="inputname" class="block text-gray-800 font-semibold text-sm">{{ label }}</label>
    <div class="flex flex-wrap gap-1 mt-2">
      <div v-for="(workingDay, index) in workingDays" :key="index">
        <label class="p-2 cursor-pointer"
          ><input
            type="checkbox"
            :value="workingDay"
            class="sr-only peer"
            @change="checkWorkingDays"
          /><span
            class="inline-flex justify-center w-20 border p-1 rounded-md peer-hover:bg-green-400 peer-checked:bg-green-600 uppercase"
          >
            {{ workingDay }}
          </span></label
        >
      </div>
    </div>
  </div>
</template>
