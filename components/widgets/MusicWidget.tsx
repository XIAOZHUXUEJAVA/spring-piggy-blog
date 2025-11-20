import { Card } from "@/components/ui/Card";
import { Music, Play } from "lucide-react";

export function MusicWidget() {
    return (
        <Card className="h-full p-4 flex items-center gap-4 !rounded-full pr-3 bg-white/60 backdrop-blur-xl border-white/50 shadow-sm hover:shadow-md transition-all group cursor-pointer">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-teal-500 flex items-center justify-center text-white shrink-0 shadow-teal-200 shadow-lg group-hover:scale-110 transition-transform">
                <Music className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
                <div className="text-xs text-gray-500 font-medium mb-1.5 flex justify-between">
                    <span>随机音乐</span>
                    <span className="text-[10px] text-gray-400">02:14</span>
                </div>
                <div className="h-1.5 bg-gray-200/50 rounded-full overflow-hidden">
                    <div className="h-full w-1/3 bg-teal-400 rounded-full animate-pulse" />
                </div>
            </div>
            <button className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-teal-500 hover:scale-110 hover:shadow-md transition-all active:scale-95">
                <Play className="w-4 h-4 fill-current ml-0.5" />
            </button>
        </Card>
    );
}
