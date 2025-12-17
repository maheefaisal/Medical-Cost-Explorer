import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-md border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <Link href="/" className="flex items-center gap-2">
                        <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-pink-500 hover:opacity-80 transition-opacity">
                            HealthExplore
                        </span>
                    </Link>

                    <div className="flex gap-4">
                        <Link href="/dashboard">
                            <Button variant="ghost" size="sm">Dashboard</Button>
                        </Link>
                        <Link href="/game">
                            <Button variant="ghost" size="sm">Game</Button>
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};
