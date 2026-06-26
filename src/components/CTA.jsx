import React from 'react';

const CTA = () => {
  return (
    <section className="relative py-32 px-6 bg-black overflow-hidden flex justify-center items-center">
      {/* Background Glow Effect */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] mix-blend-screen" />
      </div>

      <div className="relative z-10 w-full max-w-4xl bg-white/[0.03] backdrop-blur-2xl border border-white/[0.08] rounded-3xl p-12 md:p-20 text-center shadow-2xl">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
          Ready to build the future?
        </h2>
        <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
          Deploy your first AI workflow in minutes. No complex setup, just pure neural performance.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="w-full sm:w-auto px-8 py-4 bg-white text-black font-semibold rounded-xl hover:bg-gray-200 hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.3)]">
            Start Free Trial
          </button>
          <button className="w-full sm:w-auto px-8 py-4 bg-white/[0.05] text-white font-semibold rounded-xl border border-white/[0.1] hover:bg-white/[0.1] transition-all duration-300">
            Book Demo
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTA;