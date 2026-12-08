import { useEffect } from 'react';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';
import EmployeeDetail from './components/EmployeeDetail';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addEmployee } from './redux/employeeSlice';


function App() {
  const employees = useSelector((state) => state.employees);
  const dispatch = useDispatch();
  useEffect(() => {
    localStorage.setItem('employees', JSON.stringify(employees));
  }, [employees]);

  const handleAddEmployee = (employee) => {
    const newEmployee = { ...employee, EmployeeId: crypto.randomUUID() };
    dispatch(addEmployee(newEmployee));
  };
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
          <div>
            <EmployeeForm addEmployee={handleAddEmployee} />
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
