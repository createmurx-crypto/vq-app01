import React from 'react';
import { ranks, getCurrentRankInfo } from '../utils/rankUtils';

interface RankDisplayProps {
    points: number;
}

const RankDisplay: React.FC<RankDisplayProps> = ({ points }) => {
    const { currentRank, nextRank, progress } = getCurrentRankInfo(points);

    return (
        <div className="flex flex-col h-full">
            <div className="flex items-center mb-4">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-green-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h2 className="text-2xl font-bold text-slate-700 dark:text-slate-200">Your Eco Rank</h2>
            </div>

            <div className="flex-grow flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-700/50 p-4 rounded-lg text-center">
                <div className="mb-3">
                    <currentRank.icon className="h-20 w-20 text-green-500 mx-auto" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white">{currentRank.name}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{currentRank.description}</p>
                
                <div className="w-full mt-6">
                    <div className="flex justify-between items-center text-xs text-slate-500 dark:text-slate-400 mb-1">
                        <span>{currentRank.points.toLocaleString()} pts</span>
                        <span>{nextRank ? `${nextRank.points.toLocaleString()} pts` : 'Max Rank!'}</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-2.5">
                        <div 
                            className="bg-green-500 h-2.5 rounded-full transition-all duration-500" 
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>
                     <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                        {nextRank ? `${(nextRank.points - points).toLocaleString()} points to ${nextRank.name}` : 'You are an Eco-Champion!'}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default RankDisplay;
