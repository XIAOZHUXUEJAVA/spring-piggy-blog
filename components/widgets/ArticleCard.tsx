import { Card } from "@/components/ui/Card";
import Image from "next/image";

export function ArticleCard() {
    return (
        <Card className="h-full p-6 flex flex-col justify-between group hover:bg-white/90 transition-colors cursor-pointer">
            <div className="text-xs text-gray-400 font-medium mb-4">最新文章</div>
            <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-100 to-teal-200 shrink-0 overflow-hidden relative flex items-center justify-center text-teal-600">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                    </svg>
                </div>
                <div className="flex flex-col gap-1">
                    <h3 className="text-sm font-bold text-gray-800 line-clamp-1 group-hover:text-teal-600 transition-colors">2025 Blog 的使用引导</h3>
                    <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                        2025-blog-public 项目的使用说明以及注意事项
                    </p>
                </div>
            </div>
            <div className="text-xs text-gray-400 mt-4">2025/11/16</div>
        </Card>
    );
}
