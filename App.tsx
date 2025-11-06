
import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Controls } from './components/Controls';
import { TypingArea } from './components/TypingArea';
import { Keyboard } from './components/Keyboard';
import { Stats } from './components/Stats';
import { Spinner } from './components/Spinner';
import { generateLesson } from './services/geminiService';
import { Language, Difficulty, Stats as StatsType } from './types';
import { enLayout, ruLayout } from './constants';

const LOCAL_STORAGE_KEY = 'typingTutorState';

const App: React.FC = () => {
    const [language, setLanguage] = useState<Language>('en');
    const [difficulty, setDifficulty] = useState<Difficulty>('easy');
    const [lessonText, setLessonText] = useState<string>('');
    const [userInput, setUserInput] = useState<string>('');
    const [currentIndex, setCurrentIndex] = useState<number>(0);
    const [errorIndex, setErrorIndex] = useState<number | null>(null);
    const [status, setStatus] = useState<'waiting' | 'typing' | 'finished'>('waiting');
    const [stats, setStats] = useState<StatsType>({ wpm: 0, accuracy: 0, time: 0 });
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [startTime, setStartTime] = useState<number | null>(null);
    const [errorCount, setErrorCount] = useState<number>(0);

    // Load state from localStorage on initial render
    useEffect(() => {
        try {
            const savedStateJSON = localStorage.getItem(LOCAL_STORAGE_KEY);
            if (savedStateJSON) {
                const savedState = JSON.parse(savedStateJSON);
                if (savedState && savedState.status === 'typing') {
                    setLanguage(savedState.language);
                    setDifficulty(savedState.difficulty);
                    setLessonText(savedState.lessonText);
                    setUserInput(savedState.userInput);
                    setCurrentIndex(savedState.currentIndex);
                    setStatus(savedState.status);
                    setStartTime(savedState.startTime);
                    setErrorCount(savedState.errorCount);
                } else {
                     localStorage.removeItem(LOCAL_STORAGE_KEY);
                }
            }
        } catch (error) {
            console.error("Failed to load state from localStorage", error);
            localStorage.removeItem(LOCAL_STORAGE_KEY);
        }
    }, []);

    // Save state to localStorage whenever it changes
    useEffect(() => {
        if (status === 'typing' && lessonText) {
            const stateToSave = {
                language,
                difficulty,
                lessonText,
                userInput,
                currentIndex,
                status,
                startTime,
                errorCount,
            };
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(stateToSave));
        } else {
            // Clear saved state if the lesson is not in progress or is finished
            localStorage.removeItem(LOCAL_STORAGE_KEY);
        }
    }, [language, difficulty, lessonText, userInput, currentIndex, status, startTime, errorCount]);


    const handleLessonGeneration = useCallback(async () => {
        setIsLoading(true);
        setStatus('waiting');
        setUserInput('');
        setCurrentIndex(0);
        setErrorIndex(null);
        setStats({ wpm: 0, accuracy: 0, time: 0 });
        setErrorCount(0);
        setStartTime(null);
        try {
            const text = await generateLesson(language, difficulty);
            setLessonText(text);
        } catch (error) {
            console.error("Failed to generate lesson:", error);
            setLessonText("Error generating lesson. Please try again.");
        } finally {
            setIsLoading(false);
        }
    }, [language, difficulty]);

    const resetLesson = useCallback(() => {
        setStatus('waiting');
        setUserInput('');
        setCurrentIndex(0);
        setErrorIndex(null);
        setStats({ wpm: 0, accuracy: 0, time: 0 });
        setErrorCount(0);
        setStartTime(null);
    }, []);

    const calculateStats = useCallback(() => {
        if (!startTime) return;

        const endTime = Date.now();
        const timeSeconds = (endTime - startTime) / 1000;
        const wordsTyped = lessonText.length / 5;
        const wpm = timeSeconds > 0 ? Math.round((wordsTyped / timeSeconds) * 60) : 0;
        const accuracy = Math.round(((lessonText.length - errorCount) / lessonText.length) * 100);

        setStats({ wpm, accuracy: Math.max(0, accuracy), time: parseFloat(timeSeconds.toFixed(2)) });
    }, [lessonText, startTime, errorCount]);

    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        if (status === 'finished' || isLoading || !lessonText) {
            return;
        }

        const { key } = e;

        // Start typing
        if (status === 'waiting' && currentIndex === 0 && key.length === 1) {
            setStatus('typing');
            setStartTime(Date.now());
        }
        
        // Prevent default for keys that might have browser functions (e.g., ', space)
        if (key.length === 1) {
            e.preventDefault();
        }

        if (key === lessonText[currentIndex]) {
            setErrorIndex(null);
            setUserInput(prev => prev + key);
            const newIndex = currentIndex + 1;
            setCurrentIndex(newIndex);
            
            if (newIndex === lessonText.length) {
                setStatus('finished');
                calculateStats();
            }
        } else if (key.length === 1 && status === 'typing') { // Only count printable characters as errors and only when typing
            setErrorIndex(currentIndex);
            setErrorCount(prev => prev + 1);
        }

    }, [currentIndex, lessonText, status, isLoading, calculateStats]);

    useEffect(() => {
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [handleKeyDown]);

    return (
        <div className="min-h-screen bg-bkg flex flex-col items-center p-4 sm:p-8">
            <Header />
            <div className="w-full max-w-5xl mx-auto flex flex-col gap-8">
                {status === 'finished' ? (
                    <Stats stats={stats} onRestart={resetLesson} onNewLesson={handleLessonGeneration}/>
                ) : (
                    <Controls
                        language={language}
                        setLanguage={setLanguage}
                        difficulty={difficulty}
                        setDifficulty={setDifficulty}
                        onGenerate={handleLessonGeneration}
                        isLoading={isLoading}
                    />
                )}

                <div className="relative">
                    {isLoading && <Spinner />}
                    {lessonText && !isLoading && (
                        <TypingArea
                            text={lessonText}
                            userInput={userInput}
                            currentIndex={currentIndex}
                            errorIndex={errorIndex}
                        />
                    )}
                    {!lessonText && !isLoading && (
                         <div className="h-40 flex items-center justify-center bg-surface rounded-lg text-muted">
                            Select language and difficulty to start a new lesson.
                         </div>
                    )}
                </div>
                <Keyboard
                    layout={language === 'en' ? enLayout : ruLayout}
                    highlightKey={status !== 'finished' ? lessonText[currentIndex]?.toLowerCase() : null}
                    errorKey={errorIndex !== null ? lessonText[errorIndex]?.toLowerCase() : null}
                />
            </div>
             <footer className="text-center text-muted text-sm mt-12">
                <p>Powered by Gemini. Built with React & Tailwind CSS.</p>
            </footer>
        </div>
    );
};

export default App;
