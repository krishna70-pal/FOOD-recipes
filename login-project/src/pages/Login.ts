import React, { useState } from 'react';
import LoginForm from '../components/LoginForm';

const Login: React.FC = () => {
    const [error, setError] = useState<string | null>(null);

    const handleLogin = (formData: { username: string; password: string }) => {
        // Handle login logic here
        // For example, you could call an API to authenticate the user
        // If there's an error, set the error state
        // setError('Invalid username or password');
    };

    return (
        <div>
            <h1>Login</h1>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <LoginForm onSubmit={handleLogin} />
        </div>
    );
};

export default Login;