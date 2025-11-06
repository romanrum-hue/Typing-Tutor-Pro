
import React from 'react';
import { Stats as StatsType } from '../types';
import { RestartIcon } from './icons/RestartIcon';

interface StatsProps {
    stats: StatsType;
    onRestart: () => void;
    onNewLesson: () => void;
}

const StatCard: React.FC<{ label: string, value: string | number, unit?: string, colorClass: string }> = ({ label, value, unit, colorClass }) => (
    <div className="bg-surface p-6 rounded-lg text-center flex-1 min-w-[120px]">
        <p className="text-subtle text-sm uppercase tracking-wider">{label}</p>
        <p className={`text-4xl font-bold ${colorClass}`}>
            {value}
            {unit && <span className="text-2xl text-muted ml-1">{unit}</span>}
        </p>
    </div>
);

export const Stats: React.FC<StatsProps> = ({ stats, onRestart, onNewLesson }) => {
    return (
        <div className="bg-overlay p-8 rounded-lg flex flex-col items-center gap-6 animate-fade-in">
            <h2 className="text-3xl font-bold text-rosewater">Lesson Complete!</h2>
            <div className="flex flex-wrap justify-center gap-4 w-full">
                <StatCard label="WPM" value={stats.wpm} colorClass="text-sky" />
                <StatCard label="Accuracy" value={stats.accuracy} unit="%" colorClass="text-green" />
                <StatCard label="Time" value={stats.time} unit="s" colorClass="text-yellow" />
            </div>
            <div className="flex items-center gap-4 mt-4">
                <button
                    onClick={onRestart}
                    className="bg-surface text-text font-bold px-6 py-3 rounded-lg hover:bg-muted transition-colors flex items-center gap-2"
                >
                    <RestartIcon />
                    Try Again
                </button>
                <button
                    onClick={onNewLesson}
                    className="bg-mauve text-bkg font-bold px-6 py-3 rounded-lg hover:opacity-90 transition-opacity"
                >
                    New Lesson
                </button>
            </div>
        </div>
    );
};
