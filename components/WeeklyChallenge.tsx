import React from 'react';
import type { Challenge } from '../types';

interface WeeklyChallengeProps {
    challenge: Challenge;
    isCompleted: boolean;
    onComplete: () => void;
}

const WeeklyChallenge: React.FC<WeeklyChallengeProps> = ({ challenge, isCompleted, onComplete }) => {
    return (
        <div className="flex flex-col h-full">
             <div className="flex items-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-green-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <h2 className="text-2xl font-bold text-slate-700 dark:text-slate-200">This Week's Challenge</h2>
            </div>
            <div className="flex-grow flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-700/50 p-4 rounded-lg text-center">
                <div className="mb-3">
                    <challenge.icon className="h-16 w-16 text-green-500 mx-auto" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-white">{challenge.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 flex-grow">{challenge.description}</p>
                <div className="w-full mt-4">
                     <button
                        onClick={onComplete}
                        disabled={isCompleted}
                        className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-green-400 dark:disabled:bg-green-800 disabled:cursor-not-allowed transition-all duration-300"
                    >
                        {isCompleted ? (
                             <>
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                                <span>Completed!</span>
                            </>
                        ) : (
                            `Complete for ${challenge.points} Points`
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default WeeklyChallenge;