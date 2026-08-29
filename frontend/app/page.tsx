"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Terminal,
  CreditCard,
  Activity,
  Code2,
  Cpu,
  Layers,
  Sparkles,
  ShieldAlert,
  ShieldCheck,
  FolderLock,
  Workflow,
  Radio,
  Sliders,
  Download,
  Volume2,
  Flame,
  AlertTriangle,
  RotateCcw,
  CheckCircle2,
  Lock,
  Camera
} from "lucide-react";
import { WindowFrame } from "@/components/WindowFrame";
import { TaskbarHUD } from "@/components/TaskbarHUD";
import { AgentTerminal } from "@/components/AgentTerminal";
import { StripeVault } from "@/components/StripeVault";
import { TelemetryMatrix, MicroTx, WebhookLogItem } from "@/components/TelemetryMatrix";
import { SdkGenerator } from "@/components/SdkGenerator";
import { ZkReceiptModal } from "@/components/ZkReceiptModal";
import { PitchDeckSnapshotModal } from "@/components/PitchDeckSnapshotModal";

// FX Rates Table
const FX_MAP: Record<string, { symbol: string; rate: number }> = {
  USD: { symbol: "$", rate: 1.0 },
  EUR: { symbol: "€", rate: 0.921 },
  GBP: { symbol: "£", rate: 0.789 },
  JPY: { symbol: "¥", rate: 154.20 },
};

