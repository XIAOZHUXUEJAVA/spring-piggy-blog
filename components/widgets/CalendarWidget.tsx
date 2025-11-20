import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

export function CalendarWidget() {
    const days = ["一", "二", "三", "四", "五", "六", "日"];
    const dates = [
        { day: "", current: false }, { day: "", current: false }, { day: "", current: false }, { day: "", current: false }, { day: "", current: false }, { day: "1", current: false }, { day: "2", current: false },
        { day: "3", current: false }, { day: "4", current: false }, { day: "5", current: false }, { day: "6", current: false }, { day: "7", current: false }, { day: "8", current: false }, { day: "9", current: false },
        { day: "10", current: false }, { day: "11", current: false }, { day: "12", current: false }, { day: "13", current: false }, { day: "14", current: false }, { day: "15", current: false }, { day: "16", current: false },
        { day: "17", current: false }, { day: "18", current: false }, { day: "19", current: true }, { day: "20", current: false }, { day: "21", current: false }, { day: "22", current: false }, { day: "23", current: false },
        { day: "24", current: false }, { day: "25", current: false }, { day: "26", current: false }, { day: "27", current: false }, { day: "28", current: false }, { day: "29", current: false }, { day: "30", current: false },
    ];

    return (
        <Card className="h-full p-6 flex flex-col">
            <div className="text-sm text-gray-500 mb-4 font-medium">2025/11/19 周三</div>
            <div className="grid grid-cols-7 gap-1 text-center text-xs text-gray-400 mb-2 px-2">
                {days.map(d => <div key={d}>{d}</div>)}
            </div>
            <div className="grid grid-cols-7 gap-y-2 gap-x-1 text-center text-sm text-gray-600 flex-1 content-center px-2">
                {dates.map((d, i) => (
                    <div
                        key={i}
                        className="flex items-center justify-center aspect-square"
                    >
                        <div className={cn(
                            "w-8 h-8 flex items-center justify-center rounded-[10px] text-sm transition-all duration-300",
                            d.current
                                ? "bg-teal-400 text-white shadow-md shadow-teal-200 font-bold scale-110"
                                : "text-gray-500 hover:bg-white hover:shadow-sm cursor-pointer"
                        )}>
                            {d.day}
                        </div>
                    </div>
                ))}
            </div>
        </Card>
    );
}
