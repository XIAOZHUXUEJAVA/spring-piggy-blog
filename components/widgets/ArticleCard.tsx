import { Card } from "@/components/ui/Card";
import Link from "next/link";

export function ArticleCard() {
    return (
        <Link href="https://piggyblog.xyz/blog/opencode_modelscope" target="_blank" className="block h-full">
            <Card className="h-full p-6 flex flex-col justify-between group cursor-pointer bg-gradient-to-br from-white/80 to-teal-50/30 hover:bg-white/90 transition-all duration-300 relative overflow-hidden">

                {/* Subtle decorative background elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-teal-100/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 transition-transform group-hover:scale-110" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-50/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 transition-transform group-hover:scale-110" />

                <div className="relative z-10">
                    <div className="text-xs text-gray-400 font-medium mb-4 tracking-wider flex items-center justify-between">
                        <span>最新文章</span>
                        <span className="text-[10px] bg-teal-50 text-teal-600 px-2 py-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">New</span>
                    </div>
                    <div className="flex gap-4 items-start">
                        <div className="w-12 h-12 rounded-2xl bg-white/80 backdrop-blur-sm border border-white/50 shrink-0 overflow-hidden flex items-center justify-center text-teal-600 shadow-sm group-hover:scale-105 transition-transform duration-300">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                            </svg>
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <h3 className="text-sm font-bold text-gray-800 group-hover:text-teal-600 transition-colors">OpenCode 集成 ModelScope</h3>
                            <p className="text-xs text-gray-500 leading-relaxed">
                                OpenCode 插件集成 ModelScope 模型服务的详细说明与使用指南
                            </p>
                        </div>
                    </div>
                </div>
                <div className="relative z-10 text-[10px] text-gray-400 mt-4 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-400/50"></span>
                    2025/11/20
                </div>
            </Card>
        </Link>
    );
}
