import { Card } from "@/components/ui/Card";

export function RecommendationCard() {
    return (
        <Card className="h-full p-5 flex flex-col justify-between hover:bg-white/90 transition-colors cursor-pointer bg-gradient-to-br from-white/80 to-teal-50/30">
            <div className="text-xs text-gray-400 font-medium tracking-wider">随机推荐</div>
            <div className="flex items-center gap-3 my-1">
                <div className="w-10 h-10 rounded-xl bg-white shrink-0 flex items-center justify-center text-xl shadow-sm border border-gray-100">
                    🏔️
                </div>
                <div className="flex flex-col justify-center">
                    <span className="font-bold text-gray-800 text-sm leading-tight">Igloo Inc.</span>
                    <span className="text-[10px] text-gray-400 leading-tight">Design Studio</span>
                </div>
            </div>
            <p className="text-[10px] text-gray-500 leading-relaxed line-clamp-2">
                真是无法言语的酷炫，无法逾越的高山。
            </p>
        </Card>
    );
}
