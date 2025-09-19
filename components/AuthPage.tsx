import React, { useState } from 'react';
import { authService } from '../services/authService';

interface AuthPageProps {
    onLoginSuccess: (username: string) => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLoginSuccess }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            if (isLogin) {
                const loggedInUser = await authService.login(username, password);
                onLoginSuccess(loggedInUser);
            } else {
                await authService.signup(username, password);
                // Automatically log in after successful signup
                const loggedInUser = await authService.login(username, password);
                onLoginSuccess(loggedInUser);
            }
        } catch (err: any) {
            setError(err.message || 'An error occurred.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 font-sans p-4">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-green-500 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                     </svg>
                    <h1 className="text-3xl font-bold text-slate-800 dark:text-white tracking-tight mt-2">
                        Consumption Quotient Tracker
                    </h1>
                     <p className="text-slate-500 dark:text-slate-400 mt-1">Track your habits. Improve your impact.</p>
                </div>

                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8">
                    <div className="flex border-b border-slate-200 dark:border-slate-700 mb-6">
                        <button onClick={() => setIsLogin(true)} className={`w-1/2 py-3 text-sm font-medium transition-colors ${isLogin ? 'border-b-2 border-green-500 text-green-500' : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'}`}>
                            Login
                        </button>
                         <button onClick={() => setIsLogin(false)} className={`w-1/2 py-3 text-sm font-medium transition-colors ${!isLogin ? 'border-b-2 border-green-500 text-green-500' : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'}`}>
                            Sign Up
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="username" className="block text-sm font-medium text-slate-600 dark:text-slate-300">Username</label>
                            <input
                                type="text"
                                id="username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                                className="mt-1 block w-full bg-slate-100 dark:bg-slate-700 border-slate-200 dark:border-slate-600 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm p-2"
                            />
                        </div>
                        <div>
                            <label htmlFor="password"className="block text-sm font-medium text-slate-600 dark:text-slate-300">Password</label>
                            <input
                                type="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="mt-1 block w-full bg-slate-100 dark:bg-slate-700 border-slate-200 dark:border-slate-600 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm p-2"
                            />
                        </div>
                        {error && <p className="text-red-500 text-sm text-center">{error}</p>}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-slate-400 disabled:cursor-not-allowed transition-all duration-300"
                        >
                            {isLoading ? 'Processing...' : (isLogin ? 'Login' : 'Create Account')}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;
