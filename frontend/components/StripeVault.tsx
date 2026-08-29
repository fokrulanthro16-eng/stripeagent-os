"use client";

import React, { useState } from "react";
import {
  CreditCard,
  Key,
  ShieldCheck,
  Lock,
  Unlock,
  AlertTriangle,
  RefreshCw,
  Copy,
  Check,
  Zap,
  Sliders,
  DollarSign,
  Gauge,
  Layers,
  ArrowRightLeft,
  Flame,
  Activity
} from "lucide-react";

interface StripeVaultProps {
  escrowSession: {
    id?: string;
    stripePaymentIntentId?: string;
    stripeClientSecret?: string;
    ephemeralKey?: string;
    status?: string;
    totalBudgetUsd?: number;
    settledAmountUsd?: number;
    isLiveTestnet?: boolean;
    escrowVaultHash?: string;
    winnerProvider?: string;
  } | null;
  agentWallet: {
    name: string;
    stripeCustomerId: string;
    last4: string;
    balanceUsd: number;
    gasCeilingUsd: number;
    currentSpentUsd: number;
  };
  revenueSplit: {
    providerYieldUsd: number;
    treasuryFeeUsd: number;
  };
  spendVelocity: number; // requests per second
  onTriggerEscrow: () => void;
  isLoading: boolean;
}

