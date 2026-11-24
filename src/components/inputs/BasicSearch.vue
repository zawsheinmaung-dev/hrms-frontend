<script setup>
import { ref } from 'vue'

defineOptions({
  name: 'BasicSearch',
})

const props = defineProps({
  label: {
    type: String,
  },
  placeholder: {
    type: String,
    default: 'Searh',
  },
  employees: {
    type: Array,
    default: [],
  },
  selectedEmployee: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['search', 'select'])
const searchText = ref(
  props.selectedEmployee
    ? `${props?.selectedEmployee?.first_name} ${props?.selectedEmployee.last_name}`
    : '',
)
const showDropdown = ref(false)

function search(event) {
  searchText.value = event.target.value
  if (!event.target.value.length) {
    showDropdown.value = false
    return
  }
  showDropdown.value = true
  emit('search', searchText.value)
}

function selected(employee) {
  showDropdown.value = false
  searchText.value = `${employee.first_name} ${employee.last_name}`
  emit('select', employee)
}
</script>

<template>
  <div class="relative">
    <label class="block text-gray-800 font-semibold text-sm">
      {{ label }}
    </label>
    <div
      class="flex items-center border ring-1 ring-inset ring-gray-400 focus:text-gray-800 transition duration-300 pr-3 gap-2 bg-white border-gray-500/30 rounded-md overflow-hidden mt-2"
    >
      <input
        type="text"
        :value="searchText"
        @input="search"
        :placeholder="placeholder"
        class="w-full py-1.5 px-2 outline-none placeholder-gray-500 text-sm"
      />
      <svg
        xmlns="http://www.w3.org/2000/svg"
        x="0px"
        y="0px"
        width="22"
        height="22"
        viewBox="0 0 30 30"
        fill="#6B7280"
      >
        <path
          d="M 13 3 C 7.4889971 3 3 7.4889971 3 13 C 3 18.511003 7.4889971 23 13 23 C 15.396508 23 17.597385 22.148986 19.322266 20.736328 L 25.292969 26.707031 A 1.0001 1.0001 0 1 0 26.707031 25.292969 L 20.736328 19.322266 C 22.148986 17.597385 23 15.396508 23 13 C 23 7.4889971 18.511003 3 13 3 z M 13 5 C 17.430123 5 21 8.5698774 21 13 C 21 17.430123 17.430123 21 13 21 C 8.5698774 21 5 17.430123 5 13 C 5 8.5698774 8.5698774 5 13 5 z"
        ></path>
      </svg>
    </div>
    <div
      v-if="showDropdown && employees?.length > 0"
      class="absolute top-full left-0 w-full z-50 bg-white shadow-md rounded-md max-h-60 overflow-y-auto"
    >
      <button
        class="bg-gray-500 w-full py-1.5 mb-1 rounded-md text-sm cursor-pointer"
        @click.prevent="selected(employee)"
        v-for="employee in employees"
        :key="employee.id"
      >
        {{ employee?.first_name }} {{ employee.last_name }}
      </button>
    </div>
  </div>
</template>
