import React from 'react';
import GraduationCapIcon from './icons/GraduationCapIcon';

interface TimelineItemProps {
  year: string;
  degree: string;
  institution: string;
}

const TimelineItem: React.FC<TimelineItemProps> = ({ year, degree, institution }) => (
  <div className="relative pl-12 pb-12">
    {/* Circle and Line */}
    <div className="absolute left-0 top-1.5 w-6 h-6 bg-gray-800 border-2 border-[#E63329] rounded-full"></div>
    <div className="absolute left-[11px] top-8 h-full w-px bg-gray-700"></div>
    
    <p className="text-[#ED6B63] mb-1">{year}</p>
    <h3 className="text-xl font-bold text-white">{degree}</h3>
    <p className="text-gray-400">{institution}</p>
  </div>
);


const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 md:py-28 bg-[#111111]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Education <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E63329] to-[#F0554A]">Journey</span></h2>
        </div>

        <div className="max-w-2xl mx-auto relative">
           {/* Final cap icon */}
           <div className="absolute left-[-1rem] top-[-3.5rem] h-12 w-12 bg-gradient-to-r from-[#E63329] to-[#D02B23] rounded-full flex items-center justify-center shadow-lg shadow-[#E63329]/30">
              <GraduationCapIcon />
            </div>
          <TimelineItem year="2024" degree="Bachelor of Commerce" institution="Bangabasi College (University of Calcutta)" />
          <TimelineItem year="2021" degree="Higher Secondary (Commerce)" institution="Rishra Assembly of Little Buds High School, WBCHSE" />
          <TimelineItem year="2019" degree="Secondary Education" institution="WBBSE" />
        </div>
      </div>
    </section>
  );
};

export default Education;