import MainLayout from '@/components/layouts/MainLayout.vue'
import BranchCreate from '@/views/Branch/Create.vue'
import BranchEdit from '@/views/Branch/Edit.vue'
import BranchIndex from '@/views/Branch/Index.vue'
import BranchView from '@/views/Branch/View.vue'
import Dashboard from '@/views/Dashboard.vue'
import DepartmentCreate from '@/views/Department/Create.vue'
import DepartmentEdit from '@/views/Department/Edit.vue'
import DepartmentIndex from '@/views/Department/Index.vue'
import DepartmentView from '@/views/Department/View.vue'
import Create from '@/views/employees/Create.vue'
import Edit from '@/views/employees/Edit.vue'
import Index from '@/views/employees/Index.vue'
import View from '@/views/employees/View.vue'
import PositionCreate from '@/views/Position/Create.vue'
import PositionEdit from '@/views/Position/Edit.vue'
import PositionIndex from '@/views/Position/Index.vue'
import PositionView from '@/views/Position/View.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: MainLayout,
      children: [
        { path: '', component: Dashboard },
        { path: 'employees', component: Index,name:'EmployeeIndex' },
        { path: 'employees/:id/view', component: View , name: 'EmployeeView',props: true,},
        { path: 'employees/:id/edit', component: Edit , name: 'EmployeeEdit',props: true,},
        { path: 'employees/create', component: Create , name: 'EmployeeCreate',props: true,},
        { path: 'branches', component: BranchIndex, name: 'BranchIndex',props: true,},
        { path: 'branches/create', component: BranchCreate, name: 'BranchCreate',props: true,},
        { path: 'branches/:id/view', component: BranchView, name: 'BranchView',props: true,},
        { path: 'branches/:id/edit', component: BranchEdit, name: 'BranchEdit',props: true,},
        { path: 'departments', component: DepartmentIndex, name: 'DepartmentIndex',props: true,},
        { path: 'departments/create', component: DepartmentCreate, name: 'DepartmentCreate',props: true,},
        { path: 'departments/:id/view', component: DepartmentView, name: 'DepartmentView',props: true,},
        { path: 'departments/:id/edit', component: DepartmentEdit, name: 'DepartmentEdit',props: true,},
        { path: 'positions', component: PositionIndex, name: 'PositionIndex',props: true,},
        { path: 'positions/create', component: PositionCreate, name: 'PositionCreate',props: true,},
        { path: 'positions/:id/view', component: PositionView, name: 'PositionView',props: true,},
        { path: 'positions/:id/edit', component: PositionEdit, name: 'PositionEdit',props: true,},
      ],
    },
  ],
})

export default router
