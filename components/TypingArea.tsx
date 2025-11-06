
import React from 'react';

interface TypingAreaProps {
    text: string;
    userInput: string;
    currentIndex: number;
    errorIndex: number | null;
}

export const TypingArea: React.FC<TypingAreaProps> = ({ text, userInput, currentIndex, errorIndex }) => {
    return (
        <div className="bg-surface p-8 rounded-lg text-3xl leading-relaxed tracking-wider font-mono select-none">
            {text.split('').map((char, index) => {
                let colorClass = 'text-muted';
                if (index < currentIndex) {
                    colorClass = userInput[index] === text[index] ? 'text-green' : 'text-red bg-maroon/50';
                }
                
                const isCursor = index === currentIndex;
                const isError = index === errorIndex;

                return (
                    <span key={index} className={`relative ${colorClass} ${isError ? 'text-red' : ''}`}>
                         {isCursor && <span className="absolute top-0 left-0 h-full w-full bg-blue/20 rounded-sm animate-pulse"></span>}
                         {isCursor && <span className="absolute -bottom-1 left-0 h-0.5 w-full bg-blue"></span>}
                        <span className={`${isError ? 'text-red' : ''}`}>{char === ' ' && isCursor ? ' ' : char}</span>
                    </span>
                );
            })}
        </div>
    );
};
