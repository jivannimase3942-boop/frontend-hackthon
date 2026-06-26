import React from 'react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Chen',
    role: 'CTO',
    company: 'Vertex Labs',
    content: "The reliability of Armory is unmatched. We've migrated our entire neural pipeline to their edge nodes with zero downtime for our users.",
    initials: 'SC',
    gradient: 'from-blue-500/20 to-purple-500/20',
  },
  {
    id: 2,
    name: 'Marcus Thorne',
    role: 'Lead AI Engineer',
    company: 'FlowState AI',
    content: "Instead of building our own agent logic from scratch, we used Armory. We went from a prototype to a global production launch in weeks.",
    initials: 'MT',
    gradient: 'from-emerald-500/20 to-teal-500/20',
  },
  {
    id: 3,
    name: 'Elena Rodriguez',
    role: 'Head of Data',
    company: 'Neural Sync',
    content: "The observability tools allow us to monitor agent accuracy in real-time. It has become a vital part of our model evaluation workflow.",
    initials: 'ER',
    gradient: 'from-orange-500/20 to-red-500/20',
  }
];

const StarRating = () => (
  <div className="flex gap-1 mb-6">
    {[...Array(5)].map((_, i) => (
      <svg key={i} className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

const Testimonials = () => {
  return (
    <section className="bg-black py-32 px-6 md:px-12 lg:px-24 border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Trusted by the pioneers
          </h2>
          <p className="text-gray-400 max-w-xl text-lg">
            From high-growth startups to enterprise research labs, Armory is the chosen infrastructure for teams building the next era of AI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id}
              className="group relative bg-white/[0.02] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-8 hover:bg-white/[0.04] hover:-translate-y-1 transition-all duration-300 flex flex-col h-full overflow-hidden"
            >
              {/* Subtle Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              <div className="relative z-10 flex-1">
                <StarRating />
                
                <blockquote className="text-gray-300 text-sm leading-relaxed mb-8">
                  "{testimonial.content}"
                </blockquote>
              </div>
              
              <div className="relative z-10 flex items-center gap-4 mt-auto pt-6 border-t border-white/[0.05]">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border border-white/10 bg-gradient-to-br ${testimonial.gradient}`}>
                  <span className="text-xs font-bold text-white tracking-wider">
                    {testimonial.initials}
                  </span>
                </div>
                <div>
                  <div className="text-white text-sm font-semibold">{testimonial.name}</div>
                  <div className="text-gray-500 text-xs">{testimonial.role}, {testimonial.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;