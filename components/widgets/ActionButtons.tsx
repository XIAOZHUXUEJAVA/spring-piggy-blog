import { PenTool, Heart } from "lucide-react";

export function WriteArticleButton() {
    return (
        <button className="bg-teal-500 text-white rounded-2xl px-4 py-2 flex items-center gap-2 font-bold text-sm shadow-lg shadow-teal-200 hover:bg-teal-600 transition-colors">
            <PenTool className="w-4 h-4" />
            写文章
        </button>
    );
}

export function LikeButton() {
    return (
        <div className="relative group">
            <div className="absolute -top-2 -right-2 bg-[#ffebf5] text-[#ff4d9e] text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm z-10 border border-[#ffebf5] flex items-center justify-center min-w-[32px]">
                2349
            </div>
            <button className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-[#ff4d9e] shadow-[0_4px_12px_rgba(0,0,0,0.05)] hover:shadow-md hover:scale-105 transition-all duration-300">
                <Heart className="w-6 h-6 fill-[#ff4d9e]" />
            </button>
        </div>
    );
}
