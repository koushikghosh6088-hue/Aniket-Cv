import React from 'react';

const StatCard: React.FC<{ value: string; label: string }> = ({ value, label }) => (
  <div className="text-center">
    <p className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#E63329] to-[#F0554A]">{value}</p>
    <p className="text-gray-400 mt-1">{label}</p>
  </div>
);

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-[#111111]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white">About <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E63329] to-[#F0554A]">Me</span></h2>
        </div>
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <div className="lg:w-2/3 text-center lg:text-left">
            <p className="text-lg text-gray-300 leading-relaxed italic border-l-4 border-[#E63329] pl-6 py-4">
              “Motivated and detail-oriented CMA Final student seeking opportunities to apply academic knowledge in cost and management accounting, financial reporting, and budgeting to contribute to an organization's financial health and strategic decision-making.”
            </p>
          </div>
          <div className="lg:w-1/3 w-full">
            <div className="flex justify-around p-8 rounded-lg bg-gray-900/50 shadow-lg">
              <StatCard value="2+" label="Years in Accounting" />
              <StatCard value="CMA" label="Finalist" />
              <StatCard value="3+" label="Audit Projects" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;