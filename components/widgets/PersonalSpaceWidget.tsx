import { Card } from "@/components/ui/Card";
import { User, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function PersonalSpaceWidget() {
    return (
        <Link href="https://piggyportfolio.netlify.app/" target="_blank" className="block h-full">
            <Card className="h-full flex flex-col items-center justify-center relative overflow-hidden group cursor-pointer bg-gradient-to-br from-teal-50 to-emerald-50 border-white/60">

                {/* Decorative background elements */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-teal-200/30 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 transition-transform group-hover:scale-125" />
                <div className="absolute bottom-0 left-0 w-20 h-20 bg-emerald-200/30 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2 transition-transform group-hover:scale-125" />

                <div className="relative z-10 flex flex-col items-center gap-3">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm text-teal-600 group-hover:scale-110 transition-transform duration-300">
                        <User className="w-6 h-6" />
                    </div>
                    <div className="flex items-center gap-1 text-gray-700 font-bold text-lg">
                        <span>个人空间</span>
                        <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-teal-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>
                    <p className="text-xs text-gray-400 font-medium">Piggy Portfolio</p>
                </div>
            </Card>
        </Link>
    );
}
