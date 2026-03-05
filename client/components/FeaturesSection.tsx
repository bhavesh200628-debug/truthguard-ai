import { Brain, BarChart3, Lightbulb } from "lucide-react";

export default function FeaturesSection() {
  const features = [
    {
      icon: Brain,
      title: "AI Fact Checking",
      description: "Uses AI to detect misinformation and verify claims.",
    },
    {
      icon: BarChart3,
      title: "Credibility Scoring",
      description: "Provides a credibility score based on trusted sources.",
    },
    {
      icon: Lightbulb,
      title: "Educational Insights",
      description:
        "Explains misinformation patterns and teaches users how to identify fake news.",
    },
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Powerful Features
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Advanced AI capabilities designed to help you identify and understand
            misinformation
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20"
              >
                {/* Icon */}
                <div className="w-14 h-14 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center mb-6 group-hover:shadow-lg group-hover:shadow-purple-500/40 transition-all">
                  <Icon className="w-7 h-7 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-3">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-gray-300 leading-relaxed">
                  {feature.description}
                </p>

                {/* Decorative element */}
                <div className="absolute bottom-0 right-0 w-1 h-0 bg-gradient-to-t from-purple-500 to-transparent group-hover:h-20 transition-all duration-300 rounded-t-full opacity-30"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
