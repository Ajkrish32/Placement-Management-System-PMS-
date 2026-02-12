// src/components/LoginForm.jsx
import React, { useState } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import { EyeIcon, EyeOffIcon } from '@heroicons/react/outline';
import { useHistory } from 'react-router-dom';
import { toast } from 'react-toastify';

const LoginForm = () => {
  const [credentials, setCredentials] = useState({ emailOrRegNo: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const history = useHistory();

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!credentials.emailOrRegNo.trim() || !credentials.password.trim()) {
      toast.error('❌ Please enter both email/registration number and password');
      return;
    }

    const toastId = toast.loading('🔐 Verifying credentials...');
    setLoading(true);

    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', credentials);

      const token = res.data.token;
      localStorage.setItem('authToken', token);

      const decoded = jwtDecode(token);
      const role = decoded.role;

      if (role === 'Student' && res.data.regNo) {
        localStorage.setItem('regNo', res.data.regNo);
      }

      toast.update(toastId, {
        render: `✅ Welcome back, ${decoded.name || 'User'}! Redirecting...`,
        type: 'success',
        isLoading: false,
        autoClose: 2000,
      });

      let redirectPath = '/';
      switch (role) {
        case 'Student': redirectPath = '/student/dashboard'; break;
        case 'Staff': redirectPath = '/staff/dashboard'; break;
        case 'HOD': redirectPath = '/hod/dashboard'; break;
        case 'Principal': redirectPath = '/principal/dashboard'; break;
        case 'Admin': redirectPath = '/admin/dashboard'; break;
        default: redirectPath = '/';
      }

      setTimeout(() => {
        history.push(redirectPath);
      }, 2000);

    } catch (err) {
      const backendMsg = err.response?.data?.message;
      const statusCode = err.response?.status;

      let errorMessage = 'Login failed. Please try again.';
      if (statusCode === 404) errorMessage = 'User not found. Check your credentials.';
      else if (statusCode === 401) errorMessage = 'Incorrect password.';
      else if (statusCode === 403) errorMessage = backendMsg || 'Account pending approval.';
      else if (backendMsg) errorMessage = backendMsg;

      toast.update(toastId, {
        render: `❌ ${errorMessage}`,
        type: 'error',
        isLoading: false,
        autoClose: 4000,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        name="emailOrRegNo"
        value={credentials.emailOrRegNo}
        onChange={handleChange}
        required
        disabled={loading}
        placeholder="Email or Registration Number"
        className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500 disabled:bg-gray-100"
      />

      <div className="relative">
        <input
          type={showPassword ? 'text' : 'password'}
          name="password"
          value={credentials.password}
          onChange={handleChange}
          required
          disabled={loading}
          placeholder="Password"
          className="w-full p-2 border rounded pr-10 focus:ring-2 focus:ring-indigo-500 disabled:bg-gray-100"
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-2 top-2"
          disabled={loading}
        >
          {showPassword ? <EyeOffIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
        </button>
      </div>

      <button
        type="submit"
        disabled={loading}
        className={`w-full py-2 rounded transition duration-200 font-medium flex items-center justify-center ${loading
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-indigo-600 text-white hover:bg-indigo-700'
          }`}
      >
        {loading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Logging in...
          </>
        ) : (
          'Login'
        )}
      </button>
    </form>
  );
};

export default LoginForm;
