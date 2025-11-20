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
        <div className="relative">
            <div className="absolute -top-3 -right-3 bg-pink-200 text-pink-600 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                2349
            </div>
            <button className="w-12 h-12 rounded-full bg-white/60 backdrop-blur-md border border-white/40 flex items-center justify-center text-pink-400 shadow-sm hover:bg-white hover:scale-105 transition-all">
                <Heart className="w-6 h-6 fill-pink-400" />
            </button>
        </div>
    );
}
