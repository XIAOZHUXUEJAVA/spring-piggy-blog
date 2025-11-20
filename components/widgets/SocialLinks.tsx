import { Card } from "@/components/ui/Card";
import { Github, Mail } from "lucide-react";
import Link from "next/link";

export function SocialLinks() {
    return (
        <div className="flex gap-3 h-full">
            <Link
                href="https://github.com/XIAOZHUXUEJAVA/"
                target="_blank"
                className="flex-1 bg-gray-900 text-white rounded-2xl px-4 py-3 flex items-center justify-center gap-2 font-bold text-sm shadow-lg shadow-gray-300 hover:scale-105 transition-transform active:scale-95 min-w-0"
            >
                <Github className="w-5 h-5 shrink-0" />
                <span className="truncate">Github</span>
            </Link>
            <button className="flex-1 bg-[#eaf5ff] text-[#1e80ff] rounded-2xl px-4 py-3 flex items-center justify-center gap-2 font-bold text-sm shadow-sm hover:bg-blue-100 transition-colors active:scale-95 min-w-0">
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M11.64 5.93l1.43 1.13-4.96 5.61-1.43-1.13 4.96-5.61zm-3.53 10.74l1.43 1.13-4.96 5.61-1.43-1.13 4.96-5.61zm12.36-10.74l1.43 1.13-4.96 5.61-1.43-1.13 4.96-5.61z" />
                    <path d="M15.08 10.04l-3.44 4.07-3.44-4.07h6.88z" />
                    <path d="M2 2h20v20H2z" fill="none" />
                    <path d="M12 2L2 12l10 10 10-10L12 2zm0 3.8l6.2 6.2-6.2 6.2-6.2-6.2 6.2-6.2z" fill="none" />
                </svg>
                <span className="truncate">稀土掘金</span>
            </button>
            <button className="bg-white/60 backdrop-blur-md border border-white/40 rounded-2xl w-14 flex items-center justify-center text-gray-500 shadow-sm hover:bg-white hover:text-teal-500 transition-all active:scale-95 shrink-0">
                <Mail className="w-5 h-5" />
            </button>
        </div>
    );
}
