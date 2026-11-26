import api from '@/services/api'
import { defineStore } from 'pinia'

export const getShiftsState = defineStore('shifts', {
  state: () => ({
    shifts: null,
    shift: null,
    loading: false,
    errors: null,
    message: null,
    workingDays: null,
  }),
  actions: {
    async getShifts() {
      this.loading = true
      this.errors = null
      try {
        const response = await api.get('shifts')
        this.shifts = response.data.shifts
        this.workingDays = response.data.workingDays
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async storeShift(shift) {
      this.loading = true
      this.errors = null
      try {
        const response = await api.post('shifts', shift)
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async viewShift(id) {
      this.loading = true
      this.errors = null
      try {
        const response = await api.get(`/shifts/${id}`)
        this.shift = response.data.shift
        this.workingDays = response.data.workingDays
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async updateShift(id, shift) {
      this.loading = true
      this.errors = null
      try {
        const response = await api.put(`/shifts/${id}`, shift)
        this.shift = response.data.shift
        this.workingDays = response.data.workingDays
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async searchShift(shift) {
      this.errors = null
      try {
        const response = await api.get(`/shifts/search/${shift}`)
        this.shifts = response.data.shifts
      } catch (error) {
        this.errors = error.response.data.errors
      }
    },
  },
})
