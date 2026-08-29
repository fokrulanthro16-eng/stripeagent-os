"use client";

import React, { useState } from "react";
import {
  Activity,
  Radio,
  CheckCircle2,
  Zap,
  TrendingUp,
  Cpu,
  Layers,
  Webhook,
  Play,
  RotateCcw,
  Sparkles,
  ArrowUpRight,
  PieChart,
  DollarSign,
  Download,
  ShieldCheck,
  QrCode
} from "lucide-react";

export interface MicroTx {
  id: string;
  batch_index: number;
  units_processed: number;
  amount_usd: number;
  provider_cut_usd?: number;
  protocol_fee_usd?: number;
  latency_ms: number;
  stripe_charge_id?: string;
  stripe_transfer_id?: string;
  stripe_treasury_transfer_id?: string;
  proof_hash: string;
  zk_proof_commitment?: string;
  status: string;
  timestamp: string;
}

export interface WebhookLogItem {
  id: string;
  event_type: string;
  event_id: string;
  verified: boolean;
  response_code: number;
  latency_ms: number;
  payload: any;
  timestamp: string;
}

interface TelemetryMatrixProps {
  transactions: MicroTx[];
  webhookLogs: WebhookLogItem[];
  currencySymbol: string;
  currencyCode: string;
  isStreaming: boolean;
  onStreamSingleBatch: () => void;
  onStreamContinuous: () => void;
  onSimulateWebhook: (type: string) => void;
  onViewZkReceipt: (tx: MicroTx) => void;
  onExportAuditJson: () => void;
}

