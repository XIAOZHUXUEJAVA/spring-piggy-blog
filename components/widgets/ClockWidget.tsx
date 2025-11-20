"use client";
import { Card } from "@/components/ui/Card";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const SEGMENTS: Record<number, string[]> = {
    0: ['a', 'b', 'c', 'd', 'e', 'f'],
    1: ['b', 'c'],
    2: ['a', 'b', 'g', 'e', 'd'],
    3: ['a', 'b', 'g', 'c', 'd'],
    4: ['f', 'g', 'b', 'c'],
    5: ['a', 'f', 'g', 'c', 'd'],
    6: ['a', 'f', 'e', 'd', 'c', 'g'],
    7: ['a', 'b', 'c'],
    8: ['a', 'b', 'c', 'd', 'e', 'f', 'g'],
    9: ['a', 'b', 'c', 'd', 'f', 'g'],
};

const Digit = ({ value }: { value: number }) => {
    const activeSegments = SEGMENTS[value] || [];

    const Segment = ({ id, className }: { id: string, className: string }) => (
        <div className={cn(
            "absolute bg-gray-700 rounded-full transition-all duration-300",
            className,
            activeSegments.includes(id) ? "opacity-80 shadow-sm" : "opacity-[0.03]"
        )} />
    );

    return (
        <div className="relative w-10 h-20 mx-1">
            <Segment id='a' className="top-0 left-1.5 right-1.5 h-1.5" />
            <Segment id='b' className="top-1.5 right-0 w-1.5 h-[34px]" />
            <Segment id='c' className="bottom-1.5 right-0 w-1.5 h-[34px]" />
            <Segment id='d' className="bottom-0 left-1.5 right-1.5 h-1.5" />
            <Segment id='e' className="bottom-1.5 left-0 w-1.5 h-[34px]" />
            <Segment id='f' className="top-1.5 left-0 w-1.5 h-[34px]" />
            <Segment id='g' className="top-[38px] left-1.5 right-1.5 h-1.5" />
        </div>
    );
};

export function ClockWidget() {
    const [time, setTime] = useState<Date | null>(null);

    useEffect(() => {
        setTime(new Date());
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    if (!time) return (
        <Card className="flex items-center justify-center h-full bg-[#e6e6e6] border-none shadow-[inset_0_2px_6px_rgba(0,0,0,0.08)]">
            <div className="animate-pulse bg-gray-300/50 w-32 h-16 rounded-xl"></div>
        </Card>
    );

    const h1 = Math.floor(time.getHours() / 10);
    const h2 = time.getHours() % 10;
    const m1 = Math.floor(time.getMinutes() / 10);
    const m2 = time.getMinutes() % 10;

    return (
        <Card className="flex items-center justify-center h-full bg-[#e6e6e6] border-none shadow-[inset_0_2px_6px_rgba(0,0,0,0.08)]">
            <div className="flex items-center gap-2 scale-90 sm:scale-100">
                <Digit value={h1} />
                <Digit value={h2} />
                <div className="flex flex-col gap-3 px-1 h-12 justify-center">
                    <div className="w-1.5 h-1.5 bg-gray-700 rounded-full opacity-80 animate-pulse" />
                    <div className="w-1.5 h-1.5 bg-gray-700 rounded-full opacity-80 animate-pulse" />
                </div>
                <Digit value={m1} />
                <Digit value={m2} />
            </div>
        </Card>
    );
}
