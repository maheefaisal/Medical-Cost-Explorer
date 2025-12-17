"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { MedicalRecord, generateMockData } from '@/data/mockData';

export const GuessTheCost = () => {
    const [currentRecord, setCurrentRecord] = useState<MedicalRecord>(() => generateMockData()[0]);
    const [userGuess, setUserGuess] = useState<string>('');
    const [hasGuessed, setHasGuessed] = useState(false);
    const [score, setScore] = useState(0);
    const [feedback, setFeedback] = useState<'high' | 'low' | 'correct' | null>(null);

    const handleNext = () => {
        setCurrentRecord(generateMockData()[Math.floor(Math.random() * 500)]);
        setUserGuess('');
        setHasGuessed(false);
        setFeedback(null);
    };

    const handleGuess = () => {
        const guess = parseFloat(userGuess);
        if (isNaN(guess)) return;

        setHasGuessed(true);
        const diff = Math.abs(guess - currentRecord.charges);
        const errorMargin = currentRecord.charges * 0.1; // 10% margin

        if (diff <= errorMargin) {
            setFeedback('correct');
            setScore(s => s + 100);
        } else if (guess > currentRecord.charges) {
            setFeedback('high');
        } else {
            setFeedback('low');
        }
    };

    return (
        <Card className="max-w-md mx-auto relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4">
                <Badge variant="purple" className="text-lg px-4 py-1">Score: {score}</Badge>
            </div>

            <h2 className="text-2xl font-bold mb-6 text-brand-700">Guess the Cost!</h2>

            <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center border-b pb-2">
                    <span className="text-gray-500">Age</span>
                    <span className="font-bold text-lg">{currentRecord.age}</span>
                </div>
                <div className="flex justify-between items-center border-b pb-2">
                    <span className="text-gray-500">BMI</span>
                    <Badge variant={currentRecord.bmi > 30 ? 'red' : 'green'}>{currentRecord.bmi}</Badge>
                </div>
                <div className="flex justify-between items-center border-b pb-2">
                    <span className="text-gray-500">Smoker</span>
                    <Badge variant={currentRecord.smoker ? 'red' : 'green'}>
                        {currentRecord.smoker ? 'Yes' : 'No'}
                    </Badge>
                </div>
                <div className="flex justify-between items-center border-b pb-2">
                    <span className="text-gray-500">Children</span>
                    <span className="font-bold">{currentRecord.children}</span>
                </div>
            </div>

            <div className="space-y-4">
                {!hasGuessed ? (
                    <div className="flex gap-2">
                        <input
                            type="number"
                            value={userGuess}
                            onChange={(e) => setUserGuess(e.target.value)}
                            placeholder="Enter amount ($)"
                            className="flex-1 px-4 py-2 rounded-full border-2 border-brand-200 focus:border-brand-500 outline-none text-lg"
                        />
                        <Button onClick={handleGuess} disabled={!userGuess}>Guess</Button>
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center space-y-4"
                    >
                        <div className="text-3xl font-bold text-brand-900">
                            ${currentRecord.charges.toLocaleString()}
                        </div>

                        {feedback === 'correct' && <div className="text-green-500 font-bold text-xl">Spot on! 🎉</div>}
                        {feedback === 'high' && <div className="text-pink-500 font-bold">Too high! 📉</div>}
                        {feedback === 'low' && <div className="text-pink-500 font-bold">Too low! 📈</div>}

                        <Button variant="outline" onClick={handleNext} className="w-full">Next Patient</Button>
                    </motion.div>
                )}
            </div>
        </Card>
    );
};
