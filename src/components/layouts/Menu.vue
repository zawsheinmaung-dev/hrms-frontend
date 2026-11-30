<script setup>
import { getAuthState } from '@/stores/Auth';
import BaseButton from '../button/BaseButton.vue';
import router from '@/router';

defineOptions({
  name: 'Menu',
})
const getAut=getAuthState()
async function logout()
{
  await getAut.logout()
  router.push({
    name:'Login'
  })
}
</script>

<template>
<div class="grid grid-cols-1 md:grid-cols-2 items-center gap-4">
  <div>
    Search
  </div>

  <div class="md:text-right">
    <BaseButton button-color="danger" @click="logout">Logout</BaseButton>
  </div>
</div>
</template>
