import React from 'react';
import TrophyIcon from './icons/TrophyIcon';

interface AchievementCardProps {
  title: string;
}

const AchievementCard: React.FC<AchievementCardProps> = ({ title }) => (
  <div className="relative p-8 bg-gray-900/50 rounded-xl border border-gray-800 overflow-hidden group transition-all duration-300 hover:scale-105">
    <div className="absolute -top-1 -right-1 bg-gradient-to-r from-[#E63329] to-[#D02B23] w-16 h-16 rounded-bl-full opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
    <div className="flex items-center">
      <div className="mr-5 text-[#E63329]">
        <TrophyIcon />
      </div>
      <h3 className="text-xl font-semibold text-white">{title}</h3>
    </div>
  </div>
);

const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-20 md:py-28 bg-[#0D0D0D]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white">My <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E63329] to-[#F0554A]">Achievements</span></h2>
        </div>
        <div className="max-w-2xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <AchievementCard title="Passed CMA Intermediate Exam" />
          <AchievementCard title="CMA Finalist (Ongoing)" />
        </div>
      </div>
    </section>
  );
};

export default Achievements;