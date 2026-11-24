import api from '@/services/api'
import { defineStore } from 'pinia'

export const getPositionsState = defineStore('positions', {
  state: () => ({
    positions: null,
    position: null,
    loading: false,
    errors: null,
    levels: null,
  }),

  actions: {
    async getPositions() {
      ;((this.loading = true), (this.errors = null))
      try {
        const response = await api.get('/positions')
        this.positions = response.data.positions
        this.levels = response.data.levels
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async storePosition(position) {
      this.loading = true
      this.errors = null
      try {
        const response = await api.post('/positions', position)
      } catch (error) {
        this.errors = error.response.data.errors
        this.levels = response.data.levels
      } finally {
        this.loading = false
      }
    },
    async viewPosition(id) {
      this.loading = true
      this.errors = null
      try {
        const response = await api.get(`/positions/${id}`)
        this.position=response.data.position
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async updatePosition(id,position)
    {
      this.loading = true
      this.errors = null
      try {
        const response = await api.put(`/positions/${id}`,position)
        this.position=response.data.position
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async deletePosition(id)
    {
      this.loading = true
      this.errors = null
      try {
        const response = await api.delete(`/positions/${id}`)
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    }
  },
})
