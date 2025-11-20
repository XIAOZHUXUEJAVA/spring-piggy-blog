import { Sidebar } from "@/components/Sidebar";
import { IllustrationCard } from "@/components/widgets/IllustrationCard";
import { ProfileCard } from "@/components/widgets/ProfileCard";
import { ClockWidget } from "@/components/widgets/ClockWidget";
import { CalendarWidget } from "@/components/widgets/CalendarWidget";
import { ArticleCard } from "@/components/widgets/ArticleCard";
import { SocialLinks } from "@/components/widgets/SocialLinks";
import { RecommendationCard } from "@/components/widgets/RecommendationCard";
import { MusicWidget } from "@/components/widgets/MusicWidget";
import { WriteArticleButton, LikeButton } from "@/components/widgets/ActionButtons";
import { GripHorizontal } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen p-8 flex items-center justify-center">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Left Column */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          <div className="flex-1 min-h-[460px]">
            <Sidebar />
          </div>
          <div className="h-[200px]">
            <ArticleCard />
          </div>
        </div>

        {/* Middle Column */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="h-[220px]">
            <IllustrationCard />
          </div>
          <div className="h-[300px]">
            <ProfileCard />
          </div>
          <div className="h-[60px]">
            <SocialLinks />
          </div>
          <div className="flex gap-6 h-[140px]">
            <div className="w-[200px]">
              <RecommendationCard />
            </div>
            {/* Placeholder for potential future widget or empty space to match design */}
            <div className="flex-1 rounded-[32px] border-2 border-dashed border-gray-200/50 flex items-center justify-center text-gray-300 text-xs font-medium">
              Coming Soon
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="flex justify-between items-center h-[40px]">
            <WriteArticleButton />
            <GripHorizontal className="text-gray-400 w-6 h-6 hover:text-gray-600 cursor-pointer" />
          </div>
          <div className="h-[140px]">
            <ClockWidget />
          </div>
          <div className="h-[360px]">
            <CalendarWidget />
          </div>
          <div className="flex items-end gap-4 h-[80px]">
            <div className="flex-1 h-full">
              <MusicWidget />
            </div>
            <LikeButton />
          </div>
        </div>

      </div>
    </main>
  );
}
