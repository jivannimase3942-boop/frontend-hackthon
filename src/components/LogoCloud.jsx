import React from 'react';

const logos = ['OpenAI', 'Microsoft', 'NVIDIA', 'Anthropic', 'Google', 'AWS'];

const LogoCloud = () => {
  return (
    <section className="py-20 bg-black border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-sm font-semibold text-gray-500 uppercase tracking-widest mb-8">
          Powered by industry-leading infrastructure
        </p>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20">
          {logos.map((logo, index) => (
            <div 
              key={index}
              className="text-2xl md:text-3xl font-bold text-white opacity-30 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500 cursor-default"
            >
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LogoCloud;