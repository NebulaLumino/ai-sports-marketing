"use client";
import { useState } from "react";

function Page() {
  const [state, setState] = useState<Record<string, string>>({
          "entityType":"Professional Team",
          "goal":"Fan Acquisition",
          "platform":"Instagram",
        });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const accent = "emerald";

  const handleGenerate = async () => {
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
        "entityType": state["entityType"],
        "goal": state["goal"],
        "platform": state["platform"],
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className={"text-4xl font-bold mb-3 bg-gradient-to-r from-" + accent + "-400 to-" + accent + "-600 bg-clip-text text-transparent"}>
          AI Sports Marketing Generator
        </h1>
        <p className="text-gray-400 text-sm">Marketing campaigns, fan engagement strategies, and sponsorship content for sports brands</p>
      </div>
      <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4 text-gray-200">Parameters</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className="block text-sm font-medium mb-1">Entity Type</label>
            <select
              value={state["entityType"]}
              onChange={e => setState(s => ({...s, "entityType": e.target.value}))}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-emerald-500"
            >
<option>Professional Team</option><option>College Program</option><option>Youth League</option><option>Individual Athlete</option><option>Esports Organization</option><option>Sports Brand</option>
            </select>
          </div>
          <div><label className="block text-sm font-medium mb-1">Marketing Goal</label>
            <select
              value={state["goal"]}
              onChange={e => setState(s => ({...s, "goal": e.target.value}))}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-emerald-500"
            >
<option>Fan Acquisition</option><option>Engagement Boost</option><option>Revenue Generation</option><option>Sponsorship Sales</option><option>Ticket Sales</option><option>Merchandise Sales</option>
            </select>
          </div>
          <div><label className="block text-sm font-medium mb-1">Primary Platform</label>
            <select
              value={state["platform"]}
              onChange={e => setState(s => ({...s, "platform": e.target.value}))}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-emerald-500"
            >
<option>Instagram</option><option>TikTok</option><option>YouTube</option><option>Twitter/X</option><option>Facebook</option><option>Multi-Platform</option>
            </select>
          </div>
        </div>
        <button
          onClick={handleGenerate}
          disabled={loading}
          className={"mt-5 px-8 py-3 rounded-lg font-semibold text-white transition-all " + (loading ? "bg-" + accent + "-700 cursor-not-allowed" : "bg-" + accent + "-600 hover:bg-" + accent + "-500")}
        >
          {loading ? "Generating..." : "Generate"}
        </button>
        {error && <p className="mt-3 text-red-400 text-sm">{error}</p>}
      </div>
      {output && (
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-200">Result</h2>
          <pre className="text-gray-300 text-sm whitespace-pre-wrap font-mono">{output}</pre>
        </div>
      )}
    </main>
  );
}
export default Page;
