// src/components/RegisterForm.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { EyeIcon, EyeOffIcon } from '@heroicons/react/outline';
import { useHistory } from 'react-router-dom';
import { toast } from 'react-toastify';

const RegisterForm = () => {
  const history = useHistory();
  const [departments, setDepartments] = useState([]);
  const [sections, setSections] = useState([]);
  const [role, setRole] = useState('Student');
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    role: 'Student',
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    department: '',
    section: '',
    regNo: '',
    photoLink: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        // ✅ Fixed: Use correct API endpoint
        const res = await axios.get('http://localhost:5000/api/departments');
        setDepartments(res.data);
      } catch (err) {
        console.error('Failed to load departments:', err);
        toast.error('Failed to load departments. Please refresh the page.');
      }
    };
    fetchDepartments();
  }, []);

  useEffect(() => {
    const fetchSections = async () => {
      const selectedDept = departments.find(d => d.name === formData.department);
      if (!selectedDept) return;

      try {
        const res = await axios.get(`http://localhost:5000/api/sections/${selectedDept.id}`);
        const list = res.data || [];
        setSections(list);
        setFormData(prev => ({ ...prev, section: '' }));
      } catch (err) {
        console.error('Failed to load sections:', err);
        setSections([]);
      }
    };

    if (formData.department) {
      fetchSections();
    } else {
      setSections([]);
      setFormData(prev => ({ ...prev, section: '' }));
    }
  }, [formData.department, departments]);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleRoleChange = (e) => {
    const selectedRole = e.target.value;
    setRole(selectedRole);
    setFormData(prev => ({ ...prev, role: selectedRole }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match!');
      return;
    }

    if (formData.password.length < 3) {
      toast.error('Password must be at least 3 characters long!');
      return;
    }

    setLoading(true);

    try {
      const dataToSubmit = { ...formData };

      // Remove empty section field
      if (!dataToSubmit.section?.trim()) {
        delete dataToSubmit.section;
      }

      // Remove empty photoLink for students
      if (role === 'Student' && !dataToSubmit.photoLink?.trim()) {
        delete dataToSubmit.photoLink;
      }

      console.log('Submitting registration:', dataToSubmit);

      const response = await axios.post('http://localhost:5000/api/auth/register', dataToSubmit);

      console.log('Registration response:', response.data);

      toast.success('✅ Registration successful! Redirecting to login...', {
        autoClose: 2000,
      });

      // Reset form
      setFormData({
        role: 'Student',
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        department: '',
        section: '',
        regNo: '',
        photoLink: '',
      });

      setTimeout(() => {
        window.location.href = '/';
      }, 2000);

    } catch (error) {
      console.error('Registration error:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Registration failed. Please try again.';
      toast.error(`❌ ${errorMessage}`, {
        autoClose: 4000,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4"
    >
      <div>
        <label className="text-sm font-medium text-gray-700">Role</label>
        <select
          name="role"
          value={role}
          onChange={handleRoleChange}
          className="w-full mt-1 p-2 border rounded focus:ring-2 focus:ring-indigo-500"
          disabled={loading}
        >
          <option value="Student">Student</option>
          <option value="Staff">Staff</option>
          <option value="HOD">HOD</option>
        </select>
      </div>

      <input
        type="text"
        name="name"
        placeholder="Full Name *"
        value={formData.name}
        onChange={handleChange}
        required
        disabled={loading}
        className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500"
      />

      <input
        type="email"
        name="email"
        placeholder="Email *"
        value={formData.email}
        onChange={handleChange}
        required
        disabled={loading}
        className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500"
      />

      {role === 'Student' && (
        <>
          <input
            type="text"
            name="regNo"
            placeholder="Registration Number (optional)"
            value={formData.regNo}
            onChange={handleChange}
            disabled={loading}
            className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500"
          />
          <input
            type="url"
            name="photoLink"
            placeholder="Photo Link (Google Drive or direct URL - optional)"
            value={formData.photoLink}
            onChange={handleChange}
            disabled={loading}
            className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-500"
          />
        </>
      )}

      <div>
        <label className="text-sm font-medium text-gray-700">Department *</label>
        <select
          name="department"
          value={formData.department}
          onChange={handleChange}
          className="w-full mt-1 p-2 border rounded focus:ring-2 focus:ring-indigo-500"
          required
          disabled={loading}
        >
          <option value="">Select Department</option>
          {departments.map(dep => (
            <option key={dep.id} value={dep.name}>{dep.name}</option>
          ))}
        </select>
      </div>

      {(role === 'Student' || role === 'Staff') && sections.length > 0 && (
        <div>
          <label className="text-sm font-medium text-gray-700">Section (optional)</label>
          <select
            name="section"
            value={formData.section}
            onChange={handleChange}
            className="w-full mt-1 p-2 border rounded focus:ring-2 focus:ring-indigo-500"
            disabled={loading}
          >
            <option value="">Select Section</option>
            {sections.map(sec => (
              <option key={sec.id} value={sec.name}>{sec.name}</option>
            ))}
          </select>
        </div>
      )}

      <div className="flex space-x-2">
        <div className="relative w-1/2">
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            placeholder="Password *"
            value={formData.password}
            onChange={handleChange}
            required
            disabled={loading}
            className="w-full p-2 border rounded pr-10 focus:ring-2 focus:ring-indigo-500"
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

        <div className="relative w-1/2">
          <input
            type={showConfirmPassword ? 'text' : 'password'}
            name="confirmPassword"
            placeholder="Confirm Password *"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
            disabled={loading}
            className="w-full p-2 border rounded pr-10 focus:ring-2 focus:ring-indigo-500"
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-2 top-2"
            disabled={loading}
          >
            {showConfirmPassword ? <EyeOffIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className={`w-full py-2 rounded transition duration-200 font-medium ${loading
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-indigo-600 text-white hover:bg-indigo-700'
          }`}
      >
        {loading ? (
          <span className="flex items-center justify-center">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Registering...
          </span>
        ) : (
          'Register'
        )}
      </button>
    </form>
  );
};

export default RegisterForm;
