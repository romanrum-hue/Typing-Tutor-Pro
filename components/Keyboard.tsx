
import React from 'react';
import { KeyLayout } from '../types';
import { FINGER_COLORS } from '../constants';

interface KeyboardProps {
    layout: KeyLayout[][];
    highlightKey: string | null;
    errorKey: string | null;
}

const Key: React.FC<{ keyData: KeyLayout, isHighlighted: boolean, isError: boolean }> = ({ keyData, isHighlighted, isError }) => {
    const sizeClasses = {
        small: 'w-12 h-12',
        medium: 'w-20 h-12',
        large: 'w-24 h-12',
        xlarge: 'w-32 h-12',
        xxlarge: 'flex-grow h-14',
    };

    const fingerColorClass = FINGER_COLORS[keyData.finger] || 'border-surface';

    const baseClasses = `flex items-center justify-center rounded-md transition-all duration-100 ease-in-out transform border-b-4 ${fingerColorClass} m-1.5`;
    const stateClasses = isError
        ? 'bg-red text-bkg scale-95'
        : isHighlighted
        ? 'bg-blue text-bkg scale-110 -translate-y-1'
        : 'bg-surface text-text hover:bg-overlay';
    
    let displayKey = keyData.key;
    if (displayKey.length > 1) {
        displayKey = displayKey.charAt(0).toUpperCase() + displayKey.slice(1);
    }

    return (
        <div className={`${sizeClasses[keyData.size || 'small']} ${baseClasses} ${stateClasses} ${keyData.key === ' ' ? 'w-1/2' : ''}`}>
            <span className="text-base font-semibold">{displayKey}</span>
        </div>
    );
};

export const Keyboard: React.FC<KeyboardProps> = ({ layout, highlightKey, errorKey }) => {
    
    return (
        <div className="w-full mx-auto p-2 bg-bkg rounded-lg">
            {layout.map((row, rowIndex) => (
                <div key={rowIndex} className="flex justify-center">
                    {row.map((keyData) => (
                        <Key
                            key={keyData.key}
                            keyData={keyData}
                            isHighlighted={keyData.key === highlightKey || (highlightKey === ' ' && keyData.key === ' ')}
                            isError={keyData.key === errorKey}
                        />
                    ))}
                </div>
            ))}
        </div>
    );
};
