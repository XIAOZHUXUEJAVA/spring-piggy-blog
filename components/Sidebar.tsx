import { Card } from "@/components/ui/Card";
import { BookOpen, LayoutGrid, Smile, Star, Globe } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const menuItems = [
    { icon: BookOpen, label: "近期文章", active: true },
    { icon: LayoutGrid, label: "我的项目", active: false },
    { icon: Smile, label: "关于网站", active: false },
    { icon: Star, label: "推荐分享", active: false },
    { icon: Globe, label: "优秀博客", active: false },
];

export function Sidebar() {
    return (
        <Card className="h-full flex flex-col p-6 w-full">
            {/* Profile Header */}
            <div className="flex items-center gap-3 mb-8">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm">
                    {/* Placeholder for avatar */}
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center text-xs text-gray-500">Avatar</div>
                </div>
                <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                        <span className="font-bold text-gray-800 text-lg">YYsuni</span>
                        <span className="text-[10px] text-teal-600 bg-teal-100 px-1.5 py-0.5 rounded-full font-medium">开发中</span>
                    </div>
                </div>
            </div>

            {/* General Section */}
            <div className="mb-2">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider pl-2">General</span>
            </div>

            {/* Menu Items */}
            <nav className="flex flex-col gap-1 mt-2">
                {menuItems.map((item, index) => (
                    <button
                        key={index}
                        className={cn(
                            "flex items-center gap-3 px-4 py-3.5 rounded-[20px] text-base font-bold transition-all duration-200",
                            item.active
                                ? "bg-white text-teal-500 shadow-sm shadow-teal-100/50"
                                : "text-gray-400 hover:bg-white/40 hover:text-gray-600"
                        )}
                    >
                        <item.icon className={cn("w-5 h-5", item.active ? "text-teal-500" : "text-gray-400")} strokeWidth={2.5} />
                        {item.label}
                    </button>
                ))}
            </nav>
        </Card>
    );
}
