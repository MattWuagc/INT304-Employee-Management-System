import { useState } from 'react';
import { Link } from 'react-router-dom';
import './EmployeeForm.css';

function EmployeeList(props) {
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');

  // Build the department choices from the existing employee records.
  const departments = [...new Set(props.employees
    .map((employee) => (employee.department || '').trim())
    .filter(Boolean))].sort((a, b) => a.localeCompare(b));

  // Filter and sort a new array without changing Redux state.
  const searchText = search.trim().toLowerCase();
  const filteredEmployees = props.employees.filter((employee) => {
    const matchesSearch = [employee.name, employee.title, employee.department]
      .some((value) => (value || '').toLowerCase().includes(searchText));
    const matchesDepartment = department === '' ||
      (employee.department || '').trim() === department;
    return matchesSearch && matchesDepartment;
  }).sort((a, b) => (a.name || '').localeCompare(b.name || ''));

  return (
    <div className="employee-list">
      <h2>Employee Directory</h2>
      <p className="employee-total">Total Employees: <strong>{props.employees.length}</strong></p>

      <div className="directory-controls">
        <div>
          <label htmlFor="employee-search">Search Employees</label>
          <input
            type="search"
            id="employee-search"
            placeholder="Name, job title, or department"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <div>
          <label htmlFor="department-filter">Department</label>
          <select
            id="department-filter"
            value={department}
            onChange={(event) => setDepartment(event.target.value)}
          >
            <option value="">All Departments</option>
            {departments.map((name) => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>
        </div>
      </div>

      <p className="directory-count" role="status">
        Showing {filteredEmployees.length} of {props.employees.length} employees
      </p>

      {filteredEmployees.length === 0 ? (
        <p className="empty-directory">{props.employees.length === 0
          ? 'No employees have been added yet.'
          : 'No employees match your search or department filter.'}</p>
      ) : (
        <ul>
          {filteredEmployees.map((employee) => (
            <li key={employee.EmployeeId}>
              <Link to={`/employees/${employee.EmployeeId}`}>
                {employee.name || 'Unnamed Employee'}
              </Link>
              <p className="employee-summary">
                {employee.title || 'No job title'} | {employee.department || 'No department'}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default EmployeeList;
