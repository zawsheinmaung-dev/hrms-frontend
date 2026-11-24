<script setup>
import { ref } from 'vue'

defineOptions({
  name: 'BaseError',
})

defineProps({
  errors: Object,
})
const buttonClose = ref(false)
</script>
<template>
  <div
    class="fixed top-10 left-0 right-0 z-50 flex items-center justify-center"
    v-if="!buttonClose & Object.keys(errors ?? {}).length > 0"
  >err
    <div class="flex flex-col gap-2 w-60 sm:w-72 text-[10px] sm:text-xs z-50">
      <div
        class="error-alert cursor-default flex items-center justify-between w-full  rounded-lg bg-[#232531] px-[10px]"
      >
        <div class="flex gap-2">
          <div class="self-center shrink-0 text-[#d65563] bg-white/5 backdrop-blur-xl p-1 rounded-lg">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="w-6 h-6"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
              ></path>
            </svg>
          </div>
          <div>
            <p class="text-white" v-for="(err, index) in errors" :key="index">
               {{ err[0] }}
            </p>
          </div>
        </div>
        <button
          @click="buttonClose = true"
          class="text-red-600 hover:bg-white/10 p-1 rounded-md transition-colors ease-linear"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            class="w-6 h-6"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"></path>
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>
