
import React from 'react';
import Loader from './Loader';

interface VQAnalysisProps {
    analysis: string;
    isLoading: boolean;
    error: string;
}

const VQAnalysis: React.FC<VQAnalysisProps> = ({ analysis, isLoading, error }) => {
    return (
        <div className="flex flex-col h-full">
            <div className="flex items-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-green-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                <h2 className="text-2xl font-bold text-slate-700 dark:text-slate-200">VQ-AI Insights</h2>
            </div>
            <div className="flex-grow rounded-lg bg-slate-50 dark:bg-slate-700/50 p-4 relative min-h-[150px] overflow-y-auto">
                {isLoading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-white/50 dark:bg-slate-800/50 rounded-lg">
                        <Loader />
                    </div>
                )}
                {error && <p className="text-red-500 dark:text-red-400">{error}</p>}
                {!isLoading && !error && analysis && (
                     <div className="text-slate-600 dark:text-slate-300 space-y-3 leading-relaxed animate-fade-in">
                        {analysis.split('\n\n').map((paragraph, index) => (
                          <p key={index}>{paragraph}</p>
                        ))}
                    </div>
                )}
            </div>
            <p className="text-xs text-slate-400 dark:text-slate-500 text-right mt-2">Powered by Gemini</p>
        </div>
    );
};

export default VQAnalysis;
