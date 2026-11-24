import api from '@/services/api'
import { defineStore } from 'pinia'

export const getBranchesState = defineStore('branches', {
  state: () => ({
    branches: null,
    branche: null,
    loading: false,
    errors: null,
    message: null,
  }),

  actions: {
    async getBranches() {
      this.loading = true
      this.errors = null
      try {
        const response = await api.get('/branches')
        this.branches = response.data.branches
      } catch (error) {
        this.errors = error.response.data.errors
        this.message = error.response.data.message
      } finally {
        this.loading = false
      }
    },
    async storeBranch(branch)
    {
      this.loading = true
      this.errors = null
      try {
        const response =await api.post('/branches',branch)
      } catch (error) {
        
        this.errors = error.response.data.errors
        this.message = error.response.data.message
      }finally{
        this.loading=false
      }
    },
    async viewBranch(id) {
      this.loading = true
      this.errors = null
      try {
        const response = await api.get(`/branches/${id}`)
        this.branche = response.data.branche
      } catch (error) {
        this.errors = error.response.data.errors
        this.message = error.response.data.message
      } finally {
        this.loading = false
      }
    },
    async updateBranch(id, branch) {
      this.loading = true
      this.errors = null
      try {
        const response = await api.put(`/branches/${id}`, branch)
        this.branche = response.data.branche
      } catch (error) {
        this.errors = error.response.data.errors
        this.message = error.response.data.message
      }
    },
    async deleteBranch(id) {
      this.loading = true
      this.errors = null
      try {
        await api.delete(`/branches/${id}`)
      } catch (error) {
        this.errors = error.response.data.errors
        this.message = error.response.data.message
      } finally {
        this.loading = false
      }
    },
    async searchBranch(name)
    {
      this.errors = null
      try {
        const response =await api.get(`/branches/search/${name}`)
        this.branches=response.data.branches
      } catch (error) {
        this.errors = error.response.data.errors
        this.message = error.response.data.message
      }
    }
  },
})
