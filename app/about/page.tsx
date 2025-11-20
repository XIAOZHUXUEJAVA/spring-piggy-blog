import { Card } from "@/components/ui/Card";
import Link from "next/link";
import { ArrowLeft, Sparkles, Code, Heart } from "lucide-react";

export default function AboutPage() {
    return (
        <main className="min-h-screen p-8 flex items-center justify-center relative overflow-hidden">
            {/* Global Background Gradient (matches home) */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,#e0f7fa_0%,#f0fdf4_50%,#f0f9ff_100%)] -z-20" />

            <div className="max-w-3xl w-full relative z-10">
                <Link href="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-teal-600 mb-8 transition-all hover:-translate-x-1 font-medium group">
                    <div className="w-8 h-8 rounded-full bg-white/50 flex items-center justify-center group-hover:bg-white shadow-sm transition-colors">
                        <ArrowLeft className="w-4 h-4" />
                    </div>
                    <span>返回首页</span>
                </Link>

                <Card className="p-12 bg-white/70 backdrop-blur-xl border-white/60 shadow-2xl relative overflow-hidden">
                    {/* Decorative background elements inside card */}
                    <div className="absolute top-0 right-0 w-96 h-96 bg-teal-100/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none animate-pulse" />
                    <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-100/40 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none" />

                    <div className="relative z-10 flex flex-col items-center text-center">
                        <div className="w-20 h-20 bg-gradient-to-br from-teal-100 to-emerald-100 rounded-3xl flex items-center justify-center mb-8 shadow-inner rotate-3 hover:rotate-6 transition-transform duration-300">
                            <Sparkles className="w-10 h-10 text-teal-500" />
                        </div>

                        <h1 className="text-4xl font-bold text-gray-800 mb-6 font-[family-name:var(--font-averia)]">关于本站</h1>

                        <div className="space-y-6 text-gray-600 leading-relaxed max-w-xl mx-auto text-lg">
                            <p>
                                你好！欢迎来到 <span className="text-teal-600 font-bold">YYsuni</span> 的复刻测试页。🌱
                            </p>
                            <p>
                                这个网站的初衷是使用 <span className="font-bold text-blue-500">Google Antigravity</span> 配合 <span className="font-bold text-purple-500">Gemini 3 Pro</span>，对 <a href="https://www.yysuni.com/" target="_blank" className="text-teal-600 hover:underline font-medium">yysuni.com</a> 主页样式的复刻测试。
                            </p>
                            <p>
                                主要为了试验模型的好用程度，还有 IDE 的各项能力，比如<span className="text-gray-800 font-medium">复刻特性</span>、<span className="text-gray-800 font-medium">代码编写能力</span>以及<span className="text-gray-800 font-medium">图像识别</span>等。
                            </p>
                            <p className="text-sm text-gray-500 italic">
                                注：网站的原型设计并非我编写，本项目仅作为 AI 辅助开发能力的测试与学习用途。
                            </p>
                        </div>
                    </div>
                </Card>
            </div>
        </main>
    );
}
