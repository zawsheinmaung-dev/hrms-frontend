import api from '@/services/api'
import { defineStore } from 'pinia'

export const getLeaverequestState = defineStore('leaverequest', {
  state: () => ({
    leaverequests: null,
    leaverequest: null,
    errors: null,
    loading: false,
  }),
  actions: {
    async getLeaverequests() {
      this.errors = null
      this.loading = true
      try {
        const response = await api.get('leaverequests')
        this.leaverequests = response.data.leaverequests
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async storeLeaverequest(leaverequest) {
      this.errors = null
      this.loading = true
      try {
        const response = await api.post('leaverequests', leaverequest)
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async approvedRequest(id) {
      this.errors = null
      this.loading = true
      try {
        const response = await api.patch(`leaverequests/${id}/approved`)
        this.leaverequest = response.data.leaverequest
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async rejectedRequest(id) {
      this.errors = null
      this.loading = true
      try {
        const response = await api.patch(`leaverequests/${id}/rejected`)
        this.leaverequest = response.data.leaverequest
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async viewLeaverequest(id) {
      this.errors = null
      this.loading = true
      try {
        const response = await api.get(`leaverequests/${id}`)
        this.leaverequest = response.data.leaverequest
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async updateLeaverequest(id,leaverequest) {
      this.errors = null
      this.loading = true
      try {
        const response = await api.put(`leaverequests/${id}`,leaverequest)
        this.leaverequest = response.data.leaverequest
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
  },
})
