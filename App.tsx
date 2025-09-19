import React, { useState, useCallback, useEffect } from 'react';
import type { VQInput, VQRecord, Challenge } from './types';
import { calculateVQ } from './utils/vqCalculator';
import { getVQAnalysis } from './services/geminiService';
import { authService } from './services/authService';
import { getWeeklyChallenge, getWeekId } from './utils/challengeUtils';
import Header from './components/Header';
import VQInputForm from './components/VQInputForm';
import VQHistoryChart from './components/VQHistoryChart';
import VQAnalysis from './components/VQAnalysis';
import Footer from './components/Footer';
import AuthPage from './components/AuthPage';
import RankDisplay from './components/RankDisplay';
import WeeklyChallenge from './components/WeeklyChallenge';
import Leaderboard from './components/Leaderboard';

const App: React.FC = () => {
    const [currentUser, setCurrentUser] = useState<string | null>(authService.getCurrentUser());
    const [vqRecords, setVqRecords] = useState<VQRecord[]>([]);
    const [points, setPoints] = useState<number>(0);
    const [analysis, setAnalysis] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>('');
    const [isCalculationLocked, setIsCalculationLocked] = useState<boolean>(false);
    
    // Challenge State
    const [currentChallenge, setCurrentChallenge] = useState<Challenge | null>(null);
    const [isChallengeCompleted, setIsChallengeCompleted] = useState<boolean>(false);

    // Leaderboard State
    const [leaderboard, setLeaderboard] = useState<{ username: string, points: number }[]>([]);

    // Load user data on login
    useEffect(() => {
        if (currentUser) {
            const userData = authService.getVQData(currentUser);
            setVqRecords(userData.records);
            setPoints(userData.points);
            
            // Set up daily calculation lock
            const today = new Date().toISOString().split('T')[0];
            if (userData.lastCalculationDate === today) {
                setIsCalculationLocked(true);
            } else {
                setIsCalculationLocked(false);
            }

            // Set up weekly challenge
            const challenge = getWeeklyChallenge();
            const weekId = getWeekId(new Date());
            setCurrentChallenge(challenge);

            if (userData.challengeStatus?.weekId === weekId && userData.challengeStatus?.completed) {
                setIsChallengeCompleted(true);
            } else {
                setIsChallengeCompleted(false);
            }

            // Load leaderboard
            setLeaderboard(authService.getLeaderboardData());

            if (userData.records.length === 0) {
                 setAnalysis("Welcome to your VQ Tracker! Fill out the form to calculate this month's Consumption Quotient and get personalized insights.");
            } else {
                 const latestScore = userData.records[userData.records.length - 1].vq;
                 setAnalysis(`Welcome back! Your latest VQ score was ${latestScore}. Ready to calculate this month's score?`);
            }
        } else {
            // Clear data if logged out
            setVqRecords([]);
            setPoints(0);
            setAnalysis('');
            setCurrentChallenge(null);
            setIsChallengeCompleted(false);
            setLeaderboard([]);
            setIsCalculationLocked(false);
        }
    }, [currentUser]);

    const handleLoginSuccess = (username: string) => {
        setCurrentUser(username);
    };

    const handleLogout = () => {
        authService.logout();
        setCurrentUser(null);
    };
    
    const handleCalculateVQ = useCallback(async (inputs: VQInput) => {
        if (!currentUser) return;

        setIsLoading(true);
        setError('');
        setAnalysis('');

        const newVqScore = calculateVQ(inputs);
        const pointsEarned = newVqScore * 10;
        const newTotalPoints = points + pointsEarned;
        
        const currentMonth = new Date().toLocaleString('default', { month: 'short' });
        const newRecord: VQRecord = { month: currentMonth, vq: newVqScore };

        let updatedRecords;
        const existingRecordIndex = vqRecords.findIndex(r => r.month === currentMonth);
        if (existingRecordIndex > -1) {
            updatedRecords = [...vqRecords];
            updatedRecords[existingRecordIndex] = newRecord;
        } else {
            updatedRecords = [...vqRecords, newRecord];
        }
        setVqRecords(updatedRecords);
        
        const today = new Date().toISOString().split('T')[0];
        const userData = authService.getVQData(currentUser);
        authService.saveVQData(currentUser, { 
            records: updatedRecords, 
            points: newTotalPoints,
            challengeStatus: userData.challengeStatus,
            lastCalculationDate: today
        });
        setPoints(newTotalPoints);
        setLeaderboard(authService.getLeaderboardData());
        setIsCalculationLocked(true);
        
        try {
            const previousScore = vqRecords.length >= 1 && existingRecordIndex === -1 ? vqRecords[vqRecords.length - 1].vq : undefined;
            const aiAnalysis = await getVQAnalysis(newVqScore, previousScore);
            setAnalysis(aiAnalysis);
        } catch (err) {
            console.error("Error getting AI analysis:", err);
            setError("Sorry, I couldn't get an AI analysis. Please try again later.");
            setAnalysis(''); // Clear analysis on error
        } finally {
            setIsLoading(false);
        }

    }, [currentUser, points, vqRecords]);

    const handleCompleteChallenge = () => {
        if (!currentUser || !currentChallenge || isChallengeCompleted) return;

        const newTotalPoints = points + currentChallenge.points;
        const weekId = getWeekId(new Date());
        const userData = authService.getVQData(currentUser);

        authService.saveVQData(currentUser, {
            records: vqRecords,
            points: newTotalPoints,
            challengeStatus: { weekId, completed: true },
            lastCalculationDate: userData.lastCalculationDate
        });

        setPoints(newTotalPoints);
        setIsChallengeCompleted(true);
        setLeaderboard(authService.getLeaderboardData());
    };
    
    if (!currentUser) {
        return <AuthPage onLoginSuccess={handleLoginSuccess} />;
    }

    return (
        <div className="min-h-screen flex flex-col font-sans">
            <Header username={currentUser} points={points} onLogout={handleLogout} />
            <main className="flex-grow container mx-auto p-4 md:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-1 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg animate-fade-in">
                        <h2 className="text-2xl font-bold mb-4 text-slate-700 dark:text-slate-200">Calculate This Month's VQ</h2>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 -mt-2">
                            Remember, you can calculate your score once per day for fair and consistent tracking.
                        </p>
                        <VQInputForm onCalculate={handleCalculateVQ} isLoading={isLoading} isLocked={isCalculationLocked} />
                    </div>
                    <div className="lg:col-span-2 flex flex-col gap-8">
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg animate-fade-in" style={{ animationDelay: '200ms' }}>
                               <h2 className="text-2xl font-bold mb-4 text-slate-700 dark:text-slate-200">Your VQ History</h2>
                               <div className="h-80">
                                 <VQHistoryChart data={vqRecords} />
                               </div>
                            </div>
                             <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg animate-fade-in" style={{ animationDelay: '300ms' }}>
                                <RankDisplay points={points} />
                             </div>
                             {currentChallenge && (
                                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg animate-fade-in" style={{ animationDelay: '400ms' }}>
                                    <WeeklyChallenge 
                                        challenge={currentChallenge}
                                        isCompleted={isChallengeCompleted}
                                        onComplete={handleCompleteChallenge}
                                    />
                                </div>
                             )}
                            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg animate-fade-in" style={{ animationDelay: '500ms' }}>
                                <Leaderboard leaderboardData={leaderboard} currentUser={currentUser} />
                            </div>
                        </div>
                         <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg flex-grow animate-fade-in" style={{ animationDelay: '600ms' }}>
                            <VQAnalysis analysis={analysis} isLoading={isLoading} error={error} />
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default App;