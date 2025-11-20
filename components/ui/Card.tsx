import { cn } from "@/lib/utils";
import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
}

export function Card({ className, children, ...props }: CardProps) {
    return (
        <div
            className={cn(
                "bg-white/80 backdrop-blur-md border border-white/50 shadow-sm rounded-[32px] p-6",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}
