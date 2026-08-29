"use client";

import React, { useState, useEffect } from "react";
import {
  Terminal,
  CreditCard,
  Activity,
  Code2,
  Cpu,
  Zap,
  ShieldCheck,
  ShieldAlert,
  Radio,
  Clock,
  RotateCcw,
  Play,
  Layers,
  CheckCircle2,
  Sparkles,
  Flame,
  Volume2,
  VolumeX,
  Globe,
  DollarSign,
  TrendingDown,
  Gauge,
  Camera
} from "lucide-react";

interface TaskbarHUDProps {
  activeWindows: { [key: string]: boolean };
  minimizedWindows: { [key: string]: boolean };
  selectedCurrency?: string;
  onCurrencyChange?: (curr: string) => void;
  voiceEnabled?: boolean;
  onToggleVoice?: () => void;
  circuitBreakerTripped?: boolean;
  onToggleAnomalySpike?: () => void;
  liveTps?: number;
  onOpenPitchDeck?: () => void;
  onToggleWindow: (id: string) => void;
  onRunAutonomousPipeline: () => void;
  onResetDemo: () => void;
  isPipelineRunning: boolean;
  walletBalances?: {
    agentA: number;
    agentB: number;
    agentGamma: number;
    treasury: number;
    gasCeiling: number;
    totalSpent: number;
  };
}

