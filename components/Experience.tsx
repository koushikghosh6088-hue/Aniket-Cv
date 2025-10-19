import React from 'react';
import BriefcaseIcon from './icons/BriefcaseIcon';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 md:py-28 bg-[#111111]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E63329] to-[#F0554A]">Experience</span></h2>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="relative p-8 bg-gray-900/50 rounded-xl border border-gray-800 shadow-lg group hover:border-[#E63329]/50 transition-all duration-300">
            <div className="absolute top-8 left-[-1.5rem] h-12 w-12 bg-gradient-to-r from-[#E63329] to-[#D02B23] rounded-full flex items-center justify-center shadow-lg shadow-[#E63329]/30">
              <BriefcaseIcon />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Audit Associate</h3>
            <p className="text-[#ED6B63] mb-4">Internship / Project-based</p>
            <ul className="space-y-3 text-gray-300 list-disc list-inside">
              <li>Conducted comprehensive stock audits to ensure inventory records accurately matched physical stock levels.</li>
              <li>Performed meticulous damage audits, identifying and documenting discrepancies, and prepared detailed reports.</li>
              <li>Utilized MS Excel to create financial summaries, pivot tables, and reports, aiding in data analysis and decision-making.</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="bg-gray-800 text-[#F3A09B] text-xs font-medium px-2.5 py-1 rounded-full">MS Excel</span>
              <span className="bg-gray-800 text-[#F3A09B] text-xs font-medium px-2.5 py-1 rounded-full">MS Word</span>
              <span className="bg-gray-800 text-[#F3A09B] text-xs font-medium px-2.5 py-1 rounded-full">Reporting</span>
              <span className="bg-gray-800 text-[#F3A09B] text-xs font-medium px-2.5 py-1 rounded-full">Auditing</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;