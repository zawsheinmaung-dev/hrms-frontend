import api from '@/services/api'
import { defineStore } from 'pinia'

export const getLeavebalanceState = defineStore('leavebalances', {
  state: () => ({
    leavebalances: null,
    leavebalance: null,
    errors: null,
    loading: false,
  }),
  actions: {
    async getLeavebalances() {
      this.loading = true
      this.errors = null
      try {
        const response = await api.get('leavebalances')
        this.leavebalances = response.data.leavebalances
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async storeLeavebalance(leavebalance) {
      this.loading = true
      this.errors = null
      try {
        const response = await api.post('leavebalances', leavebalance)
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async viewLeaveblance(id) {
      //using employee's id
      this.loading = true
      this.errors = null
      try {
        const response = await api.get(`leavebalances/${id}`)
        this.leavebalance = response.data.leavebalance
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async removeLeavebalance(id) {
      this.loading = true
      this.errors = null
      try {
        const response = await api.delete(`leavebalances/${id}`)
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
  },
})
