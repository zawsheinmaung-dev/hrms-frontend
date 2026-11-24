import api from '@/services/api'
import { defineStore } from 'pinia'

export const getEmployeeState = defineStore('employees', {
  state: () => ({
    employees: null,
    employee: null,
    employmentType: null,
    loading: false,
    errors: null,
  }),

  actions: {
    async getEmployees() {
      this.loading = true
      this.errors = null
      try {
        const response = await api.get('/employees')
        this.employees = response.data.employees
        this.employmentType = response.data.employmentType
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },

    async viewEmployee(id) {
      this.loading = true
      this.errors = null
      try {
        const response = await api.get(`/employees/${id}`)
        this.employee = response.data.employee
        this.employmentType = response.data.employmentType
      } catch (error) {
        this.errors = error.data
      } finally {
        this.loading = false
      }
    },

    async searchEmployee(name) {
      this.errors = null
      try {
        const response = await api.get(`/employees/search/${name}`)
        this.employees = response.data.employees
      } catch (error) {
        this.errors = error.data
      } finally {
      }
    },
    async updateEmployee(id, employee) {
      try {
        this.loading = true
        this.errors = null
        const response = await api.put(`/employees/${id}`, employee)
        this.employee = response.data.employee
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async storeEmployee(employee) {
      console.log(employee)

      this.loading = true
      this.errors = null
      try {
        const response = await api.post('/employees', employee)
      } catch (error) {
        this.errors = error.response.data.errors
      } finally {
        this.loading = false
      }
    },
    async deleteEmployee(id) {
      console.log(id);
      
      this.loading = true
      this.errors = null
      try {
        const response = api.delete(`/employees/${id}`)
      } catch (error) {
        this.errors = error.response.data.errors
        console.log(this.errors);
        
      } finally {
        this.loading = false
      }
    },
  },
})