export default function DesktopOS() {
  // Window State
  const [openWindows, setOpenWindows] = useState<{ [key: string]: boolean }>({
    terminal: true,
    vault: true,
    telemetry: true,
    sdk: true,
  });

  const [minimizedWindows, setMinimizedWindows] = useState<{ [key: string]: boolean }>({
    terminal: false,
    vault: false,
    telemetry: false,
    sdk: false,
  });

  const [windowZIndex, setWindowZIndex] = useState<{ [key: string]: number }>({
    terminal: 10,
    vault: 11,
    telemetry: 12,
    sdk: 13,
  });
  const [topZ, setTopZ] = useState(25);

  // Multi-Currency & Voice AI
  const [selectedCurrency, setSelectedCurrency] = useState<string>("USD");
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(false);

  // Autonomous Circuit Breaker & Anomaly Detection State
  const [circuitBreakerTripped, setCircuitBreakerTripped] = useState<boolean>(false);
  const [liveTps, setLiveTps] = useState<number>(0.0);

  // Modal States
  const [zkModalOpen, setZkModalOpen] = useState(false);
  const [activeZkData, setActiveZkData] = useState<any | null>(null);
  const [pitchDeckOpen, setPitchDeckOpen] = useState(false);

  // Protocol Simulation & Data State
  const [transcript, setTranscript] = useState<any[]>([]);
  const [contract, setContract] = useState<any | null>(null);
  const [signature, setSignature] = useState<string | null>(null);
  const [winnerAgentName, setWinnerAgentName] = useState<string>("Agent-Gamma (Ultra-Low Latency GPU)");
  const [isNegotiating, setIsNegotiating] = useState(false);

  const [escrowSession, setEscrowSession] = useState<any | null>({
    id: "escrow_agy_apex_finality_99482",
    stripePaymentIntentId: "pi_agy_escrow_hold_apex_quantum",
    ephemeralKey: "ek_test_YWd5X2FscGhhXzIwMjZfcXVhbnR1bV9hdXRo",
    status: "ESCROW_LOCKED",
    totalBudgetUsd: 0.25,
    settledAmountUsd: 0.00,
    isLiveTestnet: true,
    escrowVaultHash: "0x4f820c...a19d",
    winnerProvider: "Agent-Gamma (Ultra-Low Latency GPU)"
  });

  const [walletBalances, setWalletBalances] = useState({
    agentA: 250.0,
    agentB: 84.5,
    agentGamma: 140.0,
    treasury: 32.40,
    gasCeiling: 75.0,
    totalSpent: 0.0,
  });

  const [revenueSplit, setRevenueSplit] = useState({
    providerYieldUsd: 0.00,
    treasuryFeeUsd: 0.00,
  });

  const [spendVelocity, setSpendVelocity] = useState(0.0);
  const [transactions, setTransactions] = useState<MicroTx[]>([]);
  const [webhookLogs, setWebhookLogs] = useState<WebhookLogItem[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [isPipelineRunning, setIsPipelineRunning] = useState(false);

  // Web Audio API Sound Synthesizer
  const playCyberSfx = (type: "click" | "settle" | "proof" | "alarm") => {
    if (typeof window === "undefined") return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === "click") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.06);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
        osc.start();
        osc.stop(ctx.currentTime + 0.06);
      } else if (type === "settle") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(1200, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1800, ctx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.06, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
        osc.start();
        osc.stop(ctx.currentTime + 0.08);
      } else if (type === "proof") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(520, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1040, ctx.currentTime + 0.18);
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
        osc.start();
        osc.stop(ctx.currentTime + 0.18);
      } else if (type === "alarm") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(320, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(180, ctx.currentTime + 0.25);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
        osc.start();
        osc.stop(ctx.currentTime + 0.25);
      }
    } catch (e) {}
  };

  // Browser SpeechSynthesis Voice Telemetry
  const speakVoiceLine = (text: string, speaker: string) => {
    if (!voiceEnabled || typeof window === "undefined" || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      if (speaker.includes("Alpha")) {
        utterance.pitch = 1.25;
        utterance.rate = 1.15;
      } else if (speaker.includes("Beta")) {
        utterance.pitch = 0.85;
        utterance.rate = 1.05;
      } else if (speaker.includes("Gamma")) {
        utterance.pitch = 1.35;
        utterance.rate = 1.25;
      } else {
        utterance.pitch = 1.0;
        utterance.rate = 1.0;
      }
      window.speechSynthesis.speak(utterance);
    } catch (e) {}
  };

  // Focus Window helper
  const focusWindow = (id: string) => {
    playCyberSfx("click");
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    setWindowZIndex((prev) => ({ ...prev, [id]: nextZ }));
    setMinimizedWindows((prev) => ({ ...prev, [id]: false }));
  };

  const toggleWindow = (id: string) => {
    playCyberSfx("click");
    if (!openWindows[id]) {
      setOpenWindows((prev) => ({ ...prev, [id]: true }));
      setMinimizedWindows((prev) => ({ ...prev, [id]: false }));
      focusWindow(id);
    } else if (minimizedWindows[id]) {
      setMinimizedWindows((prev) => ({ ...prev, [id]: false }));
      focusWindow(id);
    } else {
      setMinimizedWindows((prev) => ({ ...prev, [id]: true }));
    }
  };

  // Trigger Anomaly Spike & Circuit Breaker
  const handleToggleAnomaly = () => {
    if (!circuitBreakerTripped) {
      setCircuitBreakerTripped(true);
      setLiveTps(184.2);
      playCyberSfx("alarm");
      speakVoiceLine("Warning! Anomaly detected. Spend ceiling spike intercepted. Autonomous circuit breaker tripped.", "Arbiter");
    } else {
      setCircuitBreakerTripped(false);
      setLiveTps(0.0);
      playCyberSfx("click");
      speakVoiceLine("Circuit breaker reset. Normal AI micro economic stream restored.", "Alpha");
    }
  };

  // 1. 3-Agent Swarm Negotiation Handler
  const handleNegotiation = async (params: {
    taskName: string;
    units: number;
    budget: number;
    targetRate: number;
    latency: number;
  }) => {
    if (circuitBreakerTripped) return;
    setIsNegotiating(true);
    playCyberSfx("click");
    speakVoiceLine("Broadcasting compute auction across autonomous agent swarm.", "Alpha");

    try {
      const res = await fetch("/api/agent/negotiate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          task_name: params.taskName,
          requested_units: params.units,
          max_budget_usd: params.budget,
          target_rate_per_1k: params.targetRate,
          currency: selectedCurrency,
          sla_max_latency_ms: params.latency,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setTranscript(data.transcript || []);
        setContract(data.contract || null);
        setSignature(data.signature || null);
        setWinnerAgentName(data.winner_agent_name || "Agent-Gamma (Ultra-Low Latency GPU)");
        speakVoiceLine(`Auction resolved. Agent Gamma crowned winner at zero point zero zero two nine per thousand units.`, "Arbiter");
      }
    } catch (err) {
      const winningRate = 0.0029;
      setTranscript([
        {
          speaker: "Agent-Alpha",
          role: "REQUESTER",
          message: `BROADCAST_AUCTION: Requesting ${params.units.toLocaleString()} units for '${params.taskName}'. Max budget: $${params.budget.toFixed(2)}. Target baseline: $0.0034/1k.`,
          metrics: { requested_units: params.units, budget_ceiling: params.budget }
        },
        {
          speaker: "Agent-Beta",
          role: "PROVIDER",
          message: `BID_OFFER_01: Standard cluster rate $0.0034/1k with 142ms P99 latency SLA guarantee.`,
          metrics: { proposed_rate: 0.0034, latency_ms: 142.5 }
        },
        {
          speaker: "Agent-Gamma",
          role: "GPU_PROVIDER",
          message: `SWARM_UNDERCUT_02: Tensor Core GPU Node idle capacity detected. Submitting aggressive undercut to $0.0029/1k with sub-90ms latency guarantee.`,
          metrics: { proposed_rate: 0.0029, latency_ms: 88.0, undercut: "14.7%" }
        },
        {
          speaker: "Gemini-Micro-Arbiter",
          role: "ARBITRATOR",
          message: `AUCTION_RESOLVED: Agent-Gamma crowned Winner. SLA sealed at $0.0029/1k with 90% Provider Yield / 10% Protocol Treasury revenue split.`,
          metrics: { winner: "Agent-Gamma", winning_rate: 0.0029, split: "90/10_CONNECT" }
        }
      ]);
      setContract({
        task_name: params.taskName,
        requester: "Agent-Alpha",
        winning_provider: "Agent-Gamma (Ultra-Low Latency GPU)",
        units: params.units,
        rate_per_1k_usd: winningRate,
        total_contract_usd: (params.units / 1000) * winningRate,
        guaranteed_latency_ms: 88.0,
        arbitration_policy: "GEMINI_QUANTUM_ARBITER_STRIPE_ESCROW",
        timestamp_utc: new Date().toISOString(),
      });
      setSignature("0x992a01f4c7be8930491d9f823487c89a01");
      setWinnerAgentName("Agent-Gamma (Ultra-Low Latency GPU)");
    } finally {
      setIsNegotiating(false);
    }
  };

  // 2. Escrow Provisioning Handler
  const handleTriggerEscrow = async () => {
    if (circuitBreakerTripped) return;
    playCyberSfx("click");
    try {
      const res = await fetch("/api/stripe/create-escrow", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          task_name: "High-Density Vector Indexing & Embedding",
          buyer_agent_id: "agent_a_requester",
          seller_agent_id: "agent_c_gpu_node",
          total_budget_usd: 0.25,
          rate_per_1k_units: contract?.rate_per_1k_usd || 0.0029,
          currency: selectedCurrency,
          target_units: contract?.units || 50000,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setEscrowSession({
          id: data.escrow_id,
          stripePaymentIntentId: data.stripe_payment_intent_id,
          stripeClientSecret: data.stripe_client_secret,
          ephemeralKey: data.ephemeral_key,
          status: data.status,
          isLiveTestnet: data.is_live_testnet,
          escrowVaultHash: data.escrow_vault_hash,
          winnerProvider: data.winner_provider || "Agent-Gamma (Ultra-Low Latency GPU)",
        });
        speakVoiceLine("Stripe Ephemeral Pre-Authorization locked in escrow.", "Alpha");
      }
    } catch (err) {
      console.log("Escrow fallback:", err);
    }
  };

  // 3. Settle Single Micro-Batch with 90/10 Split
  const settleBatch = async (batchIdx: number) => {
    if (circuitBreakerTripped) return;
    const rate = contract?.rate_per_1k_usd || 0.0029;
    const totalAmount = rate;
    const providerCut = round(totalAmount * 0.90, 6);
    const treasuryFee = round(totalAmount * 0.10, 6);
    playCyberSfx("settle");

    try {
      const res = await fetch("/api/stripe/settle-micro-task", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          escrow_id: escrowSession?.id || "escrow_default",
          batch_index: batchIdx,
          units_processed: 1000,
          rate_per_1k: rate,
          currency: selectedCurrency,
          buyer_agent_id: "agent_a_requester",
          seller_agent_id: "agent_c_gpu_node",
        }),
      });
      const data = await res.json();
      if (data.success && data.transaction) {
        setTransactions((prev) => [data.transaction, ...prev]);
        setRevenueSplit((prev) => ({
          providerYieldUsd: prev.providerYieldUsd + providerCut,
          treasuryFeeUsd: prev.treasuryFeeUsd + treasuryFee,
        }));
        setWalletBalances((prev) => ({
          agentA: Math.max(0, prev.agentA - totalAmount),
          agentB: prev.agentB,
          agentGamma: prev.agentGamma + providerCut,
          treasury: prev.treasury + treasuryFee,
          gasCeiling: prev.gasCeiling,
          totalSpent: prev.totalSpent + totalAmount,
        }));
        setLiveTps(Number((120.0 + Math.random() * 25.0).toFixed(1)));
        setSpendVelocity(Number((14.5 + Math.random() * 8.2).toFixed(1)));
        return;
      }
    } catch (err) {
      console.log("Using local micro-settlement stream:", err);
    }

    const fallbackTx: MicroTx = {
      id: `tx_apex_${Date.now()}_${batchIdx}`,
      batch_index: batchIdx,
      units_processed: 1000,
      amount_usd: totalAmount,
      provider_cut_usd: providerCut,
      protocol_fee_usd: treasuryFee,
      latency_ms: Number((78 + Math.random() * 15).toFixed(1)),
      stripe_charge_id: `ch_agy_micro_${Math.random().toString(36).substring(2, 10)}`,
      proof_hash: `0x${Math.random().toString(36).substring(2, 14)}${Math.random().toString(36).substring(2, 14)}`,
      zk_proof_commitment: `0xzk_${Math.random().toString(36).substring(2, 16)}`,
      status: "CONFIRMED",
      timestamp: new Date().toISOString(),
    };

    setTransactions((prev) => [fallbackTx, ...prev]);
    setRevenueSplit((prev) => ({
      providerYieldUsd: prev.providerYieldUsd + providerCut,
      treasuryFeeUsd: prev.treasuryFeeUsd + treasuryFee,
    }));
    setWalletBalances((prev) => ({
      agentA: Math.max(0, prev.agentA - totalAmount),
      agentB: prev.agentB,
      agentGamma: prev.agentGamma + providerCut,
      treasury: prev.treasury + treasuryFee,
      gasCeiling: prev.gasCeiling,
      totalSpent: prev.totalSpent + totalAmount,
    }));
    setLiveTps(Number((120.0 + Math.random() * 25.0).toFixed(1)));
    setSpendVelocity(Number((14.5 + Math.random() * 8.2).toFixed(1)));
  };

  const round = (num: number, dec: number) => {
    const factor = Math.pow(10, dec);
    return Math.round(num * factor) / factor;
  };

  // 4. Stream 10 Batches
  const handleStreamContinuous = async () => {
    if (isStreaming || circuitBreakerTripped) return;
    setIsStreaming(true);
    speakVoiceLine("Streaming ten consecutive micro batches at sub cent cadence.", "Gamma");
    const startIdx = transactions.length + 1;
    for (let i = 0; i < 10; i++) {
      if (circuitBreakerTripped) break;
      await settleBatch(startIdx + i);
      await new Promise((r) => setTimeout(r, 340));
    }
    setIsStreaming(false);
    setTimeout(() => {
      setSpendVelocity(0.0);
      setLiveTps(0.0);
    }, 1200);
  };

  // 5. Simulate Webhook
  const handleSimulateWebhook = async (type: string) => {
    playCyberSfx("click");
    try {
      const res = await fetch("/api/stripe/webhook-simulator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event_type: type,
          amount_usd: 0.0029,
          currency: selectedCurrency,
          task_ref: `APEX_BATCH_${transactions.length + 1}`,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setWebhookLogs((prev) => [
          {
            id: data.event_id,
            event_type: data.event_type,
            event_id: data.event_id,
            verified: data.verified,
            response_code: data.response_code,
            latency_ms: data.latency_ms,
            payload: data.payload,
            timestamp: new Date().toISOString(),
          },
          ...prev,
        ]);
        speakVoiceLine("Stripe webhook received and verified with signature.", "Arbiter");
      }
    } catch (err) {
      setWebhookLogs((prev) => [
        {
          id: `evt_sim_${Date.now()}`,
          event_type: type,
          event_id: `evt_sim_${Math.random().toString(36).substring(2, 10)}`,
          verified: true,
          response_code: 200,
          latency_ms: 14.4,
          payload: {
            id: `pi_${Date.now()}`,
            object: "payment_intent",
            amount: 29,
            status: "succeeded",
            metadata: { protocol: "StripeAgent-OS-v4.0-Apex", currency: selectedCurrency },
          },
          timestamp: new Date().toISOString(),
        },
        ...prev,
      ]);
    }
  };

  // 6. View Cryptographic ZK-Receipt Modal
  const handleViewZkReceipt = (tx: MicroTx) => {
    playCyberSfx("proof");
    const currencyInfo = FX_MAP[selectedCurrency] || FX_MAP.USD;
    setActiveZkData({
      receiptId: `zk_rec_${tx.id.replace("tx_", "")}`,
      escrowId: tx.escrow_id || "escrow_apex_994",
      batchIndex: tx.batch_index,
      amountUsd: tx.amount_usd,
      currency: selectedCurrency,
      currencySymbol: currencyInfo.symbol,
      stateRootHash: tx.proof_hash,
      nullifierHash: `0xnull_${tx.proof_hash.substring(2, 24)}`,
      qrVerificationData: `STP_ZK_${tx.id}_${tx.amount_usd}_${tx.proof_hash}`,
      circuitName: "Groth16_Stripe_MicroSettlement_v3",
      verifiedAt: tx.timestamp || new Date().toISOString(),
    });
    setZkModalOpen(true);
  };

  // 7. Export Full Audit JSON
  const handleExportAuditJson = () => {
    playCyberSfx("proof");
    const auditLedger = {
      protocol: "StripeAgent-OS v4.0 Apex Finality",
      export_timestamp: new Date().toISOString(),
      currency: selectedCurrency,
      contract_terms: contract,
      contract_signature: signature,
      escrow_session: escrowSession,
      wallet_balances: walletBalances,
      revenue_split_summary: revenueSplit,
      micro_transactions: transactions,
      webhook_logs: webhookLogs,
    };

    const blob = new Blob([JSON.stringify(auditLedger, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `stripeagent_os_apex_audit_${Date.now()}.json`;
    a.click();
    speakVoiceLine("Audit ledger JSON exported successfully.", "Arbiter");
  };

  // 8. Complete Autonomous End-to-End Orchestrator
  const runAutonomousPipeline = async () => {
    if (isPipelineRunning || circuitBreakerTripped) return;
    setIsPipelineRunning(true);
    playCyberSfx("click");

    setOpenWindows((prev) => ({ ...prev, terminal: true, vault: true, telemetry: true }));
    setMinimizedWindows((prev) => ({ ...prev, terminal: false, vault: false, telemetry: false }));
    focusWindow("terminal");

    // Step A: 3-Agent Swarm Auction
    await handleNegotiation({
      taskName: "High-Density Vector Indexing & Embedding",
      units: 50000,
      budget: 0.25,
      targetRate: 0.0034,
      latency: 180,
    });

    await new Promise((r) => setTimeout(r, 600));

    // Step B: Escrow Pre-Auth Hold
    focusWindow("vault");
    await handleTriggerEscrow();

    await new Promise((r) => setTimeout(r, 600));

    // Step C: Micro-Settlement Streaming with 90/10 Split
    focusWindow("telemetry");
    setIsStreaming(true);
    for (let i = 1; i <= 8; i++) {
      if (circuitBreakerTripped) break;
      await settleBatch(transactions.length + 1);
      await new Promise((r) => setTimeout(r, 340));
    }
    setIsStreaming(false);
    setTimeout(() => {
      setSpendVelocity(0.0);
      setLiveTps(0.0);
    }, 1200);

    // Step D: Stripe Webhook
    await handleSimulateWebhook("payment_intent.succeeded");

    // Step E: Open ZK-Proof
    if (transactions.length > 0) {
      handleViewZkReceipt(transactions[0]);
    }

    setIsPipelineRunning(false);
  };

  // 9. Reset State
  const handleReset = async () => {
    playCyberSfx("click");
    try {
      await fetch("/api/system/reset-demo", { method: "POST" });
    } catch (e) {}
    setTransactions([]);
    setWebhookLogs([]);
    setTranscript([]);
    setContract(null);
    setSignature(null);
    setSpendVelocity(0.0);
    setLiveTps(0.0);
    setCircuitBreakerTripped(false);
    setRevenueSplit({ providerYieldUsd: 0.0, treasuryFeeUsd: 0.0 });
    setWalletBalances({
      agentA: 250.0,
      agentB: 84.5,
      agentGamma: 140.0,
      treasury: 32.40,
      gasCeiling: 75.0,
      totalSpent: 0.0,
    });
  };

  const currencyInfo = FX_MAP[selectedCurrency] || FX_MAP.USD;

  return (
    <div className="os-desktop-bg relative w-screen h-screen overflow-hidden">
      {/* Ambient Grid Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/3 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Flashing Autonomous Circuit Breaker Alert Banner */}
      {circuitBreakerTripped && (
        <div className="fixed top-12 left-1/2 transform -translate-x-1/2 z-40 bg-red-950/90 border border-red-500/80 text-red-200 px-4 py-2.5 rounded-xl shadow-2xl backdrop-blur-xl flex items-center space-x-3 max-w-xl animate-bounce">
          <ShieldAlert size={20} className="text-red-400" />
          <div className="text-xs">
            <strong className="block text-red-300 font-bold uppercase tracking-wider">
              Autonomous Circuit Breaker Tripped
            </strong>
            <span className="text-[11px] text-gray-300">
              Rogue burst of 184 req/sec intercepted. All agent settlement pipelines frozen to safeguard Stripe vault balances.
            </span>
          </div>
          <button
            onClick={handleToggleAnomaly}
            className="bg-red-600 hover:bg-red-500 text-white font-bold px-3 py-1 rounded text-xs transition-all shadow-md ml-auto"
          >
            Restore Stream
          </button>
        </div>
      )}

      {/* Top and Bottom Windows X-Lite OS HUD */}
      <TaskbarHUD
        activeWindows={openWindows}
        minimizedWindows={minimizedWindows}
        selectedCurrency={selectedCurrency}
        onCurrencyChange={(curr) => {
          setSelectedCurrency(curr);
          playCyberSfx("click");
          speakVoiceLine(`Settlement currency switched to ${curr}.`, "Arbiter");
        }}
        voiceEnabled={voiceEnabled}
        onToggleVoice={() => {
          setVoiceEnabled(!voiceEnabled);
          playCyberSfx("click");
          if (!voiceEnabled) {
            speakVoiceLine("Autonomous AI voice telemetry online.", "Alpha");
          }
        }}
        circuitBreakerTripped={circuitBreakerTripped}
        onToggleAnomalySpike={handleToggleAnomaly}
        liveTps={liveTps}
        onOpenPitchDeck={() => {
          playCyberSfx("click");
          setPitchDeckOpen(true);
        }}
        onToggleWindow={toggleWindow}
        onRunAutonomousPipeline={runAutonomousPipeline}
        onResetDemo={handleReset}
        isPipelineRunning={isPipelineRunning}
        walletBalances={walletBalances}
      />

      {/* ==================================================== */}
      {/* FLOATING FROSTED GLASS WINDOWS                      */}
      {/* ==================================================== */}

      {/* 1. 3-AGENT SWARM TERMINAL */}
      <WindowFrame
        id="terminal"
        title="3-Agent Swarm Terminal"
        subtitle="Gemini Swarm Auction & Neural Mesh"
        icon={<Terminal size={15} />}
        isOpen={openWindows.terminal}
        isMinimized={minimizedWindows.terminal}
        zIndex={windowZIndex.terminal}
        onClose={() => setOpenWindows((prev) => ({ ...prev, terminal: false }))}
        onMinimize={() => setMinimizedWindows((prev) => ({ ...prev, terminal: true }))}
        onFocus={() => focusWindow("terminal")}
        defaultPosition={{ x: 30, y: 55 }}
        defaultSize={{ width: 620, height: 490 }}
      >
        <AgentTerminal
          transcript={transcript}
          contract={contract}
          signature={signature}
          winnerAgentName={winnerAgentName}
          isNegotiating={isNegotiating}
          onStartNegotiation={handleNegotiation}
        />
      </WindowFrame>

      {/* 2. STRIPE ESCROW & VIRTUAL CARD VAULT */}
      <WindowFrame
        id="vault"
        title="Stripe Escrow & Virtual Card Vault"
        subtitle="3D Card Flip & Multi-Currency FX"
        icon={<CreditCard size={15} />}
        isOpen={openWindows.vault}
        isMinimized={minimizedWindows.vault}
        zIndex={windowZIndex.vault}
        onClose={() => setOpenWindows((prev) => ({ ...prev, vault: false }))}
        onMinimize={() => setMinimizedWindows((prev) => ({ ...prev, vault: true }))}
        onFocus={() => focusWindow("vault")}
        defaultPosition={{ x: 670, y: 55 }}
        defaultSize={{ width: 600, height: 490 }}
      >
        <StripeVault
          escrowSession={escrowSession}
          agentWallet={{
            name: "Agent-Alpha (Requester)",
            stripeCustomerId: "cus_agy_alpha_99482",
            last4: "8821",
            balanceUsd: walletBalances.agentA,
            gasCeilingUsd: walletBalances.gasCeiling,
            currentSpentUsd: walletBalances.totalSpent,
          }}
          revenueSplit={revenueSplit}
          spendVelocity={spendVelocity}
          onTriggerEscrow={handleTriggerEscrow}
          isLoading={false}
        />
      </WindowFrame>

      {/* 3. MICRO-BILLING TELEMETRY & WEBHOOK MATRIX */}
      <WindowFrame
        id="telemetry"
        title="Micro-Billing Telemetry & Webhook Matrix"
        subtitle="ZK-Proof Receipts & Audit Exporter"
        icon={<Activity size={15} />}
        isOpen={openWindows.telemetry}
        isMinimized={minimizedWindows.telemetry}
        zIndex={windowZIndex.telemetry}
        onClose={() => setOpenWindows((prev) => ({ ...prev, telemetry: false }))}
        onMinimize={() => setMinimizedWindows((prev) => ({ ...prev, telemetry: true }))}
        onFocus={() => focusWindow("telemetry")}
        defaultPosition={{ x: 80, y: 310 }}
        defaultSize={{ width: 780, height: 440 }}
      >
        <TelemetryMatrix
          transactions={transactions}
          webhookLogs={webhookLogs}
          currencySymbol={currencyInfo.symbol}
          currencyCode={selectedCurrency}
          isStreaming={isStreaming}
          onStreamSingleBatch={() => settleBatch(transactions.length + 1)}
          onStreamContinuous={handleStreamContinuous}
          onSimulateWebhook={handleSimulateWebhook}
          onViewZkReceipt={handleViewZkReceipt}
          onExportAuditJson={handleExportAuditJson}
        />
      </WindowFrame>

      {/* 4. 1-CLICK SAAS SDK & EMBED GENERATOR */}
      <WindowFrame
        id="sdk"
        title="Interactive 3-Line SDK Playground"
        subtitle="Developer Integration Code"
        icon={<Code2 size={15} />}
        isOpen={openWindows.sdk}
        isMinimized={minimizedWindows.sdk}
        zIndex={windowZIndex.sdk}
        onClose={() => setOpenWindows((prev) => ({ ...prev, sdk: false }))}
        onMinimize={() => setMinimizedWindows((prev) => ({ ...prev, sdk: true }))}
        onFocus={() => focusWindow("sdk")}
        defaultPosition={{ x: 740, y: 310 }}
        defaultSize={{ width: 560, height: 440 }}
      >
        <SdkGenerator />
      </WindowFrame>

      {/* Cryptographic ZK-Receipt Modal */}
      <ZkReceiptModal
        isOpen={zkModalOpen}
        onClose={() => setZkModalOpen(false)}
        zkData={activeZkData}
      />

      {/* Pitch Deck Snapshot Modal */}
      <PitchDeckSnapshotModal
        isOpen={pitchDeckOpen}
        onClose={() => setPitchDeckOpen(false)}
        metrics={{
          totalSettled: transactions.reduce((acc, tx) => acc + (tx.amount_usd || 0), 0),
          providerYield: revenueSplit.providerYieldUsd,
          treasuryFee: revenueSplit.treasuryFeeUsd,
          latencyMs: 84.2,
          winningRate: 0.0029,
          currencySymbol: currencyInfo.symbol,
          currencyCode: selectedCurrency,
          agentBalances: {
            alpha: walletBalances.agentA,
            gamma: walletBalances.agentGamma,
            treasury: walletBalances.treasury,
          },
        }}
      />
    </div>
  );
}
