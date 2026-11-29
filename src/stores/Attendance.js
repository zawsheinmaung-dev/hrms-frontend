import api from '@/services/api'
import { defineStore } from 'pinia'

export const getAttendancesState = defineStore('attendance', {
  state: () => ({
    attendances: null,
    attendance: null,
    errors: null,
    loading: false,
  }),
  actions: {
    async getAttendances() {
      this.errors = null
      this.loading = true
      try {
        const response = await api.get('attendances')
        this.attendances = response.data.attendances
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async checkIn() {
      this.loading = false
      this.errors = null
      try {
        const response = await api.post('attendance/check-in')
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async checkOut() {
      this.loading = false
      this.errors = null
      try {
        const response = await api.post('attendance/check-out')
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
  },
})
