import React from 'react';

const Hero = () => {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden flex flex-col items-center justify-center">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/30 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/20 rounded-full blur-[120px] animate-pulse-slow delay-200" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neutral-900 via-black to-black opacity-80" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-fade-up">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-medium text-gray-300 tracking-wide uppercase">Armory Engine v2.0 Live</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-8 animate-fade-up delay-100 text-gradient">
            Power your <br /> future with AI
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto animate-fade-up delay-200 leading-relaxed">
            Deploy custom enterprise agents and automate complex workflows. 
            Scale your intelligence securely with our high-fidelity neural ecosystem.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up delay-300">
            <button className="flex items-center justify-center gap-3 px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-all group">
              Build A Workflow
              <span className="bg-black text-white text-xs px-2 py-1 rounded transition-transform group-hover:translate-x-1">→</span>
            </button>
            <button className="flex items-center justify-center gap-3 px-8 py-4 glass text-white font-semibold rounded-lg hover:bg-white/10 transition-all">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="5 3 19 12 5 21 5 3"></polygon>
              </svg>
              Watch Demo
            </button>
          </div>
        </div>

        {/* Dashboard Preview Card */}
        <div className="mt-16 mx-auto max-w-5xl animate-fade-up delay-300" style={{ animationDelay: '400ms' }}>
          <div className="glass rounded-xl md:rounded-2xl border border-white/[0.1] shadow-2xl overflow-hidden backdrop-blur-2xl bg-black/40">
            {/* Browser/OS Header */}
            <div className="h-12 border-b border-white/[0.05] bg-white/[0.02] flex items-center px-4 gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="hidden md:flex mx-auto bg-black/50 px-32 py-1 rounded-md border border-white/5 items-center justify-center text-[10px] text-gray-500 font-mono">
                armory.ai/workspace/node-editor
              </div>
            </div>
            
            {/* Dashboard Content Fake UI */}
            <div className="p-4 md:p-8 grid md:grid-cols-3 gap-6 h-[300px] md:h-[400px]">
              {/* Sidebar */}
              <div className="hidden md:flex flex-col gap-4 border-r border-white/[0.05] pr-6">
                <div className="h-8 bg-white/[0.05] rounded w-full" />
                <div className="h-8 bg-white/[0.02] rounded w-3/4" />
                <div className="h-8 bg-white/[0.02] rounded w-5/6" />
                <div className="mt-auto h-24 glass rounded-lg p-4 border-white/[0.05]">
                  <div className="text-xs text-gray-500 mb-2">System Load</div>
                  <div className="text-2xl text-white font-mono">14%</div>
                </div>
              </div>
              
              {/* Main Graph/Node Area */}
              <div className="col-span-3 md:col-span-2 flex flex-col gap-4">
                <div className="flex justify-between items-center mb-2">
                  <div className="h-6 bg-white/[0.05] rounded w-32" />
                  <div className="h-6 bg-white/[0.05] rounded w-16" />
                </div>
                
                <div className="flex-1 border border-white/[0.05] rounded-lg bg-black/50 relative overflow-hidden flex items-center justify-center">
                  {/* Fake Node Graph Lines */}
                  <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path d="M0,50 Q25,25 50,50 T100,50" stroke="white" strokeWidth="0.5" fill="none" />
                    <path d="M20,80 Q50,20 80,80" stroke="white" strokeWidth="0.5" fill="none" strokeDasharray="2,2" />
                  </svg>
                  
                  {/* Nodes */}
                  <div className="absolute top-[15%] left-[10%] md:top-1/4 md:left-1/4 w-28 md:w-32 h-14 md:h-16 glass rounded border-blue-500/30 flex items-center justify-center flex-col shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                    <span className="text-[10px] text-gray-400">Trigger</span>
                    <span className="text-xs text-white">Email Webhook</span>
                  </div>
                  
                  <div className="absolute bottom-[20%] right-[10%] md:top-1/2 md:right-1/4 w-28 md:w-32 h-14 md:h-16 glass rounded border-purple-500/30 flex items-center justify-center flex-col shadow-[0_0_15px_rgba(168,85,247,0.2)]">
                    <span className="text-[10px] text-gray-400">Action</span>
                    <span className="text-xs text-white">LLM Router</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;