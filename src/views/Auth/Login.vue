<script setup>
import BaseButton from '@/components/button/BaseButton.vue';
import BasicInput from '@/components/inputs/BasicInput.vue';
import router from '@/router';
import { getAuthState } from '@/stores/Auth';
import { reactive } from 'vue';

defineOptions({
    name:'Login'
})

const loginForm=reactive({
    email:'',
    password:''
})
const getLogin=getAuthState()

async function login()
{
    await getLogin.login(loginForm)
    if(getLogin.user)
{
    router.push({
        name:'Dashboard'
    })
}
}
</script>
<template>
    <div>
        <BasicInput label="Email" placeholder="Email" v-model="loginForm.email"/>
        <BasicInput label="Password" placeholder="Password" v-model="loginForm.password" type="password"/>
        <BaseButton @click="login">Login</BaseButton>
    </div>
</template>