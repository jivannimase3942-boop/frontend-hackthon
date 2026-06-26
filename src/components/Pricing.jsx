import React, { useState } from 'react';

const pricingTiers = [
  {
    name: 'Starter',
    description: 'Perfect for small teams exploring AI automation.',
    monthlyPrice: 49,
    yearlyPrice: 39,
    features: [
      'Up to 3 custom AI agents',
      '10,000 operations per month',
      'Standard neural logic routing',
      'Community support',
    ],
    highlighted: false,
  },
  {
    name: 'Pro',
    description: 'Advanced telemetry and scale for growing businesses.',
    monthlyPrice: 99,
    yearlyPrice: 79,
    features: [
      'Unlimited custom AI agents',
      '100,000 operations per month',
      'Advanced telemetry dashboard',
      'Priority email support',
      'Custom logic webhooks',
    ],
    highlighted: true,
  },
  {
    name: 'Enterprise',
    description: 'Bank-grade security and limitless scalability.',
    monthlyPrice: 299,
    yearlyPrice: 249,
    features: [
      'Unlimited operations',
      'Dedicated neural clusters',
      'End-to-end encryption (E2EE)',
      '24/7 phone & Slack support',
      'Custom SLA',
      'On-premise deployment options',
    ],
    highlighted: false,
  }
];

const Pricing = () => {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricing" className="bg-black py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        
        {/* Header & Toggle */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            Transparent scale
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-lg mb-8">
            Start small and scale to enterprise-grade operations seamlessly. No hidden fees.
          </p>
          
          <div className="inline-flex items-center p-1 bg-white/[0.03] border border-white/[0.08] rounded-full backdrop-blur-xl">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                !isYearly 
                  ? 'bg-white text-black shadow-[0_2px_10px_rgba(255,255,255,0.1)]' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium flex items-center gap-2 transition-all duration-300 ${
                isYearly 
                  ? 'bg-white text-black shadow-[0_2px_10px_rgba(255,255,255,0.1)]' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Yearly
              <span className={`text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-bold ${
                isYearly ? 'bg-black text-white' : 'bg-green-500/20 text-green-400'
              }`}>
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
          {pricingTiers.map((tier) => (
            <div 
              key={tier.name}
              className={`relative rounded-2xl p-8 backdrop-blur-xl transition-all duration-300 flex flex-col h-full ${
                tier.highlighted 
                  ? 'bg-white/[0.05] border border-white/20 shadow-[0_0_40px_rgba(255,255,255,0.05)] md:-translate-y-4' 
                  : 'bg-white/[0.02] border border-white/[0.08] hover:bg-white/[0.04]'
              }`}
            >
              {/* Highlight Glow & Badge */}
              {tier.highlighted && (
                <>
                  <div className="absolute inset-0 bg-gradient-to-b from-white/[0.08] to-transparent rounded-2xl pointer-events-none" />
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-white text-black text-xs font-bold uppercase tracking-wider py-1.5 px-4 rounded-full shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                      Most Popular
                    </span>
                  </div>
                </>
              )}

              <div className="relative z-10 flex-1">
                <h3 className="text-xl font-semibold text-white mb-2">{tier.name}</h3>
                <p className="text-sm text-gray-400 mb-6 min-h-[40px]">{tier.description}</p>
                
                <div className="mb-8 flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">
                    ${isYearly ? tier.yearlyPrice : tier.monthlyPrice}
                  </span>
                  <span className="text-gray-500 text-sm">/mo</span>
                </div>
                
                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-gray-300 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-sm text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 mt-auto">
                <button 
                  className={`w-full py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    tier.highlighted 
                      ? 'bg-white text-black hover:bg-gray-200 shadow-[0_0_20px_rgba(255,255,255,0.2)]' 
                      : 'bg-white/[0.05] text-white hover:bg-white/[0.1] border border-white/[0.05]'
                  }`}
                >
                  Get Started
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Pricing;
