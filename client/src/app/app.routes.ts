import { Routes } from '@angular/router';
import { EmployeeList } from './components/employee-list/employee-list';
import { EmployeeForm } from './components/employee-form/employee-form';

export const routes: Routes = [
    {
        path: "",
        component: EmployeeList,
    },
    {
        path: "employee-list",
        component: EmployeeList,
    },
    {
        path: 'create-employee',
        component: EmployeeForm,
    },
    {
        path: 'employee/:id',
        component: EmployeeForm,
    }
];
