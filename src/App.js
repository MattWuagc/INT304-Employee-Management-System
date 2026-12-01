import { useState, useEffect } from 'react';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';
import EmployeeDetail from './components/EmployeeDetail';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  const [employees, setEmployees] = useState(() => {
    const saved = localStorage.getItem('employees');
    return saved ? JSON.parse(saved).map((employee, index) => ({
      ...employee,
      EmployeeId: employee.EmployeeId ?? `legacy-${index + 1}`
    })) : [];
  });
  useEffect(() => {
    localStorage.setItem('employees', JSON.stringify(employees));
  }, [employees]);

  const addEmployee = (employee) => {
    const newEmployee = { ...employee, EmployeeId: crypto.randomUUID() };
    const updatedEmployees = [...employees, newEmployee];
    setEmployees(updatedEmployees);

  };
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
          <div>
            <EmployeeForm addEmployee={addEmployee} />
            <EmployeeList employees={employees} />
          </div>
        } />
        <Route path="/employees/:employeeId" element={
          <EmployeeDetail employees={employees} />
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
