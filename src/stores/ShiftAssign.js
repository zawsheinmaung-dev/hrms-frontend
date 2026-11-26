import api from '@/services/api'
import { defineStore } from 'pinia'

export const getShiftsAssignStatus = defineStore('shiftassign', {
  state: () => ({
    shiftAssigns: null,
    shiftAssign :null,
    errors :null,
    loading :false
  }),
  actions: {
    async getShiftAssign() {
      this.loading = null
      this.errors = null
      try {
        const response = await api.get('shiftassignment')
        this.shiftAssigns = response.data.shiftAssigns
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async storeShiftAssign(shiftAssign)
    {
      this.loading = null
      this.errors = null
      try {
        const response = await api.post('shiftassignment',shiftAssign)
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    }
  },
})
