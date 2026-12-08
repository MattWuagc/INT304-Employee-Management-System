import React from 'react';
import './EmployeeForm.css';

class EmployeeForm extends React.Component {
    constructor(props) {
        super(props);
        this.state = { name: '', email: '', title: '', department: '' };
    }

    handleChange = (event) => {
        this.setState({ [event.target.name]: event.target.value });
    };

    handleSubmit = (event) => {
        event.preventDefault();

        const employee = {
            name: this.state.name.trim(),
            email: this.state.email.trim(),
            title: this.state.title.trim(),
            department: this.state.department.trim()
        };

        this.props.addEmployee(employee);
        this.setState({ name: '', email: '', title: '', department: '' });
    };

    render() {
        return (
            <div>
                <form className="employee-form" onSubmit={this.handleSubmit}>
                    <h2>Add Employee</h2>

                    <label htmlFor="name">Name:</label>
                    <input type="text" id="name" name="name"
                        value={this.state.name} onChange={this.handleChange}
                        required pattern=".*\S.*" title="Enter a name, not just spaces." />

                    <label htmlFor="email">Email:</label>
                    <input type="email" id="email" name="email"
                        value={this.state.email} onChange={this.handleChange} required />

                    <label htmlFor="title">Job Title:</label>
                    <input type="text" id="title" name="title"
                        value={this.state.title} onChange={this.handleChange}
                        required pattern=".*\S.*" title="Enter a job title, not just spaces." />

                    <label htmlFor="department">Department:</label>
                    <input type="text" id="department" name="department"
                        value={this.state.department} onChange={this.handleChange}
                        required pattern=".*\S.*" title="Enter a department, not just spaces." />

                    <button type="submit">Add Employee</button>
                </form>
            </div>
        );
    }
}

export default EmployeeForm;