export const TelemetryMatrix: React.FC<TelemetryMatrixProps> = ({
  transactions,
  webhookLogs,
  currencySymbol,
  currencyCode,
  isStreaming,
  onStreamSingleBatch,
  onStreamContinuous,
  onSimulateWebhook,
  onViewZkReceipt,
  onExportAuditJson,
}) => {
  const [activeTab, setActiveTab] = useState<"ledger" | "webhooks">("ledger");

  const totalSettled = transactions.reduce((acc, tx) => acc + (tx.amount_usd || 0), 0);
  const totalProviderYield = transactions.reduce(
    (acc, tx) => acc + (tx.provider_cut_usd || (tx.amount_usd || 0) * 0.9),
    0
  );
  const totalTreasuryFee = transactions.reduce(
    (acc, tx) => acc + (tx.protocol_fee_usd || (tx.amount_usd || 0) * 0.1),
    0
  );
  const totalUnits = transactions.reduce((acc, tx) => acc + (tx.units_processed || 0), 0);
  const avgLatency =
    transactions.length > 0
      ? (
          transactions.reduce((acc, tx) => acc + (tx.latency_ms || 88), 0) /
          transactions.length
        ).toFixed(1)
      : "88.4";

  return (
    <div className="flex flex-col h-full text-xs font-mono select-text">
      {/* Top Stats Overview */}
      <div className="p-3 bg-[#161B22]/80 border-b border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-2">
        <div className="bg-black/40 p-2 rounded border border-white/5">
          <div className="text-[10px] text-gray-400">TOTAL SETTLED ({currencyCode})</div>
          <div className="text-neon-mint font-bold text-sm sm:text-base">
            {currencySymbol}{totalSettled.toFixed(5)}
          </div>
        </div>

        <div className="bg-black/40 p-2 rounded border border-white/5">
          <div className="text-[10px] text-gray-400">90/10 SPLIT BREAKDOWN</div>
          <div className="text-[11px] font-bold text-gray-200 mt-0.5">
            <span className="text-emerald-400 font-mono">{currencySymbol}{totalProviderYield.toFixed(5)}</span>{" "}
            <span className="text-gray-500 font-normal">/</span>{" "}
            <span className="text-amber-400 font-mono">{currencySymbol}{totalTreasuryFee.toFixed(5)}</span>
          </div>
        </div>

        <div className="bg-black/40 p-2 rounded border border-white/5">
          <div className="text-[10px] text-gray-400">AVG SWARM LATENCY</div>
          <div className="text-indigo-300 font-bold text-sm sm:text-base">
            {avgLatency} ms
          </div>
        </div>

        <div className="bg-black/40 p-2 rounded border border-white/5">
          <div className="text-[10px] text-gray-400">STREAMING CADENCE</div>
          <div className="flex items-center space-x-1.5 text-emerald-400 font-semibold text-xs mt-0.5">
            <span
              className={`w-2 h-2 rounded-full ${
                isStreaming ? "bg-emerald-400 pulse-green" : "bg-emerald-600"
              }`}
            />
            <span>{isStreaming ? "STREAMING_90_10" : "READY"}</span>
          </div>
        </div>
      </div>

      {/* Action Bar & Tabs */}
      <div className="px-3 py-2 bg-[#0D1117] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
        {/* Tab Selector */}
        <div className="flex space-x-1 bg-black/40 p-1 rounded border border-white/5">
          <button
            onClick={() => setActiveTab("ledger")}
            className={`px-3 py-1 rounded text-[11px] font-medium transition-all ${
              activeTab === "ledger"
                ? "bg-white/10 text-neon-cyan shadow-sm"
                : "text-gray-400 hover:text-gray-200"
            }`}
          >
            Micro-Ledger Stream ({transactions.length})
          </button>
          <button
            onClick={() => setActiveTab("webhooks")}
            className={`px-3 py-1 rounded text-[11px] font-medium transition-all ${
              activeTab === "webhooks"
                ? "bg-white/10 text-neon-mint shadow-sm"
                : "text-gray-400 hover:text-gray-200"
            }`}
          >
            Stripe Webhooks ({webhookLogs.length})
          </button>
        </div>

        {/* Action Controls & Export Audit */}
        <div className="flex items-center space-x-2">
          {activeTab === "ledger" ? (
            <>
              <button
                onClick={onExportAuditJson}
                className="bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 px-2.5 py-1 rounded text-[11px] flex items-center space-x-1 transition-all"
                title="Export Complete Cryptographic Audit Ledger"
              >
                <Download size={11} className="text-neon-cyan" />
                <span>Export Audit JSON</span>
              </button>

              <button
                onClick={onStreamSingleBatch}
                disabled={isStreaming}
                className="bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 px-2.5 py-1 rounded text-[11px] flex items-center space-x-1 transition-all disabled:opacity-50"
              >
                <Zap size={11} className="text-cyan-400" />
                <span>+1 Batch ({currencySymbol}0.0029)</span>
              </button>

              <button
                onClick={onStreamContinuous}
                disabled={isStreaming}
                className="bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 hover:from-cyan-500/30 hover:to-emerald-500/30 text-neon-cyan border border-cyan-500/40 px-3 py-1 rounded text-[11px] font-semibold flex items-center space-x-1 transition-all disabled:opacity-50 shadow-neon-cyan"
              >
                <Play size={11} className={isStreaming ? "animate-spin" : "fill-current"} />
                <span>{isStreaming ? "Streaming Ledger..." : "Stream 10 Batches"}</span>
              </button>
            </>
          ) : (
            <div className="flex items-center space-x-2">
              <button
                onClick={() => onSimulateWebhook("payment_intent.succeeded")}
                className="bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/40 text-indigo-300 px-2.5 py-1 rounded text-[11px] flex items-center space-x-1"
              >
                <Webhook size={11} />
                <span>Emit payment_intent.succeeded</span>
              </button>
              <button
                onClick={() => onSimulateWebhook("invoice.payment_succeeded")}
                className="bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 px-2.5 py-1 rounded text-[11px] flex items-center space-x-1"
              >
                <CheckCircle2 size={11} />
                <span>Emit invoice.payment_succeeded</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2 bg-[#090C10]/90">
        {activeTab === "ledger" ? (
          transactions.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-500 py-12 space-y-2">
              <Activity size={28} className="text-gray-600 animate-pulse" />
              <p>No micro-transactions recorded yet. Initiate stream above.</p>
            </div>
          ) : (
            <div className="space-y-1.5">
              {transactions.map((tx, idx) => (
                <div
                  key={tx.id || idx}
                  className="bg-[#161B22]/70 border border-white/5 hover:border-white/15 rounded-lg p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-all"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 rounded bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold text-[10px]">
                      #{tx.batch_index}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-gray-100">
                          {tx.units_processed.toLocaleString()} Embeddings Settled
                        </span>
                        <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded border border-emerald-500/20">
                          {currencySymbol}{tx.amount_usd.toFixed(5)}
                        </span>
                        <span className="text-[9px] text-amber-300 bg-amber-500/10 px-1.5 py-0.2 rounded border border-amber-500/20">
                          90% GPU / 10% Protocol
                        </span>
                      </div>
                      <div className="text-[10px] text-gray-400 font-mono">
                        Stripe Charge: <span className="text-gray-300">{tx.stripe_charge_id || "ch_agy_micro_994"}</span> | Latency:{" "}
                        <span className="text-emerald-300 font-bold">{tx.latency_ms}ms</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="text-left sm:text-right">
                      <div className="text-[9px] text-gray-400 font-mono">STATE PROOF</div>
                      <div className="text-[10px] text-neon-cyan font-mono truncate max-w-xs">
                        {tx.proof_hash}
                      </div>
                    </div>

                    <button
                      onClick={() => onViewZkReceipt(tx)}
                      className="px-2 py-1 rounded bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-cyan-300 text-[10px] font-semibold flex items-center space-x-1 shadow-sm transition-all"
                    >
                      <QrCode size={11} />
                      <span>ZK Receipt</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : webhookLogs.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-gray-500 py-12 space-y-2">
            <Webhook size={28} className="text-gray-600 animate-pulse" />
            <p>No webhook telemetry logged yet. Click "Emit payment_intent.succeeded".</p>
          </div>
        ) : (
          <div className="space-y-2">
            {webhookLogs.map((log, idx) => (
              <div
                key={log.id || idx}
                className="bg-[#161B22]/80 border border-white/10 rounded-lg p-3 space-y-2"
              >
                <div className="flex items-center justify-between border-b border-white/5 pb-1.5">
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="font-bold text-white text-[11px]">{log.event_type}</span>
                    <span className="text-[10px] text-gray-400">({log.event_id})</span>
                  </div>
                  <div className="flex items-center space-x-2 text-[10px]">
                    <span className="text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                      HTTP {log.response_code} OK
                    </span>
                    <span className="text-gray-400 font-mono">{log.latency_ms}ms</span>
                  </div>
                </div>

                <div className="bg-black/60 p-2 rounded text-[10px] text-gray-300 font-mono overflow-x-auto max-h-36">
                  <pre>{JSON.stringify(log.payload, null, 2)}</pre>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
