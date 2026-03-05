export default function TechnologySection() {
  const technologies = [
    {
      name: "Google Gemini AI",
      icon: "🤖",
      description: "Advanced AI model for fact-checking",
    },
    {
      name: "React",
      icon: "⚛️",
      description: "Modern UI framework",
    },
    {
      name: "FastAPI",
      icon: "⚡",
      description: "High-performance backend",
    },
    {
      name: "Firebase",
      icon: "🔥",
      description: "Real-time database & hosting",
    },
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Powered By Modern Technology
          </h2>
          <p className="text-gray-400 text-lg">
            Built with cutting-edge tools for performance and reliability
          </p>
        </div>

        {/* Tech Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-8 text-center hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20"
            >
              {/* Icon */}
              <div className="text-6xl mb-4">{tech.icon}</div>

              {/* Name */}
              <h3 className="text-xl font-bold text-white mb-2">{tech.name}</h3>

              {/* Description */}
              <p className="text-gray-400 text-sm">{tech.description}</p>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent mb-12"></div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl mb-4">🚀</div>
            <h4 className="text-xl font-bold text-white mb-2">Fast & Reliable</h4>
            <p className="text-gray-400 text-sm">
              Real-time analysis with high accuracy and minimal latency
            </p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">🔒</div>
            <h4 className="text-xl font-bold text-white mb-2">Secure</h4>
            <p className="text-gray-400 text-sm">
              Your data is encrypted and protected with enterprise-grade security
            </p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">📈</div>
            <h4 className="text-xl font-bold text-white mb-2">Scalable</h4>
            <p className="text-gray-400 text-sm">
              Handles millions of requests with consistent performance
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
