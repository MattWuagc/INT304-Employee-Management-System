import { useState } from 'react';
import EmployeeForm from './components/EmployeeForm';

function App() {
  const [employees, setEmployees] = useState(() => {
    const saved = localStorage.getItem('employees');
    return saved ? JSON.parse(saved) : [];
    });
const saveData = (data) => {
  localStorage.setItem('employees', JSON.stringify(data));
  };

  const addEmployee = (employee) => {
   const updatedEmployees = [...employees, employee];
   setEmployees(updatedEmployees);
   saveData(updatedEmployees);
  };
  return (
 <div><EmployeeForm addEmployee={addEmployee} /></div>
  );
}

export default App;