export const TaskbarHUD: React.FC<TaskbarHUDProps> = ({
  activeWindows,
  minimizedWindows,
  selectedCurrency = "USD",
  onCurrencyChange = () => {},
  voiceEnabled = false,
  onToggleVoice = () => {},
  circuitBreakerTripped = false,
  onToggleAnomalySpike = () => {},
  liveTps = 0.0,
  onOpenPitchDeck = () => {},
  onToggleWindow,
  onRunAutonomousPipeline,
  onResetDemo,
  isPipelineRunning,
  walletBalances = {
    agentA: 250.0,
    agentB: 84.5,
    agentGamma: 140.0,
    treasury: 32.4,
    gasCeiling: 75.0,
    totalSpent: 0.0,
  },
}) => {
  const [timeStr, setTimeStr] = useState<string>("");
  const [rpcPing, setRpcPing] = useState<number>(8.8);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const pingInterval = setInterval(() => {
      setRpcPing(Number((7.8 + Math.random() * 2.2).toFixed(1)));
    }, 4000);
    return () => clearInterval(pingInterval);
  }, []);

  const currencies = [
    { code: "USD", symbol: "$" },
    { code: "EUR", symbol: "€" },
    { code: "GBP", symbol: "£" },
    { code: "JPY", symbol: "¥" },
  ];

  const apps = [
    { id: "terminal", name: "3-Agent Swarm Terminal", icon: Terminal, color: "text-neon-cyan" },
    { id: "vault", name: "Stripe Escrow Vault", icon: CreditCard, color: "text-neon-indigo" },
    { id: "telemetry", name: "Micro-Billing Matrix", icon: Activity, color: "text-neon-mint" },
    { id: "sdk", name: "3-Line SaaS SDK", icon: Code2, color: "text-neon-amber" },
  ];

  return (
    <>
      {/* ========================================= */}
      {/* TOP SYSTEM HUD BAR                         */}
      {/* ========================================= */}
      <header className="fixed top-0 left-0 right-0 h-10 bg-[#0D1117]/95 backdrop-blur-xl border-b border-white/10 px-3 sm:px-4 flex items-center justify-between z-50 text-xs select-none">
        {/* Left: OS Brand & Pitch Deck Exporter */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          <div className="flex items-center space-x-1.5">
            <div className="w-5 h-5 rounded bg-gradient-to-tr from-cyan-400 via-indigo-500 to-emerald-400 flex items-center justify-center shadow-neon-cyan">
              <Zap size={12} className="text-black font-black" />
            </div>
            <span className="font-bold tracking-wider text-white bg-gradient-to-r from-white via-cyan-200 to-indigo-300 bg-clip-text text-transparent">
              StripeAgent-OS
            </span>
            <span className="text-[9px] uppercase font-mono px-1.5 py-0.5 rounded bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 text-cyan-300 border border-cyan-500/30">
              v4.0 Apex
            </span>
          </div>

          <div className="h-4 w-px bg-white/10 hidden md:block" />

          {/* Instant Pitch Deck Snapshot Button */}
          <button
            onClick={onOpenPitchDeck}
            className="flex items-center space-x-1 px-2.5 py-0.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-neon-cyan text-[10px] font-mono font-bold transition-all shadow-neon-cyan"
            title="Open High-Res Presentation Pitch Deck Snapshot"
          >
            <Camera size={11} />
            <span>📸 Pitch Deck Snapshot</span>
          </button>

          {/* Autonomous Circuit Breaker Anomaly Trigger */}
          <button
            onClick={onToggleAnomalySpike}
            className={`flex items-center space-x-1.5 px-2 py-0.5 rounded-lg text-[10px] font-mono font-bold transition-all ${
              circuitBreakerTripped
                ? "bg-red-500/30 border border-red-500/60 text-red-300 animate-pulse shadow-lg shadow-red-500/30"
                : "bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300"
            }`}
            title="Demonstrate Autonomous Risk Management & Circuit Breaker"
          >
            {circuitBreakerTripped ? (
              <>
                <ShieldAlert size={12} className="text-red-400 animate-bounce" />
                <span>CIRCUIT TRIPPED (FROZEN)</span>
              </>
            ) : (
              <>
                <ShieldCheck size={12} className="text-amber-400" />
                <span>Trigger Anomaly Spike</span>
              </>
            )}
          </button>

          {/* Cross-Border FX Selector */}
          <div className="hidden lg:flex items-center space-x-1 bg-black/40 border border-white/10 px-1.5 py-0.5 rounded-lg">
            <Globe size={11} className="text-cyan-400" />
            <div className="flex space-x-0.5">
              {currencies.map((c) => (
                <button
                  key={c.code}
                  onClick={() => onCurrencyChange(c.code)}
                  className={`px-1.5 py-0.2 rounded text-[9px] font-mono font-bold transition-all ${
                    selectedCurrency === c.code
                      ? "bg-cyan-500/30 text-neon-cyan border border-cyan-500/50 shadow-sm"
                      : "text-gray-400 hover:text-gray-200"
                  }`}
                >
                  {c.code}
                </button>
              ))}
            </div>
          </div>

          {/* Voice AI Comms Toggle */}
          <button
            onClick={onToggleVoice}
            className={`hidden sm:flex items-center space-x-1 px-2 py-0.5 rounded-lg border text-[10px] font-mono transition-all ${
              voiceEnabled
                ? "bg-cyan-500/20 border-cyan-500/40 text-cyan-300 shadow-neon-cyan"
                : "bg-white/5 border-white/10 text-gray-400 hover:text-gray-200"
            }`}
          >
            {voiceEnabled ? <Volume2 size={11} className="text-cyan-400" /> : <VolumeX size={11} />}
            <span>{voiceEnabled ? "Voice ON" : "Voice Muted"}</span>
          </button>
        </div>

        {/* Center: Autonomous One-Click Protocol Orchestrator */}
        <div className="flex items-center space-x-2">
          <button
            onClick={onRunAutonomousPipeline}
            disabled={isPipelineRunning || circuitBreakerTripped}
            className={`flex items-center space-x-2 px-3 py-1 rounded-lg font-medium transition-all shadow-lg ${
              circuitBreakerTripped
                ? "bg-red-950/60 text-red-300 border border-red-500/40 cursor-not-allowed"
                : isPipelineRunning
                ? "bg-indigo-600/50 text-indigo-200 border border-indigo-400/40 cursor-wait animate-pulse"
                : "bg-gradient-to-r from-cyan-500 via-indigo-600 to-emerald-500 text-white hover:opacity-95 shadow-neon-cyan hover:scale-[1.02] active:scale-[0.98]"
            }`}
          >
            <Play size={12} className={isPipelineRunning ? "animate-spin" : "fill-current"} />
            <span className="text-xs font-semibold tracking-wide">
              {circuitBreakerTripped
                ? "Execution Frozen by Circuit Breaker"
                : isPipelineRunning
                ? "Running Apex Swarm Flow..."
                : "Run Apex Swarm Flow"}
            </span>
          </button>
        </div>

        {/* Right: Agent Gas/Balances & Clock */}
        <div className="flex items-center space-x-2 font-mono text-[11px]">
          {/* Agent Alpha */}
          <div className="hidden sm:flex items-center space-x-1 text-gray-300 bg-white/5 border border-white/10 px-2 py-0.5 rounded-md">
            <span className="text-gray-400 text-[10px]">Alpha:</span>
            <span className="text-neon-cyan font-bold">${(walletBalances?.agentA ?? 250).toFixed(2)}</span>
          </div>

          {/* Agent Gamma */}
          <div className="hidden md:flex items-center space-x-1 text-gray-300 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md">
            <span className="text-emerald-400 text-[10px]">Gamma:</span>
            <span className="text-neon-mint font-bold">${(walletBalances?.agentGamma ?? 140).toFixed(2)}</span>
          </div>

          {/* Treasury */}
          <div className="hidden lg:flex items-center space-x-1 text-gray-300 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-md">
            <span className="text-amber-400 text-[10px]">Treasury:</span>
            <span className="text-neon-amber font-bold">${(walletBalances?.treasury ?? 32.4).toFixed(2)}</span>
          </div>

          <button
            onClick={onResetDemo}
            title="Reset Swarm Demo State"
            className="p-1.5 rounded hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
          >
            <RotateCcw size={13} />
          </button>

          {/* Clock */}
          <div className="flex items-center space-x-1 text-gray-200 bg-black/40 px-2 py-0.5 rounded border border-white/5">
            <Clock size={11} className="text-indigo-400" />
            <span>{timeStr || "00:00:00"}</span>
          </div>
        </div>
      </header>

      {/* ========================================= */}
      {/* BOTTOM DESKTOP TASKBAR / DOCK             */}
      {/* ========================================= */}
      <footer className="fixed bottom-0 left-0 right-0 h-11 bg-[#090C10]/95 backdrop-blur-2xl border-t border-white/10 px-4 flex items-center justify-between z-50 select-none">
        {/* Left: App Quick Launchers */}
        <div className="flex items-center space-x-1.5">
          <div className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-gray-400 text-[10px] font-mono mr-1">
            APEX FINALITY
          </div>
          {apps.map((app) => {
            const Icon = app.icon;
            const isOpen = activeWindows[app.id];
            const isMin = minimizedWindows[app.id];

            return (
              <button
                key={app.id}
                onClick={() => onToggleWindow(app.id)}
                className={`group flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all relative ${
                  isOpen && !isMin
                    ? "bg-white/10 border border-white/20 text-white shadow-sm"
                    : isOpen && isMin
                    ? "bg-white/5 border border-white/10 text-gray-400 hover:bg-white/10"
                    : "text-gray-400 hover:bg-white/5 hover:text-gray-200 border border-transparent"
                }`}
              >
                <Icon size={14} className={app.color} />
                <span className="hidden sm:inline">{app.name}</span>
                {isOpen && (
                  <span
                    className={`absolute bottom-0.5 left-1/2 transform -translate-x-1/2 w-4 h-0.5 rounded-full ${
                      isMin ? "bg-gray-500" : "bg-neon-cyan shadow-neon-cyan"
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Right: Security & Network Telemetry Pill */}
        <div className="flex items-center space-x-3 text-[11px] text-gray-400 font-mono">
          <div className="hidden sm:flex items-center space-x-1.5 text-emerald-400">
            <CheckCircle2 size={12} />
            <span className="text-gray-300">PCI-DSS Level 1 Enclave</span>
            <span className="text-gray-500">|</span>
            <span className="text-cyan-400">SOC2 Type II Simulation</span>
            <span className="text-gray-500">|</span>
            <span className="text-neon-amber font-bold">Gas Savings: $0.0012/call</span>
          </div>
          <div className="h-3 w-px bg-white/10" />
          <div className="flex items-center space-x-1 text-gray-300">
            <Radio size={12} className="text-cyan-400 animate-pulse" />
            <span>APEX LIVE</span>
          </div>
        </div>
      </footer>
    </>
  );
};
