import { useState } from 'react';
import LoginForm from '../components/LoginForm.jsx';
import logo from '../assets/logo.svg';

const DEMO_EMAIL = 'demo@rosepink.com';
const DEMO_PASSWORD = 'password123';

// Demo login: pretends to check a server, and accepts only the demo account.
function demoLogin(email, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
        resolve();
      } else {
        reject(new Error('Invalid email or password. Please try again.'));
      }
    }, 800);
  });
}

function Login() {
  const [successMessage, setSuccessMessage] = useState('');

  // If demoLogin rejects, LoginForm shows the error. On success, show a welcome message.
  async function handleLogin(email, password) {
    await demoLogin(email, password);
    setSuccessMessage(`You're logged in as ${email}.`);
  }

  return (
    <main className="login-page">
      <div className="blob blob-1" aria-hidden="true" />
      <div className="blob blob-2" aria-hidden="true" />

      <section className="login-card">
        <div className="brand">
          <img src={logo} alt="" className="brand-logo" />
          <span className="brand-name">Blossom</span>
        </div>

        <h1>Welcome Back</h1>
        <p className="subtitle">Please enter your details to continue.</p>

        {successMessage && (
          <div className="form-success" role="status">
            {successMessage}
          </div>
        )}

        <LoginForm onLogin={handleLogin} />

        <p className="signup-text">
          Don't have an account?{' '}
          <a href="#" className="link" onClick={(e) => e.preventDefault()}>
            Sign up
          </a>
        </p>
      </section>

      <p className="demo-hint">Demo login: demo@rosepink.com / password123</p>
    </main>
  );
}

export default Login;
