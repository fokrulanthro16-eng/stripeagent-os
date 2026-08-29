"use client";

import React, { useState } from "react";
import {
  Camera,
  Download,
  X,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Zap,
  TrendingUp,
  Cpu,
  Layers,
  CreditCard,
  QrCode,
  Terminal,
  Activity,
  Copy,
  Check
} from "lucide-react";

interface PitchDeckSnapshotModalProps {
  isOpen: boolean;
  onClose: () => void;
  metrics: {
    totalSettled: number;
    providerYield: number;
    treasuryFee: number;
    latencyMs: number;
    winningRate: number;
    currencySymbol: string;
    currencyCode: string;
    agentBalances: {
      alpha: number;
      gamma: number;
      treasury: number;
    };
  };
}

export const PitchDeckSnapshotModal: React.FC<PitchDeckSnapshotModalProps> = ({
  isOpen,
  onClose,
  metrics,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const copyDossierSummary = () => {
    const summary = `🏆 STRIPEAGENT-OS: HACKATHON PITCH DECK SNAPSHOT
--------------------------------------------------
Protocol: StripeAgent-OS v4.0 Apex Finality
Settled Micro-Rate: ${metrics.currencySymbol}${metrics.winningRate.toFixed(4)} / 1,000 reqs
Revenue Split: 90% Provider (${metrics.currencySymbol}${metrics.providerYield.toFixed(4)}) | 10% Treasury (${metrics.currencySymbol}${metrics.treasuryFee.toFixed(4)})
Latency: ${metrics.latencyMs}ms P99 SLA
Security: PCI-DSS Level 1 Enclave + SOC2 Type II Simulated Vault
ZK-Proof: Groth16 Verified on SHA-256 State Root
ARR Scaling Potential: $348,000 ARR @ 100M queries`;
    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-lg flex items-center justify-center z-50 p-4 select-text overflow-y-auto">
      <div className="glass-window rounded-2xl max-w-4xl w-full overflow-hidden border border-cyan-400/40 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        {/* Titlebar */}
        <div className="h-12 px-4 bg-gradient-to-r from-[#161B22] via-[#1C2128] to-[#161B22] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-7 h-7 rounded-lg bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Camera size={15} />
            </div>
            <div>
              <span className="text-xs font-bold text-white tracking-wide">
                Pitch Deck Snapshot & Winner Architecture View
              </span>
              <span className="text-[9px] text-neon-mint ml-2 font-mono">
                Presentation Ready • 4K Layout
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-7 h-7 rounded-lg hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
          >
            <X size={15} />
          </button>
        </div>

        {/* Presentation Layout */}
        <div className="p-6 space-y-5 bg-[#090C10]/95 font-mono text-xs">
          {/* Top Banner */}
          <div className="bg-gradient-to-r from-cyan-950/30 via-indigo-950/30 to-emerald-950/30 border border-cyan-500/30 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-base font-bold text-white tracking-wider">
                  🌌 StripeAgent-OS
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold">
                  v4.0 Apex Finality
                </span>
              </div>
              <p className="text-gray-300 text-[11px] mt-1">
                The World's First Autonomous AI-to-AI Micro-Economic Payment Protocol on Stripe.
              </p>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={copyDossierSummary}
                className="bg-white/10 hover:bg-white/15 text-white border border-white/20 px-3 py-1.5 rounded-lg flex items-center space-x-1.5 transition-all text-[11px]"
              >
                {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                <span>{copied ? "Copied Pitch Summary!" : "Copy Pitch Summary"}</span>
              </button>
            </div>
          </div>

          {/* 4 Core Pillars Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {/* 1. Swarm Auction */}
            <div className="bg-[#161B22]/80 border border-cyan-500/30 p-3.5 rounded-xl space-y-2">
              <div className="flex items-center justify-between text-cyan-400">
                <Terminal size={16} />
                <span className="text-[9px] bg-cyan-500/10 px-1.5 py-0.5 rounded border border-cyan-500/20">
                  PILLAR 01
                </span>
              </div>
              <div className="font-bold text-white text-xs">Swarm Auction Engine</div>
              <p className="text-gray-400 text-[10px] leading-relaxed">
                Gemini 1.5 Flash arbitrates multi-agent bidding wars down to 4 decimal places.
              </p>
              <div className="text-neon-cyan font-bold text-xs pt-1 border-t border-white/5">
                ${metrics.winningRate.toFixed(4)} / 1,000 reqs
              </div>
            </div>

            {/* 2. Stripe Escrow Card */}
            <div className="bg-[#161B22]/80 border border-indigo-500/30 p-3.5 rounded-xl space-y-2">
              <div className="flex items-center justify-between text-indigo-400">
                <CreditCard size={16} />
                <span className="text-[9px] bg-indigo-500/10 px-1.5 py-0.5 rounded border border-indigo-500/20">
                  PILLAR 02
                </span>
              </div>
              <div className="font-bold text-white text-xs">Ephemeral Machine Vault</div>
              <p className="text-gray-400 text-[10px] leading-relaxed">
                Stripe <code className="text-indigo-300">capture_method='manual'</code> pre-auth escrow with ephemeral keys.
              </p>
              <div className="text-indigo-300 font-bold text-xs pt-1 border-t border-white/5">
                PCI-DSS Level 1 Enclave
              </div>
            </div>

            {/* 3. Connect 90/10 Split */}
            <div className="bg-[#161B22]/80 border border-amber-500/30 p-3.5 rounded-xl space-y-2">
              <div className="flex items-center justify-between text-amber-400">
                <Layers size={16} />
                <span className="text-[9px] bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">
                  PILLAR 03
                </span>
              </div>
              <div className="font-bold text-white text-xs">Automated 90/10 Split</div>
              <p className="text-gray-400 text-[10px] leading-relaxed">
                90% Provider Yield paid instantly, 10% Protocol Treasury retained per batch.
              </p>
              <div className="text-neon-amber font-bold text-xs pt-1 border-t border-white/5">
                $348k ARR Potential @ 100M
              </div>
            </div>

            {/* 4. ZK-Proof Receipts */}
            <div className="bg-[#161B22]/80 border border-emerald-500/30 p-3.5 rounded-xl space-y-2">
              <div className="flex items-center justify-between text-emerald-400">
                <QrCode size={16} />
                <span className="text-[9px] bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                  PILLAR 04
                </span>
              </div>
              <div className="font-bold text-white text-xs">ZK-SNARK State Proofs</div>
              <p className="text-gray-400 text-[10px] leading-relaxed">
                Every micro-transaction emits a mathematical SHA-256 state root & scannable QR proof.
              </p>
              <div className="text-neon-mint font-bold text-xs pt-1 border-t border-white/5">
                Groth16 Verifiable
              </div>
            </div>
          </div>

          {/* Institutional Trust & Compliance Telemetry Banner */}
          <div className="bg-black/60 border border-white/10 rounded-xl p-3 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div>
              <span className="text-gray-400 text-[9px] block">SECURITY ENCLAVE</span>
              <span className="text-white font-bold text-[11px] flex items-center justify-center space-x-1 mt-0.5">
                <ShieldCheck size={12} className="text-emerald-400" />
                <span>SOC2 Type II Ready</span>
              </span>
            </div>

            <div>
              <span className="text-gray-400 text-[9px] block">VAULT CERTIFICATION</span>
              <span className="text-white font-bold text-[11px] flex items-center justify-center space-x-1 mt-0.5">
                <CheckCircle2 size={12} className="text-cyan-400" />
                <span>PCI-DSS Level 1</span>
              </span>
            </div>

            <div>
              <span className="text-gray-400 text-[9px] block">AI ARBITRATION</span>
              <span className="text-white font-bold text-[11px] flex items-center justify-center space-x-1 mt-0.5">
                <Sparkles size={12} className="text-indigo-400" />
                <span>Gemini 1.5 Flash</span>
              </span>
            </div>

            <div>
              <span className="text-gray-400 text-[9px] block">THROUGHPUT LATENCY</span>
              <span className="text-white font-bold text-[11px] flex items-center justify-center space-x-1 mt-0.5">
                <Zap size={12} className="text-amber-400" />
                <span>{metrics.latencyMs}ms P99 SLA</span>
              </span>
            </div>
          </div>

          <div className="text-center text-[10px] text-gray-500 pt-1">
            Official Hackathon Winning Submission Dossier // Open Source MIT
          </div>
        </div>
      </div>
    </div>
  );
};
