import { CheckCircle, AlertCircle, XCircle } from "lucide-react";

export interface AnalysisResult {
  credibilityScore: number;
  status: "verified" | "uncertain" | "fake";
  explanation: string;
  claims: string[];
  sources: string[];
}

interface AnalysisResultSectionProps {
  result: AnalysisResult;
  originalText: string;
  onNewAnalysis: () => void;
}

export default function AnalysisResultSection({
  result,
  originalText,
  onNewAnalysis,
}: AnalysisResultSectionProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "verified":
        return "text-green-400 bg-green-500/20 border-green-500/50";
      case "uncertain":
        return "text-yellow-400 bg-yellow-500/20 border-yellow-500/50";
      case "fake":
        return "text-red-400 bg-red-500/20 border-red-500/50";
      default:
        return "text-gray-400 bg-gray-500/20 border-gray-500/50";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "verified":
        return <CheckCircle className="w-5 h-5" />;
      case "uncertain":
        return <AlertCircle className="w-5 h-5" />;
      case "fake":
        return <XCircle className="w-5 h-5" />;
      default:
        return null;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "verified":
        return "Verified";
      case "uncertain":
        return "Uncertain";
      case "fake":
        return "Likely Fake";
      default:
        return "Unknown";
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 70) return "from-green-500 to-emerald-500";
    if (score >= 40) return "from-yellow-500 to-orange-500";
    return "from-red-500 to-pink-500";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 px-4 py-20">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Results Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Credibility Score Card */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-8 flex flex-col items-center justify-center">
            <p className="text-gray-300 text-sm font-semibold mb-4 uppercase tracking-wider">
              Credibility Score
            </p>
            <div
              className={`relative w-48 h-48 rounded-full bg-gradient-to-r ${getScoreColor(result.credibilityScore)} p-1 mb-4`}
            >
              <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                    {result.credibilityScore}%
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Status Card */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-8 flex flex-col justify-center">
            <p className="text-gray-300 text-sm font-semibold mb-4 uppercase tracking-wider">
              Status
            </p>
            <div
              className={`inline-flex items-center gap-3 px-6 py-3 rounded-lg border w-fit ${getStatusColor(result.status)}`}
            >
              {getStatusIcon(result.status)}
              <span className="font-semibold text-lg">
                {getStatusText(result.status)}
              </span>
            </div>
            <p className="text-gray-400 text-sm mt-6">
              Based on AI analysis and trusted sources verification.
            </p>
          </div>
        </div>

        {/* Explanation Section */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-8 mb-8">
          <h3 className="text-xl font-bold text-white mb-4">AI Explanation</h3>
          <p className="text-gray-200 leading-relaxed text-base">
            {result.explanation}
          </p>
        </div>

        {/* Claims Section */}
        {result.claims.length > 0 && (
          <div className="bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-8 mb-8">
            <h3 className="text-xl font-bold text-white mb-4">Extracted Claims</h3>
            <div className="space-y-3">
              {result.claims.map((claim, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 bg-white/5 rounded-lg border border-white/10"
                >
                  <div className="w-2 h-2 rounded-full bg-purple-400 mt-2 flex-shrink-0"></div>
                  <p className="text-gray-200">{claim}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sources Section */}
        {result.sources.length > 0 && (
          <div className="bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-8 mb-8">
            <h3 className="text-xl font-bold text-white mb-4">Trusted Sources</h3>
            <div className="space-y-2">
              {result.sources.map((source, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-white/10"
                >
                  <div className="w-2 h-2 rounded-full bg-cyan-400 flex-shrink-0"></div>
                  <p className="text-gray-300 text-sm">{source}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Original Text */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-8 mb-8">
          <h3 className="text-xl font-bold text-white mb-4">Original Text</h3>
          <p className="text-gray-200 leading-relaxed bg-white/5 p-4 rounded-lg border border-white/10 max-h-32 overflow-y-auto">
            {originalText}
          </p>
        </div>

        {/* Action Button */}
        <div className="flex justify-center">
          <button
            onClick={onNewAnalysis}
            className="px-8 py-3 bg-gradient-to-r from-purple-500 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
          >
            Analyze Another Text
          </button>
        </div>
      </div>
    </div>
  );
}
