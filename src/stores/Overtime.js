import api from '@/services/api'
import { defineStore } from 'pinia'

export const getOvertimesState = defineStore('overtimes', {
  state: () => ({
    overtimes: null,
    overtime: null,
    errors: null,
    loading: false,
  }),
  actions: {
    async getOvertimes() {
      this.loading = true
      this.errors = null
      try {
        const response = await api.get('overtimes')
        this.overtimes = response.data.overtimes
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async storeOvertime(overtime) {
      this.loading = true
      this.errors = null
      try {
        const response=await api.post('overtimes',overtime)
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async approvedOvertime(id)
    {
      this.loading = true
      this.errors = null
      try {
        const response =await api.patch(`/overtimes/${id}/approved`)
        this.overtime=response.data.overtime
      } catch (error) {
        this.errors=error.response.data.errors
      }finally{
        this.loading=false
      }
    },
    async rejectedOvertime(id)
    {
      this.loading = true
      this.errors = null
      try {
        const response =await api.patch(`/overtimes/${id}/rejected`)
        this.overtime=response.data.overtime
      } catch (error) {
        this.errors=error.response.data.errors
      }finally{
        this.loading=false
      }
    },
  },
})
