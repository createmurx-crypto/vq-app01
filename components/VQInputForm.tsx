import React, { useState } from 'react';
import type { VQInput } from '../types';

interface VQInputFormProps {
    onCalculate: (inputs: VQInput) => void;
    isLoading: boolean;
    isLocked: boolean;
}

const VQInputForm: React.FC<VQInputFormProps> = ({ onCalculate, isLoading, isLocked }) => {
    const [inputs, setInputs] = useState<VQInput>({
        shopping: 2,
        foodWaste: 15,
        energyUsage: 'medium',
        transportation: 'public',
        recycling: 75,
    });

    const handleChange = <T,>(name: keyof VQInput, value: T) => {
        setInputs(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onCalculate(inputs);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div>
                <label htmlFor="shopping" className="block text-sm font-medium text-slate-600 dark:text-slate-300">Non-Essential Items Purchased</label>
                <input
                    type="number"
                    id="shopping"
                    min="0"
                    max="20"
                    value={inputs.shopping}
                    onChange={(e) => handleChange('shopping', parseInt(e.target.value))}
                    className="mt-1 block w-full bg-slate-100 dark:bg-slate-700 border-slate-200 dark:border-slate-600 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm p-2"
                />
            </div>

            <div>
                <label htmlFor="foodWaste" className="block text-sm font-medium text-slate-600 dark:text-slate-300">Food Waste (%) <span className="font-bold text-green-500">{inputs.foodWaste}%</span></label>
                <input
                    type="range"
                    id="foodWaste"
                    min="0"
                    max="100"
                    step="5"
                    value={inputs.foodWaste}
                    onChange={(e) => handleChange('foodWaste', parseInt(e.target.value))}
                    className="mt-1 w-full h-2 bg-slate-200 dark:bg-slate-600 rounded-lg appearance-none cursor-pointer accent-green-600"
                />
            </div>
            
            <div>
                 <label className="block text-sm font-medium text-slate-600 dark:text-slate-300">Home Energy Usage</label>
                 <div className="mt-2 grid grid-cols-3 gap-3">
                    {(['low', 'medium', 'high'] as const).map(option => (
                        <button type="button" key={option} onClick={() => handleChange('energyUsage', option)} className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${inputs.energyUsage === option ? 'bg-green-600 text-white shadow' : 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600'}`}>
                            {option.charAt(0).toUpperCase() + option.slice(1)}
                        </button>
                    ))}
                 </div>
            </div>

            <div>
                 <label className="block text-sm font-medium text-slate-600 dark:text-slate-300">Primary Transportation</label>
                 <div className="mt-2 grid grid-cols-3 gap-3">
                    {(['walk_bike', 'public', 'car'] as const).map(option => (
                        <button type="button" key={option} onClick={() => handleChange('transportation', option)} className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${inputs.transportation === option ? 'bg-green-600 text-white shadow' : 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600'}`}>
                            {option.replace('_', ' / ')}
                        </button>
                    ))}
                 </div>
            </div>

            <div>
                <label htmlFor="recycling" className="block text-sm font-medium text-slate-600 dark:text-slate-300">Recycling Consistency (%) <span className="font-bold text-green-500">{inputs.recycling}%</span></label>
                <input
                    type="range"
                    id="recycling"
                    min="0"
                    max="100"
                    step="5"
                    value={inputs.recycling}
                    onChange={(e) => handleChange('recycling', parseInt(e.target.value))}
                    className="mt-1 w-full h-2 bg-slate-200 dark:bg-slate-600 rounded-lg appearance-none cursor-pointer accent-green-600"
                />
            </div>

            <button
                type="submit"
                disabled={isLoading || isLocked}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-slate-400 disabled:cursor-not-allowed transition-all duration-300"
            >
                {isLoading ? 'Analyzing...' : isLocked ? 'Calculated for today' : 'Calculate & Analyze VQ'}
            </button>
            {isLocked && (
                <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-4">
                    You can calculate your VQ score once per day. Come back tomorrow for a new analysis!
                </p>
            )}
        </form>
    );
};

export default VQInputForm;