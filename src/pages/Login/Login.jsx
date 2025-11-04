import React, { useState } from 'react';
import './Login.css';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    // TODO: Add authService login logic here
    console.log('Logging in with:', email, password);
  };

  return (
    <>
      <Navbar />

      <main className="login-page">
        <div className="login-box">
          <h2>Login to CrowdSafe</h2>
          <form onSubmit={handleLogin}>
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit">Login</button>
          </form>

          <p className="login-footer">
            Don’t have an account? <a href="/register">Register here</a>
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default Login;