"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Terminal as TermIcon,
  Bot,
  Sparkles,
  ArrowRight,
  ShieldAlert,
  FileCheck2,
  Cpu,
  Hash,
  Play,
  RotateCcw,
  Clock,
  Layers,
  Radio,
  Zap,
  TrendingDown,
  Volume2
} from "lucide-react";

interface NegotiationMessage {
  speaker: string;
  role: string;
  message: string;
  metrics?: Record<string, any>;
  step?: number;
}

interface ContractPayload {
  task_name: string;
  requester: string;
  winning_provider?: string;
  provider?: string;
  units: number;
  rate_per_1k_usd: number;
  total_contract_usd: number;
  revenue_split?: {
    provider_90_usd: number;
    protocol_treasury_10_usd: number;
  };
  guaranteed_latency_ms: number;
  arbitration_policy: string;
  timestamp_utc: string;
}

interface AgentTerminalProps {
  transcript: NegotiationMessage[];
  contract: ContractPayload | null;
  signature: string | null;
  winnerAgentName?: string;
  isNegotiating: boolean;
  onStartNegotiation: (params: {
    taskName: string;
    units: number;
    budget: number;
    targetRate: number;
    latency: number;
  }) => void;
}

export const AgentTerminal: React.FC<AgentTerminalProps> = ({
  transcript,
  contract,
  signature,
  winnerAgentName,
  isNegotiating,
  onStartNegotiation,
}) => {
  const [taskName, setTaskName] = useState("High-Density Vector Indexing & Embedding");
  const [units, setUnits] = useState(50000);
  const [budget, setBudget] = useState(0.25);
  const [targetRate, setTargetRate] = useState(0.0034);
  const [latency, setLatency] = useState(200);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [transcript]);

  return (
    <div className="flex flex-col h-full text-xs font-mono select-text">
      {/* ==================================================== */}
      {/* HOLOGRAPHIC NEURAL MESH & AUDIO REACTIVE WAVEFORM    */}
      {/* ==================================================== */}
      <div className="px-4 py-2 bg-gradient-to-r from-[#0D1117] via-[#161B22] to-[#0D1117] border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center space-x-2.5">
          <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
          <div className="flex flex-col">
            <div className="flex items-center space-x-2">
              <span className="text-[11px] font-bold text-white tracking-wide">
                Swarm Neural Mesh v2.0
              </span>
              <span className="text-[9px] px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                3-Node Auction Active
              </span>
            </div>
            <span className="text-[9px] text-gray-400">
              Agent-Alpha (Req) ⟷ Agent-Beta (Vector) ⟷ Agent-Gamma (GPU)
            </span>
          </div>
        </div>

        {/* Dynamic Audio Reactive Waveform Bars */}
        <div className="flex items-center space-x-1 h-7 bg-black/40 px-3 py-1 rounded-full border border-cyan-500/20 shadow-inner">
          <Volume2 size={12} className={isNegotiating ? "text-neon-cyan animate-pulse" : "text-gray-500"} />
          {[12, 24, 18, 28, 14, 22, 30, 16, 26, 12, 20, 28, 14, 25, 10].map((h, i) => (
            <div
              key={i}
              className={`w-1 rounded-full transition-all duration-150 ${
                isNegotiating
                  ? "bg-gradient-to-t from-cyan-500 via-indigo-400 to-emerald-400 wave-bar"
                  : "bg-cyan-500/30 h-2"
              }`}
              style={{
                height: isNegotiating ? undefined : `${h * 0.3}px`,
                animationDelay: `${(i % 5) * 0.15}s`,
                animationDuration: `${0.6 + (i % 4) * 0.2}s`,
              }}
            />
          ))}
          <span className="text-[9px] font-bold text-cyan-300 ml-1">
            {isNegotiating ? "SYNTHESIZING" : "IDLE MESH"}
          </span>
        </div>
      </div>

      {/* Parameter Control Header */}
      <div className="p-3 bg-[#161B22]/70 border-b border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div>
          <label className="text-[10px] text-gray-400 block mb-1">AUCTION TASK</label>
          <input
            type="text"
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
            className="w-full bg-black/40 border border-white/10 rounded px-2 py-1 text-gray-200 text-[11px] focus:border-neon-cyan outline-none"
          />
        </div>

        <div>
          <label className="text-[10px] text-gray-400 block mb-1">UNITS (EMBEDDINGS)</label>
          <input
            type="number"
            value={units}
            step={5000}
            onChange={(e) => setUnits(Number(e.target.value))}
            className="w-full bg-black/40 border border-white/10 rounded px-2 py-1 text-gray-200 text-[11px] focus:border-neon-cyan outline-none"
          />
        </div>

        <div>
          <label className="text-[10px] text-gray-400 block mb-1">TARGET BASELINE ($/1K)</label>
          <input
            type="number"
            value={targetRate}
            step={0.0001}
            onChange={(e) => setTargetRate(Number(e.target.value))}
            className="w-full bg-black/40 border border-white/10 rounded px-2 py-1 text-neon-cyan font-bold text-[11px] focus:border-neon-cyan outline-none"
          />
        </div>

        <div className="flex items-end">
          <button
            onClick={() =>
              onStartNegotiation({
                taskName,
                units,
                budget,
                targetRate,
                latency,
              })
            }
            disabled={isNegotiating}
            className="w-full bg-gradient-to-r from-cyan-500/20 via-indigo-500/20 to-emerald-500/20 hover:bg-cyan-500/30 text-neon-cyan border border-cyan-500/40 hover:border-cyan-400 font-semibold py-1.5 px-3 rounded flex items-center justify-center space-x-1.5 transition-all shadow-neon-cyan disabled:opacity-50"
          >
            <Sparkles size={13} className={isNegotiating ? "animate-spin" : ""} />
            <span>{isNegotiating ? "Running Swarm Auction..." : "Trigger 3-Agent Auction"}</span>
          </button>
        </div>
      </div>

      {/* Main Terminal Chat & Contract Split */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Left: 3-Agent Chat Stream */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#090C10]/95"
        >
          {transcript.length === 0 && !isNegotiating && (
            <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-2 py-12">
              <Bot size={28} className="text-gray-600 animate-pulse" />
              <p className="text-center max-w-sm">
                3-Agent Swarm Terminal ready. Click <span className="text-neon-cyan">"Trigger 3-Agent Auction"</span> to launch the real-time bidding war between <strong className="text-indigo-400">Agent-Beta</strong> ($0.0034) and <strong className="text-emerald-400">Agent-Gamma</strong> ($0.0029) arbitrated by Gemini!
              </p>
            </div>
          )}

          {transcript.map((msg, index) => {
            const isRequester = msg.role === "REQUESTER" || msg.speaker.includes("Alpha");
            const isBeta = msg.speaker.includes("Beta");
            const isGamma = msg.speaker.includes("Gamma") || msg.role === "GPU_PROVIDER";
            const isArbiter = msg.speaker.includes("Arbiter") || msg.role === "ARBITRATOR";

            return (
              <div
                key={index}
                className={`p-3 rounded-lg border transition-all ${
                  isRequester
                    ? "bg-cyan-950/20 border-cyan-500/30 text-cyan-100"
                    : isBeta
                    ? "bg-indigo-950/20 border-indigo-500/30 text-indigo-100"
                    : isGamma
                    ? "bg-emerald-950/25 border-emerald-500/40 text-emerald-100 shadow-sm"
                    : "bg-amber-950/25 border-amber-500/40 text-amber-100 shadow-neon-amber"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center space-x-2">
                    <span
                      className={`font-bold px-1.5 py-0.5 rounded text-[10px] ${
                        isRequester
                          ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30"
                          : isBeta
                          ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
                          : isGamma
                          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                          : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                      }`}
                    >
                      {msg.speaker}
                    </span>
                    <span className="text-[10px] text-gray-400">
                      [{isRequester ? "REQUESTER" : isBeta ? "VECTOR_NODE" : isGamma ? "GPU_NODE_PRO" : "GEMINI_ARBITER"}]
                    </span>
                    {isGamma && (
                      <span className="text-[9px] bg-emerald-500/20 text-emerald-400 px-1 py-0.2 rounded border border-emerald-500/30 flex items-center space-x-0.5">
                        <TrendingDown size={9} />
                        <span>Undercut $0.0029</span>
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-gray-500 font-mono">
                    STEP 0{index + 1} // SWARM_AUCTION
                  </span>
                </div>

                <p className="text-gray-200 text-[11px] leading-relaxed">
                  {msg.message}
                </p>

                {msg.metrics && (
                  <div className="mt-2 pt-2 border-t border-white/5 flex flex-wrap gap-2 text-[10px] text-gray-400">
                    {Object.entries(msg.metrics).map(([k, v]) => (
                      <span
                        key={k}
                        className="bg-black/40 px-1.5 py-0.5 rounded border border-white/5"
                      >
                        {k}: <strong className="text-gray-200">{String(v)}</strong>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {isNegotiating && (
            <div className="p-3 rounded-lg border border-white/10 bg-white/5 flex items-center space-x-3 text-neon-cyan animate-pulse">
              <Sparkles size={16} className="animate-spin" />
              <span>3-Agent Bidding War active. Gemini evaluating latency vs rate invariants...</span>
            </div>
          )}
        </div>

        {/* Right: Cryptographic Sealed Contract Panel */}
        <div className="w-full md:w-80 border-t md:border-t-0 md:border-l border-white/10 bg-[#0D1117] p-3.5 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-1.5 text-neon-mint font-semibold">
                <FileCheck2 size={14} />
                <span>Deterministic SLA Contract</span>
              </div>
              <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                {contract ? "SEALED" : "AWAITING"}
              </span>
            </div>

            {contract ? (
              <div className="space-y-2.5">
                <div className="bg-black/50 p-2 rounded border border-white/5 space-y-1">
                  <div className="text-[10px] text-gray-400">WINNING AUCTION RATE</div>
                  <div className="text-neon-cyan font-bold text-base flex items-baseline justify-between">
                    <span>${contract.rate_per_1k_usd.toFixed(4)} <span className="text-[10px] text-gray-400 font-normal">/ 1,000 reqs</span></span>
                    <span className="text-[10px] text-emerald-400 font-normal">(-14.7% Best)</span>
                  </div>
                  <div className="text-[10px] text-gray-300 font-mono">
                    Provider: <strong className="text-emerald-400">{winnerAgentName || "Agent-Gamma (GPU)"}</strong>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-black/30 p-1.5 rounded border border-white/5">
                    <span className="text-gray-400 block">TOTAL VOLUME</span>
                    <span className="text-white font-semibold">{contract.units.toLocaleString()} units</span>
                  </div>
                  <div className="bg-black/30 p-1.5 rounded border border-white/5">
                    <span className="text-gray-400 block">MAX ESCROW</span>
                    <span className="text-neon-mint font-semibold">${contract.total_contract_usd.toFixed(4)}</span>
                  </div>
                  <div className="bg-black/30 p-1.5 rounded border border-white/5">
                    <span className="text-gray-400 block">P99 LATENCY</span>
                    <span className="text-emerald-300 font-semibold">&lt;{contract.guaranteed_latency_ms}ms</span>
                  </div>
                  <div className="bg-black/30 p-1.5 rounded border border-white/5">
                    <span className="text-gray-400 block">REVENUE SPLIT</span>
                    <span className="text-amber-300 font-semibold">90% Node / 10% Protocol</span>
                  </div>
                </div>

                {signature && (
                  <div className="mt-2 bg-black/60 p-2 rounded border border-emerald-500/30">
                    <div className="flex items-center space-x-1 text-[10px] text-emerald-400 mb-1">
                      <Hash size={11} />
                      <span className="font-bold">HMAC-SHA256 SIGNATURE</span>
                    </div>
                    <p className="text-[9px] font-mono text-gray-400 break-all leading-tight">
                      {signature}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-[11px] text-gray-500 text-center py-8">
                Contract will seal deterministically upon 3-Agent Swarm consensus.
              </div>
            )}
          </div>

          <div className="mt-3 pt-3 border-t border-white/10 text-[9px] text-gray-400 space-y-1">
            <div className="flex justify-between">
              <span>Arbiter:</span>
              <span className="text-gray-200">Gemini 1.5 Flash Micro-Arbiter</span>
            </div>
            <div className="flex justify-between">
              <span>Split Model:</span>
              <span className="text-amber-400">90% Provider / 10% Treasury</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
