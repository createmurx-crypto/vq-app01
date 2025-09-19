import React from 'react';

interface LeaderboardProps {
    leaderboardData: { username: string; points: number }[];
    currentUser: string;
}

const Leaderboard: React.FC<LeaderboardProps> = ({ leaderboardData, currentUser }) => {
    const topUsers = leaderboardData.slice(0, 10);
    const currentUserRank = leaderboardData.findIndex(u => u.username === currentUser) + 1;

    const RankIcon = ({ rank }: { rank: number }) => {
        if (rank === 1) return <span title="1st Place">🥇</span>;
        if (rank === 2) return <span title="2nd Place">🥈</span>;
        if (rank === 3) return <span title="3rd Place">🥉</span>;
        return <span className="text-slate-400 font-bold w-6 text-center">{rank}</span>;
    };

    return (
        <div className="flex flex-col h-full">
            <div className="flex items-center mb-4">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-green-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <h2 className="text-2xl font-bold text-slate-700 dark:text-slate-200">Global Eco-Leaders</h2>
            </div>
            <div className="flex-grow overflow-y-auto pr-2">
                <ul className="space-y-2">
                    {topUsers.map((user, index) => (
                        <li key={user.username} className={`flex items-center justify-between p-3 rounded-lg transition-colors ${user.username === currentUser ? 'bg-green-100 dark:bg-green-900/50' : 'bg-slate-50 dark:bg-slate-700/50'}`}>
                            <div className="flex items-center gap-3">
                                <RankIcon rank={index + 1} />
                                <span className="font-medium text-slate-700 dark:text-slate-200">{user.username}</span>
                            </div>
                            <span className="font-bold text-green-600 dark:text-green-400">{user.points.toLocaleString()} pts</span>
                        </li>
                    ))}
                </ul>
            </div>
             {currentUserRank > 10 && leaderboardData[currentUserRank - 1] && (
                <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-700">
                     <div className="flex items-center justify-between p-3 rounded-lg bg-green-100 dark:bg-green-900/50">
                        <div className="flex items-center gap-3">
                           <RankIcon rank={currentUserRank} />
                            <span className="font-medium text-slate-700 dark:text-slate-200">{currentUser} (You)</span>
                        </div>
                        <span className="font-bold text-green-600 dark:text-green-400">{leaderboardData[currentUserRank - 1].points.toLocaleString()} pts</span>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Leaderboard;