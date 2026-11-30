import api from '@/services/api'
import { defineStore } from 'pinia'

export const getSalaryItemState = defineStore('salaryitems', {
  state: () => ({
    salarytiems: null,
    salarytiem: null,
    errors: null,
    loading: false,
  }),
  actions: {
    async getSalaryItems() {
      this.loading = true
      this.errors = false
      try {
        const response = await api.get('salarytiems')
        this.salarytiems = response.data.salarytiems
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async storeItmes(itme) {
      this.loading = true
      this.errors = false
      try {
        const response = await api.post('salarytiems', itme)
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async viewItems(id) {
      this.loading = true
      this.errors = false
      try {
        const response = await api.get(`salarytiems/${id}`)
        this.salarytiem = response.data.salarytiem
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async updateItem(id, item) {
      ;((this.loading = true), (this.errors = null))
      try {
        const response = await api.put(`salarytiems/${id}`, item)
        this.salarytiem = response.data.salarytiem
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
  },
})
