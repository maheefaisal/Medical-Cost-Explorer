import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Activity, Trophy } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] p-8 text-center space-y-12">
      <div className="space-y-6 max-w-3xl">
        <h1 className="text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-pink-500 animate-in fade-in slide-in-from-bottom-4 duration-700">
          Medical Costs, Demystified.
        </h1>
        <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
          Dive into the Kaggle Medical Cost dataset with our playful, interactive explorer.
          Uncover hidden trends, visualize health factors, and challenge your intuition!
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-backwards delay-200">
        <Link href="/dashboard">
          <Button size="lg" className="group text-lg px-8 py-6 rounded-2xl">
            <Activity className="mr-2 h-6 w-6 group-hover:animate-pulse" />
            Start Exploring
          </Button>
        </Link>
        <Link href="/game">
          <Button variant="secondary" size="lg" className="group text-lg px-8 py-6 rounded-2xl">
            <Trophy className="mr-2 h-6 w-6 group-hover:rotate-12 transition-transform" />
            Play the Game
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 w-full max-w-5xl">
        {[
          { icon: "📊", title: "Visual Insights", desc: "Interactive charts making data easy to digest." },
          { icon: "🎮", title: "Gamified Learning", desc: "Test your skills by guessing medical costs." },
          { icon: "💡", title: "Smart Filters", desc: "Slice and dice data by age, region, and habits." },
        ].map((feature, i) => (
          <div key={i} className="p-6 bg-white/50 backdrop-blur-sm rounded-3xl border border-white/40 shadow-sm hover:shadow-md transition-shadow">
            <div className="text-4xl mb-4">{feature.icon}</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
            <p className="text-gray-600">{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