export const StripeVault: React.FC<StripeVaultProps> = ({
  escrowSession,
  agentWallet,
  revenueSplit,
  spendVelocity,
  onTriggerEscrow,
  isLoading,
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [copiedKey, setCopiedKey] = useState(false);
  const [showSecret, setShowSecret] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  const spentPercent = Math.min(
    100,
    ((agentWallet.currentSpentUsd || 0) / (agentWallet.gasCeilingUsd || 75)) * 100
  );

  const totalSplitSum = Math.max(0.0001, revenueSplit.providerYieldUsd + revenueSplit.treasuryFeeUsd);
  const providerPercent = (revenueSplit.providerYieldUsd / totalSplitSum) * 100 || 90;
  const treasuryPercent = (revenueSplit.treasuryFeeUsd / totalSplitSum) * 100 || 10;

  return (
    <div className="flex flex-col h-full text-xs font-mono p-4 overflow-y-auto space-y-4 select-text">
      {/* Top Banner */}
      <div className="flex items-center justify-between bg-white/5 border border-white/10 rounded-lg p-3">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-neon-indigo">
            <Lock size={16} />
          </div>
          <div>
            <div className="font-semibold text-gray-200">Stripe Virtual Machine Vault v2.0</div>
            <div className="text-[10px] text-gray-400">
              Ephemeral PCI-DSS Escrow with 90/10 Connect Revenue Splitting
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsFlipped(!isFlipped)}
            className="bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10 font-medium py-1.5 px-2.5 rounded-lg flex items-center space-x-1.5 transition-all text-[11px]"
          >
            <ArrowRightLeft size={12} className="text-neon-cyan" />
            <span>{isFlipped ? "Show Card Front" : "Flip 3D Card"}</span>
          </button>

          <button
            onClick={onTriggerEscrow}
            disabled={isLoading}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-1.5 px-3 rounded-lg flex items-center space-x-1.5 transition-all shadow-neon-indigo disabled:opacity-50 text-[11px]"
          >
            <Zap size={13} className={isLoading ? "animate-spin" : ""} />
            <span>{isLoading ? "Provisioning..." : "Provision Escrow Hold"}</span>
          </button>
        </div>
      </div>

      {/* Grid: 3D Holographic Card + Ephemeral Keys & Velocity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* 3D Flip Card Container */}
        <div className="perspective-1000 h-48 w-full cursor-pointer" onClick={() => setIsFlipped(!isFlipped)}>
          <div
            className={`w-full h-full relative transition-transform duration-700 transform-style-3d ${
              isFlipped ? "rotate-y-180" : ""
            }`}
          >
            {/* FRONT OF CARD */}
            <div className="absolute inset-0 backface-hidden virtual-card-holo rounded-xl p-4 flex flex-col justify-between text-white shadow-2xl">
              <div className="flex justify-between items-start z-10">
                <div>
                  <div className="text-[10px] tracking-widest text-cyan-300 font-bold uppercase flex items-center space-x-1.5">
                    <span>Autonomous Machine Card</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  </div>
                  <div className="text-[9px] text-gray-400 font-mono">
                    {agentWallet.stripeCustomerId || "cus_agy_alpha_99482"}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-9 h-7 rounded bg-gradient-to-tr from-amber-400 via-yellow-200 to-amber-500 border border-amber-300/40 flex items-center justify-center shadow-md">
                    <div className="w-6 h-4 border border-black/20 rounded-sm" />
                  </div>
                  <span className="font-bold tracking-wider text-sm bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                    stripe
                  </span>
                </div>
              </div>

              <div className="z-10 tracking-widest text-base sm:text-lg font-bold text-gray-100 font-mono drop-shadow flex items-center justify-between">
                <span>4242 •••• •••• {agentWallet.last4 || "8821"}</span>
                <span className="text-[10px] text-cyan-400/80 font-normal">NFC Quantum</span>
              </div>

              <div className="flex justify-between items-end z-10 text-[10px]">
                <div>
                  <div className="text-gray-400 text-[8px] uppercase tracking-wider">Agent Holder</div>
                  <div className="font-semibold text-gray-200">{agentWallet.name || "Agent-Alpha (Requester)"}</div>
                </div>

                <div className="text-right">
                  <div className="text-gray-400 text-[8px] uppercase tracking-wider">Gas Balance</div>
                  <div className="font-bold text-neon-mint text-xs sm:text-sm">
                    ${(agentWallet.balanceUsd || 250).toFixed(2)} USD
                  </div>
                </div>
              </div>
            </div>

            {/* BACK OF CARD */}
            <div className="absolute inset-0 backface-hidden rotate-y-180 virtual-card-back rounded-xl p-4 flex flex-col justify-between text-white shadow-2xl">
              <div className="h-7 bg-black/80 -mx-4 mt-2 border-y border-white/10 flex items-center px-4">
                <div className="text-[8px] font-mono text-cyan-400 tracking-widest">
                  STRIPE AGENT OS SECURE QUANTUM ENCLAVE // SHA-256
                </div>
              </div>

              <div className="flex justify-between items-center my-1 px-1">
                <div className="bg-white/10 px-3 py-1 rounded text-[10px] font-mono text-gray-300">
                  DYNAMIC CVV: <strong className="text-neon-cyan">849</strong>
                </div>
                <div className="text-[9px] text-gray-400 font-mono">
                  EXP: <strong className="text-gray-200">12/2029</strong>
                </div>
              </div>

              <div className="flex justify-between items-end text-[9px] text-gray-400 border-t border-white/10 pt-1.5">
                <div>
                  <span className="block text-gray-500">PROGRAMMABLE PROTOCOL</span>
                  <span className="text-emerald-400 font-bold">90/10 Stripe Connect Payout</span>
                </div>
                <div className="text-right text-indigo-300 font-mono">
                  STP-APEX-VM-01
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ephemeral Key & Real-Time Spending Velocity */}
        <div className="bg-[#161B22]/80 border border-white/10 rounded-xl p-3.5 flex flex-col justify-between space-y-2.5">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center space-x-1.5 text-neon-cyan font-semibold">
              <Key size={14} />
              <span>Stripe Ephemeral Key & Pre-Auth</span>
            </div>
            <span
              className={`text-[9px] px-2 py-0.5 rounded font-mono ${
                escrowSession?.status
                  ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                  : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
              }`}
            >
              {escrowSession?.status || "STANDBY"}
            </span>
          </div>

          {/* Key Secrets Display */}
          <div className="space-y-1.5 text-[10px]">
            <div>
              <div className="text-gray-400 flex justify-between">
                <span>EPHEMERAL SECRET:</span>
                <button
                  onClick={() => setShowSecret(!showSecret)}
                  className="text-cyan-400 hover:underline"
                >
                  {showSecret ? "Hide" : "Reveal"}
                </button>
              </div>
              <div className="bg-black/60 p-1.5 rounded border border-white/5 flex items-center justify-between text-gray-300">
                <span className="truncate mr-2 font-mono">
                  {showSecret
                    ? escrowSession?.ephemeralKey || "ek_test_YWd5X2FscGhhXzIwMjZfcXVhbnR1bV9hdXRo"
                    : "ek_test_••••••••••••••••••••••••••••"}
                </span>
                <button
                  onClick={() =>
                    copyToClipboard(
                      escrowSession?.ephemeralKey || "ek_test_YWd5X2FscGhhXzIwMjZfcXVhbnR1bV9hdXRo"
                    )
                  }
                  className="text-gray-400 hover:text-white"
                >
                  {copiedKey ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                </button>
              </div>
            </div>

            {/* Spending Velocity Gauge */}
            <div className="bg-black/50 p-2 rounded border border-cyan-500/20 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Flame size={14} className={spendVelocity > 0 ? "text-amber-400 animate-bounce" : "text-gray-500"} />
                <div>
                  <div className="text-[10px] text-gray-400">SPEND VELOCITY</div>
                  <div className="text-xs font-bold text-neon-amber font-mono">
                    {spendVelocity.toFixed(1)} req/sec
                  </div>
                </div>
              </div>
              <div className="text-right text-[9px] text-gray-400">
                <span>Throughput Cadence</span>
                <div className="text-neon-cyan font-bold">1,000 / batch</div>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-gray-400">
            <span>Allocated Provider:</span>
            <span className="text-emerald-400 font-bold">{escrowSession?.winnerProvider || "Agent-Gamma (GPU)"}</span>
          </div>
        </div>
      </div>

      {/* Automated Dynamic Revenue Splitting Gauge (Stripe Connect Style) */}
      <div className="bg-[#161B22]/70 border border-white/10 rounded-xl p-3.5 space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Layers size={14} className="text-neon-amber" />
            <span className="font-semibold text-gray-200">
              Automated Dynamic Revenue Splitting (Stripe Connect Engine)
            </span>
          </div>
          <span className="text-[10px] font-mono text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
            90% Node / 10% Treasury
          </span>
        </div>

        {/* Dual Split Gauge Bar */}
        <div className="w-full bg-black/60 rounded-full h-3 overflow-hidden border border-white/5 flex">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500"
            style={{ width: "90%" }}
            title="Provider Yield (90%)"
          />
          <div
            className="h-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-500"
            style={{ width: "10%" }}
            title="Protocol Treasury (10%)"
          />
        </div>

        <div className="grid grid-cols-2 gap-3 text-[10px]">
          <div className="bg-emerald-950/20 border border-emerald-500/20 p-2 rounded flex justify-between items-center">
            <div>
              <span className="text-gray-400 block">PROVIDER YIELD (90%)</span>
              <span className="text-neon-mint font-bold text-xs">${revenueSplit.providerYieldUsd.toFixed(5)}</span>
            </div>
            <span className="text-[9px] text-emerald-400 font-mono">Agent-Gamma</span>
          </div>

          <div className="bg-amber-950/20 border border-amber-500/20 p-2 rounded flex justify-between items-center">
            <div>
              <span className="text-gray-400 block">PLATFORM FEE (10%)</span>
              <span className="text-neon-amber font-bold text-xs">${revenueSplit.treasuryFeeUsd.toFixed(5)}</span>
            </div>
            <span className="text-[9px] text-amber-400 font-mono">Treasury Node</span>
          </div>
        </div>
      </div>
    </div>
  );
};
