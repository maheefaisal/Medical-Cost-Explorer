import { GuessTheCost } from '@/components/game/GuessTheCost';

export default function GamePage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] p-4 sm:p-8">
            <div className="text-center mb-8 space-y-2">
                <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
                    Medical Logic Puzzle
                </h1>
                <p className="text-gray-600 max-w-lg mx-auto">
                    Can you guess the medical bill based on age, BMI, and habits? Test your intuition against the data!
                </p>
            </div>

            <div className="w-full max-w-lg">
                <GuessTheCost />
            </div>
        </div>
    );
}
