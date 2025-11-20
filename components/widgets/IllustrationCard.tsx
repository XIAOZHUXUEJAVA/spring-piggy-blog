import { Card } from "@/components/ui/Card";

export function IllustrationCard() {
    return (
        <Card className="p-3 h-full overflow-hidden relative group">
            <div className="w-full h-full bg-gradient-to-br from-white to-gray-50 rounded-[24px] overflow-hidden relative border border-gray-100">
                {/* Placeholder for illustration */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=2043&auto=format&fit=crop')] bg-cover bg-center opacity-80 hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-white/80 to-transparent" />
            </div>
        </Card>
    );
}
