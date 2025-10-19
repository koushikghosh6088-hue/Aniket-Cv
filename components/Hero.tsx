import React from 'react';
import ArrowRightIcon from './icons/ArrowRightIcon';

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex items-center bg-[#0D0D0D] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#E63329]/10 via-transparent to-black z-0"></div>
      <div className="container mx-auto px-6 py-20 md:py-32 flex flex-col md:flex-row items-center z-10">
        <div className="md:w-3/5 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-4">
            Aspiring Cost Management Accountant
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E63329] to-[#F0554A]">
              crafting financial clarity.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-2xl mx-auto md:mx-0">
            CMA Finalist passionate about finance, audit, and strategic management.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
            <a
              href="https://linkedin.com/in/aniketsingh"
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 text-lg font-semibold text-white bg-[#E63329] rounded-full shadow-lg shadow-[#E63329]/20 hover:scale-105 transition-all duration-300"
            >
              Connect on LinkedIn
              <span className="ml-2 transform group-hover:translate-x-1 transition-transform duration-300">
                <ArrowRightIcon />
              </span>
            </a>
            <a
              href="https://drive.google.com/file/d/1oIGZ7ad_V_ApKYZq_1CYemZ-9NJwyNwr/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 text-lg font-semibold text-white bg-gray-800 border border-gray-700 rounded-full hover:bg-gray-700 transition-colors"
            >
              Download CV
            </a>
          </div>
        </div>
        <div className="md:w-2/5 mt-12 md:mt-0 flex justify-center">
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <div className="absolute inset-0 bg-gradient-to-br from-[#E63329] to-[#D02B23] rounded-full blur-2xl opacity-50"></div>
            <div className="absolute inset-2 bg-gradient-to-br from-[#E63329] to-[#D02B23] rounded-full p-1 shadow-2xl">
              <div className="bg-[#0D0D0D] rounded-full w-full h-full p-2">
                <img
                  src="/profile-image.jpg"
                  alt="Aniket Singh"
                  className="rounded-full w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;