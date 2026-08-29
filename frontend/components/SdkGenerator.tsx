"use client";

import React, { useState } from "react";
import { Code2, Copy, Check, Terminal, ExternalLink, Sparkles, Box, Zap, CheckCircle2 } from "lucide-react";

export const SdkGenerator: React.FC = () => {
  const [selectedLang, setSelectedLang] = useState<"python" | "typescript" | "curl">("python");
  const [copied, setCopied] = useState(false);

  const snippets = {
    python: `# 1. Install: pip install stripeagent-mesh
from stripeagent import MachineMesh

# 2. Initialize Autonomous Machine Node with Escrow Pre-Auth
mesh = MachineMesh(api_key="ek_test_singularity_99482_auth", gas_ceiling=75.0)

# 3. Stream micro-settlement for 1,000 vector embeddings ($0.0029)
receipt = mesh.settle(units=1000, rate=0.0029, proof_hash="0x8f382a9...d19c")
print(f"Settled: {receipt.charge_id} | ZK Proof: {receipt.zk_root}")`,

    typescript: `// 1. Install: npm install @stripeagent/mesh
import { MachineMesh } from "@stripeagent/mesh";

// 2. Initialize Machine Mesh with Stripe Ephemeral Keys
const mesh = new MachineMesh({ apiKey: "ek_test_singularity_99482_auth", maxBudget: 50.0 });

// 3. One-line atomic micro-settlement stream
const receipt = await mesh.settle({ units: 1000, rate: 0.0029, proofHash: "0x8f38...d19c" });
console.log("Stripe Charge ID:", receipt.chargeId);`,

    curl: `# 1-Line cURL REST Execution
curl -X POST "http://localhost:8000/api/stripe/settle-micro-task" \\
  -H "Authorization: Bearer ek_test_singularity_99482_auth" \\
  -H "Content-Type: application/json" \\
  -d '{"escrow_id":"escrow_singularity_994","batch_index":1,"units_processed":1000,"rate_per_1k":0.0029}'`
  };

  const copyCode = () => {
    navigator.clipboard.writeText(snippets[selectedLang]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col h-full text-xs font-mono p-4 overflow-y-auto space-y-4 select-text">
      {/* Top Banner */}
      <div className="flex items-center justify-between bg-white/5 border border-white/10 rounded-lg p-3">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-neon-amber">
            <Zap size={16} />
          </div>
          <div>
            <div className="font-semibold text-gray-200">Interactive 3-Line SDK Code Playground</div>
            <div className="text-[10px] text-gray-400">
              Integrate Autonomous AI-to-AI Stripe Micro-Payments in under 60 seconds
            </div>
          </div>
        </div>

        <button
          onClick={copyCode}
          className="bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 px-3 py-1.5 rounded-lg flex items-center space-x-1.5 transition-all shadow-md"
        >
          {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
          <span>{copied ? "Copied 3-Line Code!" : "Copy Snippet"}</span>
        </button>
      </div>

      {/* Language Switcher Tabs */}
      <div className="flex space-x-2 border-b border-white/10 pb-2">
        {(["python", "typescript", "curl"] as const).map((lang) => (
          <button
            key={lang}
            onClick={() => setSelectedLang(lang)}
            className={`px-3 py-1.5 rounded-md uppercase text-[11px] font-bold transition-all ${
              selectedLang === lang
                ? "bg-white/15 text-neon-amber border border-amber-500/40 shadow-sm"
                : "text-gray-400 hover:text-gray-200 bg-white/5"
            }`}
          >
            {lang === "python" ? "Python (3 Lines)" : lang === "typescript" ? "TypeScript (3 Lines)" : "cURL / REST"}
          </button>
        ))}
      </div>

      {/* Code Viewer */}
      <div className="bg-black/90 border border-white/10 rounded-xl p-4 relative overflow-x-auto shadow-2xl">
        <div className="flex items-center justify-between text-[9px] text-gray-500 mb-2 border-b border-white/5 pb-1">
          <span>// STRIPEAGENT-OS CLIENT SDK // INSTANT EMBED</span>
          <span className="text-neon-cyan">v4.0 Apex Finality</span>
        </div>
        <pre className="text-gray-200 text-[11px] leading-relaxed">
          <code>{snippets[selectedLang]}</code>
        </pre>
      </div>

      {/* Benchmark Badges */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px]">
        <div className="bg-emerald-950/20 border border-emerald-500/20 p-2.5 rounded-lg">
          <div className="font-bold text-neon-mint mb-0.5">99.4% Latency Reduction</div>
          <p className="text-gray-400 text-[10px]">
            Sub-80ms micro-settlement streaming vs 12s standard web payments.
          </p>
        </div>
        <div className="bg-cyan-950/20 border border-cyan-500/20 p-2.5 rounded-lg">
          <div className="font-bold text-neon-cyan mb-0.5">Avg Gas Savings: $0.0012/call</div>
          <p className="text-gray-400 text-[10px]">
            Zero blockchain gas fees with native Stripe Virtual Machine cards.
          </p>
        </div>
        <div className="bg-amber-950/20 border border-amber-500/20 p-2.5 rounded-lg">
          <div className="font-bold text-neon-amber mb-0.5">ZK-SNARK Immutability</div>
          <p className="text-gray-400 text-[10px]">
            Cryptographic SHA-256 state proofs generated for every transaction.
          </p>
        </div>
      </div>
    </div>
  );
};
