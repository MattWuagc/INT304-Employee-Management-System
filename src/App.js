import { useState, useEffect } from 'react';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';
import EmployeeDetail from './components/EmployeeDetail';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addEmployee } from './redux/employeeSlice';
import Login from './components/Login';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') === 'dark' ? 'dark' : 'light');
  const employees = useSelector((state) => state.employees);
  const dispatch = useDispatch();
  useEffect(() => {
    localStorage.setItem('employees', JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const handleAddEmployee = (employee) => {
    const newEmployee = { ...employee, EmployeeId: crypto.randomUUID() };
    dispatch(addEmployee(newEmployee));
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  const toggleTheme = () => {
    setTheme((currentTheme) => currentTheme === 'light' ? 'dark' : 'light');
  };
  return (
    <BrowserRouter>
      <button className="theme-toggle" type="button" onClick={toggleTheme}>
        {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
      </button>
      {isLoggedIn && (
        <header className="app-header">
          <h1>Employee Management System</h1>
          <button type="button" onClick={handleLogout}>Log Out</button>
        </header>
      )}

      <Routes>
        <Route path="/login" element={
          isLoggedIn ? <Navigate to="/" replace /> : <Login onLogin={handleLogin} />
        } />

        <Route path="/" element={
          isLoggedIn ? (
            <div className="dashboard">
              <EmployeeForm addEmployee={handleAddEmployee} />
              <EmployeeList employees={employees} />
            </div>
          ) : <Navigate to="/login" replace />
        } />

        <Route path="/employees/:employeeId" element={
          isLoggedIn ? (
            <EmployeeDetail employees={employees} />
          ) : <Navigate to="/login" replace />
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
