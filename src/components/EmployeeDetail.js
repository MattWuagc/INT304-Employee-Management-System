import React from 'react';
import { useParams, Link } from 'react-router-dom';
import './EmployeeForm.css';

function EmployeeDetail(props) {
    const { employeeId } = useParams();

    const employee = props.employees.find(
        (employee) => employee.EmployeeId === employeeId
    );

    if (!employee) {
        return (
            <div className="employee-detail">
                <h1>Employee Not Found</h1>
                <Link to="/">Back to Employee List</Link>
            </div>
        );
    }

    return (
        <div className="employee-detail">
            <h1>Employee Details</h1>
            <table>
                <tbody>
                    <tr>
                        <th scope="row">Name</th>
                        <td>{employee.name}</td>
                    </tr>
                    <tr>
                        <th scope="row">Email</th>
                        <td>{employee.email}</td>
                    </tr>
                    <tr>
                        <th scope="row">Job Title</th>
                        <td>{employee.title}</td>
                    </tr>
                    <tr>
                        <th scope="row">Department</th>
                        <td>{employee.department}</td>
                    </tr>
                </tbody>
            </table>
            <br />
            <Link to="/">Back to Employee List</Link>
        </div>
    );
}

export default EmployeeDetail;