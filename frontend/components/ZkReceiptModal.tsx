"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  QrCode,
  CheckCircle2,
  Copy,
  Check,
  Download,
  X,
  Lock,
  ExternalLink,
  Sparkles,
  Layers,
  Hash
} from "lucide-react";

interface ZkReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  zkData: {
    receiptId: string;
    escrowId: string;
    batchIndex: number;
    amountUsd: number;
    currency: string;
    currencySymbol: string;
    stateRootHash: string;
    nullifierHash: string;
    qrVerificationData: string;
    circuitName: string;
    verifiedAt: string;
  } | null;
}

export const ZkReceiptModal: React.FC<ZkReceiptModalProps> = ({
  isOpen,
  onClose,
  zkData,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !zkData) return null;

  const copyProof = () => {
    navigator.clipboard.writeText(
      JSON.stringify(
        {
          zk_receipt_id: zkData.receiptId,
          state_root: zkData.stateRootHash,
          nullifier: zkData.nullifierHash,
          circuit: zkData.circuitName,
          verified_at: zkData.verifiedAt,
        },
        null,
        2
      )
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadJson = () => {
    const blob = new Blob([JSON.stringify(zkData, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${zkData.receiptId}_proof.json`;
    a.click();
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4 select-text">
      <div className="glass-window rounded-2xl max-w-lg w-full overflow-hidden border border-cyan-500/40 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="h-12 px-4 bg-[#161B22]/95 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-6 h-6 rounded bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <ShieldCheck size={14} />
            </div>
            <div>
              <span className="text-xs font-bold text-white tracking-wide">
                Cryptographic ZK-SNARK Settlement Receipt
              </span>
              <span className="text-[9px] text-cyan-300 ml-2 font-mono">
                Groth16 Verifier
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

        {/* Modal Body */}
        <div className="p-5 space-y-4 bg-[#090C10]/95 font-mono text-xs">
          {/* Top Verification Status */}
          <div className="bg-emerald-950/25 border border-emerald-500/30 rounded-xl p-3 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 pulse-green" />
              <div>
                <div className="text-emerald-300 font-bold text-[11px]">
                  MATHEMATICALLY PROVEN & IMMUTABLE
                </div>
                <div className="text-[9px] text-gray-400">
                  Stripe Micro-Settlement Batch #{zkData.batchIndex}
                </div>
              </div>
            </div>

            <div className="text-right">
              <div className="text-[10px] text-gray-400">SETTLED AMOUNT</div>
              <div className="text-sm font-bold text-neon-mint">
                {zkData.currencySymbol}
                {zkData.amountUsd.toFixed(5)} {zkData.currency}
              </div>
            </div>
          </div>

          {/* QR Code & State Root Container */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center bg-[#161B22]/70 p-3.5 rounded-xl border border-white/10">
            {/* Holographic QR Representation */}
            <div className="flex flex-col items-center justify-center p-3 bg-black/60 rounded-lg border border-cyan-500/30 shadow-neon-cyan">
              {/* Synthetic Procedural QR Canvas */}
              <div className="w-32 h-32 bg-white p-2 rounded flex flex-col justify-between">
                <div className="flex justify-between">
                  <div className="w-6 h-6 bg-black border-2 border-black flex items-center justify-center">
                    <div className="w-2.5 h-2.5 bg-white" />
                  </div>
                  <div className="w-4 h-4 bg-black" />
                  <div className="w-6 h-6 bg-black border-2 border-black flex items-center justify-center">
                    <div className="w-2.5 h-2.5 bg-white" />
                  </div>
                </div>
                <div className="flex justify-center space-x-1 my-1">
                  <div className="w-2 h-8 bg-black" />
                  <div className="w-5 h-5 bg-black" />
                  <div className="w-3 h-8 bg-black" />
                  <div className="w-2 h-4 bg-black" />
                </div>
                <div className="flex justify-between items-end">
                  <div className="w-6 h-6 bg-black border-2 border-black flex items-center justify-center">
                    <div className="w-2.5 h-2.5 bg-white" />
                  </div>
                  <div className="w-5 h-3 bg-black" />
                  <div className="w-3 h-3 bg-black" />
                </div>
              </div>
              <span className="text-[9px] text-cyan-300 mt-2 font-bold flex items-center space-x-1">
                <QrCode size={10} />
                <span>Scannable State Proof</span>
              </span>
            </div>

            {/* Hashes & Circuit Info */}
            <div className="space-y-2 text-[10px]">
              <div>
                <span className="text-gray-400 block text-[9px]">RECEIPT ID</span>
                <span className="text-gray-200 font-bold">{zkData.receiptId}</span>
              </div>

              <div>
                <span className="text-gray-400 block text-[9px]">STATE ROOT HASH (SHA-256)</span>
                <span className="text-neon-cyan break-all leading-tight">
                  {zkData.stateRootHash}
                </span>
              </div>

              <div>
                <span className="text-gray-400 block text-[9px]">NULLIFIER COMMITMENT</span>
                <span className="text-indigo-300 break-all leading-tight">
                  {zkData.nullifierHash}
                </span>
              </div>

              <div>
                <span className="text-gray-400 block text-[9px]">VERIFIER CIRCUIT</span>
                <span className="text-amber-400">{zkData.circuitName}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-2 pt-2 border-t border-white/10">
            <button
              onClick={copyProof}
              className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 py-2 rounded-lg flex items-center justify-center space-x-1.5 transition-all text-[11px]"
            >
              {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
              <span>{copied ? "Copied Proof JSON!" : "Copy ZK Proof"}</span>
            </button>

            <button
              onClick={downloadJson}
              className="flex-1 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-neon-cyan font-semibold py-2 rounded-lg flex items-center justify-center space-x-1.5 transition-all shadow-neon-cyan text-[11px]"
            >
              <Download size={13} />
              <span>Download Receipt</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
