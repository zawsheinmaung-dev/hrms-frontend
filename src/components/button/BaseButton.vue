<script setup>
defineOptions({
  name: 'BaseButton',
})

defineProps({
  buttonColor: {
    type: String,
    default: 'primary',
  },
  type: {
    type: String,
    default: 'button',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['click'])
</script>

<template>
  <button
    :type="type"
    :disabled="disabled"
    :class="[
      'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
      'focus:outline-none focus:ring-4 cursor-pointer',
      'disabled:opacity-50 disabled:cursor-not-allowed',
      buttonColor === 'primary'
        ? 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-300'
        : '',
      buttonColor === 'success'
        ? 'bg-green-600 text-white hover:bg-green-700 focus:ring-green-300'
        : '',
      buttonColor === 'danger' ? 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-300' : '',
      buttonColor === 'secondary'
        ? 'bg-gray-200 text-gray-900 hover:bg-gray-300 focus:ring-gray-300'
        : '',
    ]"
    @click="emit('click')"
  >
    <slot />
  </button>
</template>
