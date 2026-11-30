import api from '@/services/api'
import axios from 'axios'
import { defineStore } from 'pinia'

export const getAuthState = defineStore('auth', {
  state: () => ({
    user: null,
    loading: false,
    errors: null,
  }),
  actions: {
    async login(user) {
      try {
        await axios.get('http://localhost:8000/sanctum/csrf-cookie')
        const response=await api.post('login', user)
        this.user=response.data.user
      } catch (error) {
        this.errors = error.response.errors
      }
    },
    async getUser() {
      this.loading=true
      this.errors=null
      try {
        const response = await api.get('/user')
        this.user = response.data
      } catch (error) 
      {
        this.errors=error.response.errors
      }finally{
        this.loading=false
      }
    },
    async logout()
    {
      await api.get('/logout');
      this.user=null
    }
  },
})
