<script setup>
import { sideBarMenus } from '@/config.js/SideBar'

defineOptions({
  name: 'SideBar',
})
</script>

<template>
  <aside class="h-full bg-gray-900 text-white p-4">
    <h2 class="text-sm font-bold mb-6 sm:text-xl">HRMS</h2>

    <nav class="flex flex-col gap-2 text-sm">
      <RouterLink
        v-for="menu in sideBarMenus"
        :key="menu.path"
        :to="menu.path"
        class="flex items-center px-1.5 py-1 sm:px-4 sm:py-2.5 rounded-lg hover:bg-gray-700 transition"
        exact-active-class="bg-blue-600"
      >
        <span class="inline-flex justify-start md:justify-center">{{ menu.icon }}</span>
        <span class="ms-1 hidden md:inline-block">
          {{ menu.name }}
        </span>
      </RouterLink>
    </nav>
  </aside>
</template>
