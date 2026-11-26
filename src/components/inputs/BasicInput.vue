<script setup>
defineOptions({
  name: 'BasicInput',
})

defineProps({
  label: String,
  placeholder:{
    type:String,
    default:'Enter'
  },
  modelValue:{
    type:[String,Number],
    default:'String'
  },
  type:{
    type:String,
    default:'text'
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
    <label for="inputname" class="block text-gray-800 font-semibold text-sm">{{ label }}</label>
    <div class="mt-2">
      <input
        :type="type"
        :value="modelValue"
        :placeholder="placeholder"
        @input="updateModelValue($event)"
        name="inputname"
        autocomplete="off"
        class="block w-full rounded-md py-2 px-2 ring-1 ring-inset ring-gray-400 focus:text-gray-800"
      />
    </div>
  </div>
</template>
