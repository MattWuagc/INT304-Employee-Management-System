import { useState } from 'react';

function Login({ onLogin }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = (event) => {
        event.preventDefault();

        if (username === 'admin' && password === 'Demo123!') {
            setError('');
            onLogin();
        } else {
            setError('Invalid username or password.');
        }
    };
    return (
        <div className="login-container">
            <form className="login-form" onSubmit={handleLogin}>
                <h1>Employee Management System</h1>
                <h2>Administrator Login</h2>
                <label htmlFor="username">Username:</label>
                <input
                    type="text"
                    id="username"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    required
                />
                <label htmlFor="password">Password:</label>
                <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                />
                {error && <p className="login-error" role="alert">{error}</p>}
                <button type="submit">Log In</button>
                <p className="demo-notice">
                    Educational prototype. Authentication is simulated. Do not enter real credentials or employee information.
                </p>
            </form>
        </div>
    );
}

export default Login;