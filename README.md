# Employee Management System

**INT304: Web Design and Development | Week 5 Final Project**  
Matthew Warren | The University of Arizona Global Campus

## Project Overview

This React application builds on the Employee Management System developed during Weeks 1–4. The final project introduces centralized employee state management using Redux Toolkit, a simulated administrator login, responsive CSS3 styling, and an enhanced employee directory.

## Features

- Add fictional employee records and view individual employee details.
- Validate required fields, email formatting, and whitespace-only entries.
- Search by employee name, job title, or department.
- Filter by department and display employees alphabetically by full name.
- Display total and matching employee counts and a message when no records match.
- Manage employee state using Redux Toolkit and React-Redux.
- Retain employee records and theme preferences using localStorage.
- Demonstrate login, logout, and client-side route restrictions using React Router.
- Switch between light and dark themes.
- Adapt the dashboard layout to different screen widths using CSS Grid, Flexbox, and media queries.

## Running the Application

Open the project folder containing `package.json` in Visual Studio Code. Node.js and npm are required. For a fresh checkout, install the locked dependencies with `npm.cmd ci` in a Windows PowerShell terminal. If the dependencies are already installed, skip that command.

Run the following commands in the project terminal:

```powershell
$env:HOST = "127.0.0.1"
npm.cmd start
```

Open `http://localhost:3000` in the browser. Use the same address on subsequent visits because browser localStorage is specific to the origin. Employee records are stored locally in each browser; records created during development are not included in the GitHub repository. New users can add their own fictional sample records.

## Demonstration Login

- Username: `admin`
- Password: `Demo123!`

Refreshing the application requires logging in again. These are public demonstration credentials, not real secrets.

## State Management

The Redux store is configured in `src/redux/store.js`, and the employee slice is defined in `src/redux/employeeSlice.js`. React-Redux's Provider makes the store available to the application. The application uses `useSelector` to read employee state and `useDispatch` to dispatch the add-employee action. React's `useEffect` synchronizes employee records with localStorage. Temporary login status, theme selection, search controls, and form inputs use React component state rather than Redux.

## Security and Privacy Limitations

This is an educational, client-side prototype and is not suitable for production use. Authentication is simulated using hardcoded demonstration credentials. Client-side route restrictions can be bypassed and do not protect employee data stored in localStorage. Form validation improves data quality but does not establish a security boundary. Use fictional records only; never enter real employee information or credentials.

During development, a non-forced npm audit fix reduced the reported dependency vulnerabilities from 64 to 57 (4 low, 38 moderate, 14 high, and 1 critical). These counts reflect the last audit performed during development and may change. Remaining vulnerabilities, including findings involving the development toolchain and React Router, have not been resolved. Forced updates were avoided because npm reported potential breaking changes. The development server is restricted to the local computer to reduce network exposure; this does not eliminate the vulnerabilities.

## Testing

Manual testing confirmed employee creation, details navigation, persistence after refresh, successful and unsuccessful login attempts, logout, simulated route restrictions, theme switching and persistence, responsive resizing, search, filtering, sorting, employee counts, and form validation.

## Future Development

Future improvements include employee editing and deletion, a secured backend and database, server-side authentication and authorization, secure session management, role-based access control, audit logging, and migration to maintained development tooling with updated dependencies. A production application would require additional security testing, privacy protections, and server-side validation before handling actual employee information.
