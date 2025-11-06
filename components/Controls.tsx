import React from 'react';
import { Language, Difficulty } from '../types';

interface ControlsProps {
    language: Language;
    setLanguage: (lang: Language) => void;
    difficulty: Difficulty;
    setDifficulty: (diff: Difficulty) => void;
    onGenerate: () => void;
    isLoading: boolean;
}

export const Controls: React.FC<ControlsProps> = ({ language, setLanguage, difficulty, setDifficulty, onGenerate, isLoading }) => {
    // FIX: Fixed a TypeScript generic inference issue in the OptionButton component.
    // The `selectedValue` prop was incorrectly typed as the generic `T`, causing a type conflict.
    // Changing the type to `string` resolves the inference issue and fixes misleading "missing children" errors.
    function OptionButton<T extends string>({ value, selectedValue, setter, children }: { value: T, selectedValue: string, setter: (val: T) => void, children: React.ReactNode }) {
        return (
            <button
                onClick={() => setter(value)}
                className={`px-4 py-2 rounded-md transition-colors text-sm sm:text-base ${selectedValue === value ? 'bg-blue text-bkg' : 'bg-surface hover:bg-overlay'}`}
            >
                {children}
            </button>
        );
    }
    
    return (
        <div className="bg-surface p-4 rounded-lg flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4 flex-wrap justify-center">
                <div className="flex items-center gap-2 bg-overlay rounded-lg p-1">
                    <OptionButton value="en" selectedValue={language} setter={setLanguage}>English</OptionButton>
                    <OptionButton value="ru" selectedValue={language} setter={setLanguage}>Русский</OptionButton>
                </div>
                <div className="flex items-center gap-2 bg-overlay rounded-lg p-1">
                    <OptionButton value="easy" selectedValue={difficulty} setter={setDifficulty}>Easy</OptionButton>
                    <OptionButton value="medium" selectedValue={difficulty} setter={setDifficulty}>Medium</OptionButton>
                    <OptionButton value="hard" selectedValue={difficulty} setter={setDifficulty}>Hard</OptionButton>
                </div>
            </div>
            <button
                onClick={onGenerate}
                disabled={isLoading}
                className="w-full sm:w-auto bg-mauve text-bkg font-bold px-6 py-3 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
                {isLoading ? 'Generating...' : 'New Lesson'}
            </button>
        </div>
    );
};
