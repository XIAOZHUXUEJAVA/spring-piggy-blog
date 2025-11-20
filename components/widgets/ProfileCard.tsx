import { Card } from "@/components/ui/Card";

export function ProfileCard() {
    return (
        <Card className="flex flex-col items-center justify-center text-center p-8 h-full relative overflow-hidden">
            {/* Decorative background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-teal-200/30 blur-3xl rounded-full pointer-events-none" />

            <div className="relative w-24 h-24 rounded-full bg-gradient-to-b from-orange-100 to-orange-50 mb-6 border-4 border-white shadow-sm flex items-center justify-center overflow-hidden">
                <span className="text-4xl">🧑‍💻</span>
            </div>
            <h2 className="text-xl text-gray-500 mb-2 font-[family-name:var(--font-averia)]">Good Afternoon</h2>
            <h1 className="text-3xl text-gray-800 leading-tight font-[family-name:var(--font-averia)]">
                I'm <span className="text-teal-500 relative inline-block">
                    xiaozhu
                    <svg className="absolute -bottom-1 left-0 w-full h-2 text-teal-200 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                        <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="none" />
                    </svg>
                </span> , Nice to
                <br />
                meet you!
            </h1>
        </Card>
    );
}
