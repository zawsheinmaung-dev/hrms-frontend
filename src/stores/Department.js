import api from '@/services/api'
import { defineStore } from 'pinia'

export const getDepartmentsState = defineStore('departments', {
  state: () => ({
    departments: null,
    department: null,
    loading: false,
    errors: null,
    message:null
  }),

  actions: {
    async searchDepartment(name) {
      this.errors = null
      try {
        const response =await api.get(`/departments/search/${name}`)
        this.departments=response.data.departments
        console.log(this.departments);
        
      } catch (error) {
        this.errors = error.response.data.errors
        console.log(error);
        
      }
    },

    async getDepartments() {
      this.loading = true
      this.errors = null
      try {
        const response = await api.get('/departments')
        this.departments = response.data.departments
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async storeDepartment(department)
    {
      this.loading = true
      this.errors = null
      try {
        const ressponse=await api.post('/departments',department)
        this.message=ressponse.data.message
      } catch (error) {
        this.errors = error.response.data.errors
      }finally{
        this.loading=false
      }
    },
    async viewDepartment(id)
    {
      this.loading = true
      this.errors = null
      try {
        const ressponse=await api.get(`/departments/${id}`)
        this.department=ressponse.data.department
      } catch (error) {
        this.errors = error.response.data.errors
      }finally{
        this.loading=false
      }
    },
    async updateDepartment(id,department)
    {
      this.loading = true
      this.errors = null
      try {
        const response =await api.put(`/departments/${id}`,department)
        this.department=response.data.department
      } catch (error) {
        this.errors = error.response.data.errors
      }finally{
        this.loading=false
      }
    },
    async removeDepartmentFromBranch(department)
    {
        this.errors = null 
        try {
          const response =await api.patch(`departments/${department}/remove-from-branch`)
          this.department=response.data.department
        } catch (error) {
          this.errors = error.response.data.errors
        } 
    }
  },
})
