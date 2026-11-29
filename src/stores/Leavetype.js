import api from '@/services/api'
import { defineStore } from 'pinia'

export const getLeavetypesState = defineStore('leavetypes', {
  state: () => ({
    leavetypes: null,
    leavetype: null,
    errors: null,
    loading: false,
  }),
  actions: {
    async getLeavetypes() {
      this.errors = null
      this.loading = true
      try {
        const response = await api.get('leavetypes')
        this.leavetypes = response.data.leavetypes
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async storeLeavetype(leavetpe) {
      this.errors = null
      this.loading = true
      try {
        const response = await api.post('leavetypes', leavetpe)
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async viewLeavetype(id) {
      this.errors = null
      this.loading = true
      try {
        const response = await api.get(`/leavetypes/${id}`)
        this.leavetype = response.data.leavetype
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async updateLeavetype(id, leavetype) {
      this.errors = null
      this.loading = true
      try {
        const response = await api.put(`/leavetypes/${id}`, leavetype)
        this.leavetype = response.data.leavetype
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
  },
})
