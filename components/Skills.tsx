import React from 'react';

interface SkillCardProps {
  title: string;
  skills: string[];
}

const SkillCard: React.FC<SkillCardProps> = ({ title, skills }) => (
  <div className="bg-gray-900/50 p-6 rounded-xl border border-gray-800 hover:border-[#E63329]/50 transition-all duration-300 shadow-lg hover:shadow-[#E63329]/20">
    <h3 className="text-xl font-bold text-white mb-4">{title}</h3>
    <ul className="space-y-2">
      {skills.map((skill, index) => (
        <li key={index} className="flex items-center">
          <svg className="w-4 h-4 mr-3 text-[#E63329] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
          </svg>
          <span className="text-gray-300">{skill}</span>
        </li>
      ))}
    </ul>
  </div>
);

const Skills: React.FC = () => {
  const skillsData = {
    office: ['MS Excel', 'MS Word'],
    soft: ['Communication', 'Teamwork', 'Problem Solving', 'Time Management', 'Event Organizing'],
    other: ['ITR Filing', 'Online Work', 'E-Form Filing'],
  };

  return (
    <section id="skills" className="py-20 md:py-28 bg-[#0D0D0D]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white">My <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E63329] to-[#F0554A]">Skills</span></h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <SkillCard title="Office Tools" skills={skillsData.office} />
          <SkillCard title="Soft Skills" skills={skillsData.soft} />
          <SkillCard title="Other Skills" skills={skillsData.other} />
        </div>
      </div>
    </section>
  );
};

export default Skills;