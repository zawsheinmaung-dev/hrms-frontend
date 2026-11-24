<script setup>
defineOptions({
  name: 'BasicDropDown',
})

defineProps({
  label: String,
  modelValue: [String,Number],
  options:{
    type:Array,
    default:()=>[]
  }
})
const emit =defineEmits(['update:modelValue'])
function updateModelValue(event)
{
  emit('update:modelValue',event.target.value)
}
</script>
<template>
  <div>
    <div>
      <label class="block text-gray-800 font-semibold text-sm">
        {{ label }} 
      </label>
      <div class="mt-2 w-full text-gray-500">
        <div class="flex items-center 2">
          <select
            :value="modelValue ?? ''"
            @input="updateModelValue($event)"
            class="block w-full rounded-md py-2 px-2 ring-1 ring-inset ring-gray-400 focus:text-gray-800"
          >
            <option value="" disabled>Select {{ label }}</option>
            <option v-for="option in options" :key="option.id" :value="option.id">{{option.name ?? option.title ?? option}} </option>
          </select>
        </div>
      </div>
    </div>
  </div>
</template>
