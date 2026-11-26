import api from '@/services/api'
import { defineStore } from 'pinia'

export const getHolidaysState = defineStore('holidays', {
  state: () => ({
    holidays: null,
    holiday: null,
    errors: null,
    loading: false,
  }),
  actions: {
    async getHolidays() {
      this.loading = false
      this.errors = null
      try {
        const response = await api.get('/holidays')
        this.holidays = response.data.holidays
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async storeHoliday(holiday) {
      this.loading = false
      this.errors = null
      try {
        const response = await api.post('/holidays', holiday)
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async viewHoliday(id) {
      this.loading = false
      this.errors = null
      try {
        const response = await api.get(`/holidays/${id}`)
        this.holiday = response.data.holiday
      } catch (error) {
        this.errors = error.response.data.errors
      }
    },
    async updateHoliday(id, holiday) {
      this.loading = false
      this.errors = null
      try {
        const response = await api.put(`/holidays/${id}`, holiday)
        this.holiday = response.data.holiday
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
  },
})
