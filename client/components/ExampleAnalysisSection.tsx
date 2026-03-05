import { XCircle } from "lucide-react";

export default function ExampleAnalysisSection() {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Example Analysis
          </h2>
          <p className="text-gray-400 text-lg">
            See how TruthGuard AI analyzes fake news in real-time
          </p>
        </div>

        {/* Example Card */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Input Example */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-8">
            <h3 className="text-lg font-bold text-white mb-4">Input</h3>
            <div className="bg-white/5 rounded-lg p-6 border border-white/10">
              <p className="text-gray-200 leading-relaxed italic">
                "Drinking hot water cures COVID."
              </p>
            </div>
          </div>

          {/* Result Example */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-8">
            <h3 className="text-lg font-bold text-white mb-4">Result</h3>

            {/* Credibility Score */}
            <div className="mb-4">
              <p className="text-sm text-gray-400 font-semibold mb-2">
                Credibility Score
              </p>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-red-500 to-pink-500 rounded-full"
                    style={{ width: "20%" }}
                  ></div>
                </div>
                <span className="text-red-400 font-bold">20%</span>
              </div>
            </div>

            {/* Status */}
            <div className="mb-6">
              <p className="text-sm text-gray-400 font-semibold mb-2">Status</p>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/20 border border-red-500/50 text-red-400">
                <XCircle className="w-4 h-4" />
                <span className="font-semibold">Likely Fake</span>
              </div>
            </div>

            {/* Explanation */}
            <div>
              <p className="text-sm text-gray-400 font-semibold mb-2">
                Explanation
              </p>
              <p className="text-gray-300 text-sm leading-relaxed">
                WHO confirms there is no scientific evidence supporting this
                claim. Hot water does not treat COVID-19.
              </p>
            </div>
          </div>
        </div>

        {/* Key Insights */}
        <div className="mt-12 bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-8">
          <h3 className="text-lg font-bold text-white mb-4">Why This Was Marked as Fake</h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-red-400 mt-2 flex-shrink-0"></div>
              <p className="text-gray-300">
                No scientific evidence from WHO or medical authorities supports
                this claim
              </p>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-red-400 mt-2 flex-shrink-0"></div>
              <p className="text-gray-300">
                Contradicts established medical guidelines for COVID-19 treatment
              </p>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-red-400 mt-2 flex-shrink-0"></div>
              <p className="text-gray-300">
                Similar claims have been debunked by fact-checking organizations
              </p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
