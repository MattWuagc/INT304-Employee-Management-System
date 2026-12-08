import { configureStore } from '@reduxjs/toolkit';
import employeeReducer from './employeeSlice';

const saved = localStorage.getItem('employees');
const savedEmployees = saved ? JSON.parse(saved).map((employee, index) => ({
    ...employee,
    EmployeeId: employee.EmployeeId ?? `legacy-${index + 1}`
    })) : [];

export const store = configureStore({
    reducer: {
        employees: employeeReducer
        },
        preloadedState: {
            employees: savedEmployees
        }
    });

