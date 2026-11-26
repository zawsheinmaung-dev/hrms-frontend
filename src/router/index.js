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
import HolidayCreate from '@/views/Holiday/Create.vue'
import HolidayEdit from '@/views/Holiday/Edit.vue'
import HolidayIndex from '@/views/Holiday/Index.vue'
import HolidayView from '@/views/Holiday/View.vue'
import PositionCreate from '@/views/Position/Create.vue'
import PositionEdit from '@/views/Position/Edit.vue'
import PositionIndex from '@/views/Position/Index.vue'
import PositionView from '@/views/Position/View.vue'
import ShiftCreate from '@/views/Shift/Create.vue'
import ShiftEdit from '@/views/Shift/Edit.vue'
import ShiftIndex from '@/views/Shift/Index.vue'
import ShiftView from '@/views/Shift/View.vue'
import ShiftAssignCreate from '@/views/ShiftAssign/Create.vue'
import ShiftAssignEdit from '@/views/ShiftAssign/Edit.vue'
import ShiftAssignIndex from '@/views/ShiftAssign/Index.vue'
import ShiftAssignView from '@/views/ShiftAssign/View.vue'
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
        { path: 'shifts', component: ShiftIndex, name: 'ShiftIndex',props: true,},
        { path: 'shifts/create', component: ShiftCreate, name: 'ShiftCreate',props: true,},
        { path: 'shifts/:id/view', component: ShiftView, name: 'ShiftView',props: true,},
        { path: 'shifts/:id/edit', component: ShiftEdit, name: 'ShiftEdit',props: true,},
        { path: 'shiftassignment', component: ShiftAssignIndex, name: 'ShiftAssignIndex',props: true,},
        { path: 'shiftassignment/create', component: ShiftAssignCreate, name: 'ShiftAssignCreate',props: true,},
        { path: 'shiftassignment/:id/view', component: ShiftAssignView, name: 'ShiftAssignView',props: true,},
        { path: 'shiftassignment/:id/edit', component: ShiftAssignEdit, name: 'ShiftAssignEdit',props: true,},
        { path: 'holidays', component: HolidayIndex, name: 'HolidayIndex',props: true,},
        { path: 'holidays/create', component: HolidayCreate, name: 'HolidayCreate',props: true,},
        { path: 'holidays/:id/view', component: HolidayView, name: 'HolidayView',props: true,},
        { path: 'holidays/:id/edit', component: HolidayEdit, name: 'HolidayEdit',props: true,},
      ],
    },
  ],
})

export default router
