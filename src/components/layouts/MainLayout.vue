<script setup>
defineOptions({
  name: 'MainLayout',
})
import Menu from './Menu.vue'
import SideBar from './SideBar.vue'
</script>

<template>
  <div class="">
    <div class="grid grid-cols-12 text-xs min-h-screen">
      <div class="col-span-2">
        <SideBar />
      </div>
      <main class="col-span-10">
        <div class="bg-gray-900 p-4 text-white"><Menu /></div>
        <div>
          <RouterView />
        </div>
      </main>
    </div>
  </div>
</template>
