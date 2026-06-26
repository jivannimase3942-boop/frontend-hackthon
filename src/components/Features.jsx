import React from "react";

const featuresData = [
  {
    id: 1,
    title: "Neural Logic Agents",
    description:
      "Deploy custom enterprise agents that understand complex workflows and automate business operations with precision.",
    icon: (
      <svg
        className="w-7 h-7 text-white"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      </svg>
    ),
  },
  {
    id: 2,
    title: "High-Fidelity Telemetry",
    description:
      "Monitor every workflow in real time with powerful analytics, logs and intelligent performance insights.",
    icon: (
      <svg
        className="w-7 h-7 text-white"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
        />
      </svg>
    ),
  },
  {
    id: 3,
    title: "Bank-Grade Security",
    description:
      "Enterprise-level encryption and secure infrastructure keep your AI ecosystem protected 24/7.",
    icon: (
      <svg
        className="w-7 h-7 text-white"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8V7z"
        />
      </svg>
    ),
  },
];

function Features() {
  return (
    <section
      id="features"
      className="bg-black text-white py-32 px-6 md:px-12 lg:px-24"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Engineered for Autonomy
          </h2>

          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Build, deploy and scale enterprise AI agents with powerful
            automation, real-time monitoring and world-class security.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">

          {featuresData.map((feature) => (

            <div
              key={feature.id}
              className="group relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:border-white/20 hover:shadow-[0_0_35px_rgba(255,255,255,0.08)]"
            >

              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition duration-300" />

              <div className="relative z-10">

                <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center mb-6">
                  {feature.icon}
                </div>

                <h3 className="text-2xl font-semibold mb-4">
                  {feature.title}
                </h3>

                <p className="text-gray-400 leading-8">
                  {feature.description}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Features;