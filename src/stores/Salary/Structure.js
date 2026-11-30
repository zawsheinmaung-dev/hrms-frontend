import api from '@/services/api'
import { defineStore } from 'pinia'

export const getSalaryStructureState = defineStore('salarystructures', {
  state: () => ({
    salarystructures: null,
    salarystructure: null,
    errors: null,
    loading: false,
  }),
  actions: {
    async getSalaryStructures() {
      this.loading = true
      this.errors = null
      try {
        const response = await api.get('salarystrucutres')
        this.salarystructures = response.data.salarystructures
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async storeStructure(structure) {
      this.loading = true
      this.errors = null
      try {
        const response = await api.post('salarystrucutres', structure)
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async viewStructure(id) {
      this.loading = false
      this.errors = null
      try {
        const response = await api.get(`salarystrucutres/${id}`)
        this.salarystructure =response.data.salarystructure
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async updateStructure(id, structure) {
      this.loading = true
      this.errors = null
      try {
        const response = await api.put(`salarystrucutres/${id}`, structure)
        this.salarystructure = response.data.salarystructure
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
  },
})
