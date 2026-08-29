"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Minus, Square, X, Maximize2, Sparkles } from "lucide-react";

interface WindowFrameProps {
  id: string;
  title: string;
  subtitle?: string;
  icon: React.ReactNode;
  isOpen: boolean;
  isMinimized: boolean;
  zIndex: number;
  onClose: () => void;
  onMinimize: () => void;
  onFocus: () => void;
  defaultPosition?: { x: number; y: number };
  defaultSize?: { width: number; height: number };
  children: React.ReactNode;
  headerAction?: React.ReactNode;
}

export const WindowFrame: React.FC<WindowFrameProps> = ({
  id,
  title,
  subtitle,
  icon,
  isOpen,
  isMinimized,
  zIndex,
  onClose,
  onMinimize,
  onFocus,
  defaultPosition = { x: 50, y: 50 },
  defaultSize = { width: 620, height: 480 },
  children,
  headerAction,
}) => {
  const [isMaximized, setIsMaximized] = useState(false);

  if (!isOpen) return null;

  return (
    <motion.div
      drag={!isMaximized}
      dragMomentum={false}
      dragElastic={0.05}
      initial={{ scale: 0.94, opacity: 0, x: defaultPosition.x, y: defaultPosition.y }}
      animate={{
        scale: isMinimized ? 0.6 : 1,
        opacity: isMinimized ? 0 : 1,
        x: isMaximized ? 0 : undefined,
        y: isMaximized ? 40 : undefined,
        width: isMaximized ? "100vw" : defaultSize.width,
        height: isMaximized ? "calc(100vh - 84px)" : defaultSize.height,
      }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      style={{
        zIndex,
        display: isMinimized ? "none" : "flex",
        position: "absolute",
      }}
      onPointerDown={onFocus}
      className={`glass-window rounded-xl flex flex-col overflow-hidden border border-white/10 ${
        isMaximized ? "rounded-none top-10 left-0 right-0 bottom-11" : ""
      }`}
    >
      {/* OS Window Titlebar */}
      <div className="h-10 px-3.5 bg-[#161B22]/90 border-b border-white/10 flex items-center justify-between cursor-move select-none">
        <div className="flex items-center space-x-2.5">
          <div className="text-neon-cyan flex items-center justify-center">
            {icon}
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold tracking-wide text-gray-200">
              {title}
            </span>
            {subtitle && (
              <span className="text-[10px] font-mono text-neon-cyan/80 bg-neon-cyan/10 px-1.5 py-0.5 rounded border border-neon-cyan/20">
                {subtitle}
              </span>
            )}
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-2">
          {headerAction}
          
          <div className="flex items-center space-x-1.5 ml-2 pl-2 border-l border-white/10">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onMinimize();
              }}
              aria-label="Minimize"
              className="w-6 h-6 rounded-md hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
            >
              <Minus size={13} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsMaximized(!isMaximized);
              }}
              aria-label="Maximize"
              className="w-6 h-6 rounded-md hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
            >
              {isMaximized ? <Square size={11} /> : <Maximize2 size={11} />}
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              aria-label="Close"
              className="w-6 h-6 rounded-md hover:bg-red-500/30 flex items-center justify-center text-gray-400 hover:text-red-400 transition-colors"
            >
              <X size={13} />
            </button>
          </div>
        </div>
      </div>

      {/* Window Body Container */}
      <div className="flex-1 overflow-hidden flex flex-col bg-[#090C10]/80">
        {children}
      </div>
    </motion.div>
  );
};
