import React, { useState } from 'react';
import { FaLock, FaEnvelope, FaSignInAlt } from 'react-icons/fa';
import { useAuth } from '../../contexts/AuthContext';
import './Login.css';

const Login = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    const result = await login(email, password);
    
    if (result.success) {
      if (onLoginSuccess) {
        onLoginSuccess();
      }
    } else {
      // Handle different Firebase auth errors
      let errorMessage = 'Login failed. Please check your credentials.';
      if (result.error.includes('user-not-found')) {
        errorMessage = 'No account found with this email.';
      } else if (result.error.includes('wrong-password')) {
        errorMessage = 'Incorrect password.';
      } else if (result.error.includes('invalid-email')) {
        errorMessage = 'Invalid email address.';
      } else if (result.error.includes('too-many-requests')) {
        errorMessage = 'Too many failed attempts. Please try again later.';
      }
      setError(errorMessage);
    }
    
    setIsLoading(false);
  };

  return (
    <div className="admin-login-container">
      <div className="admin-login-box">
        <div className="admin-login-header">
          <div className="admin-login-icon">
            <FaLock />
          </div>
          <h2>Admin Login</h2>
          <p>Enter your credentials to access contact submissions</p>
        </div>

        <form onSubmit={handleSubmit} className="admin-login-form">
          {error && (
            <div className="admin-login-error">
              {error}
            </div>
          )}

          <div className="admin-login-field">
            <label htmlFor="email">
              <FaEnvelope /> Email Address
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@nelissolutionllc.com"
              required
              autoComplete="email"
            />
          </div>

          <div className="admin-login-field">
            <label htmlFor="password">
              <FaLock /> Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              autoComplete="current-password"
            />
          </div>

          <button 
            type="submit" 
            className="admin-login-button"
            disabled={isLoading}
          >
            {isLoading ? (
              'Signing in...'
            ) : (
              <>
                <FaSignInAlt /> Sign In
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
