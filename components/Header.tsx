import React from 'react';

interface HeaderProps {
    username: string;
    points: number;
    onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ username, points, onLogout }) => {
    return (
        <header className="bg-white dark:bg-slate-800/50 shadow-md backdrop-blur-sm sticky top-0 z-10">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between py-4">
                    <div className="flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-500 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        <h1 className="text-3xl font-bold text-slate-800 dark:text-white tracking-tight">
                            Consumption Quotient <span className="text-green-500">(VQ)</span> Tracker
                        </h1>
                    </div>
                    <div className="flex items-center gap-4">
                         <div className="flex items-center gap-2 bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300 px-3 py-1.5 rounded-full">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <span className="text-sm font-bold">{points.toLocaleString()} Points</span>
                        </div>
                        <span className="text-sm text-slate-600 dark:text-slate-300 hidden sm:block">
                            Welcome, <span className="font-bold">{username}</span>!
                        </span>
                        <button 
                            onClick={onLogout}
                            className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-green-500"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;