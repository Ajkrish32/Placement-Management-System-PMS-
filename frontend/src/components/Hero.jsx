// src/components/Hero.jsx
import React, { useState } from 'react';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';

const Hero = () => {
    const [activeTab, setActiveTab] = useState('login');

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">
                        Placement Management System
                    </h1>
                    <p className="text-gray-600">Welcome! Please login or register to continue</p>
                </div>

                {/* Tab Navigation */}
                <div className="flex mb-6 bg-gray-100 rounded-lg p-1">
                    <button
                        onClick={() => setActiveTab('login')}
                        className={`flex-1 py-2 px-4 rounded-md font-medium transition-all ${activeTab === 'login'
                                ? 'bg-white text-indigo-600 shadow-sm'
                                : 'text-gray-600 hover:text-gray-800'
                            }`}
                    >
                        Login
                    </button>
                    <button
                        onClick={() => setActiveTab('register')}
                        className={`flex-1 py-2 px-4 rounded-md font-medium transition-all ${activeTab === 'register'
                                ? 'bg-white text-indigo-600 shadow-sm'
                                : 'text-gray-600 hover:text-gray-800'
                            }`}
                    >
                        Register
                    </button>
                </div>

                {/* Form Content */}
                <div className="mt-6">
                    {activeTab === 'login' ? <LoginForm /> : <RegisterForm />}
                </div>
            </div>
        </div>
    );
};

export default Hero;
