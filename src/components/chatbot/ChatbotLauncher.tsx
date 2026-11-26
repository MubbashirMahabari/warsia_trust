"use client";

import React from "react";
import Box from "@mui/material/Box";
import Tooltip from "@mui/material/Tooltip";
import { ChatIcon, CloseIcon } from "@/components/common/Icons";
import { motion, AnimatePresence } from "framer-motion";

interface ChatbotLauncherProps {
  isOpen: boolean;
  onToggle: () => void;
  hasUnread?: boolean;
}

export default function ChatbotLauncher({
  isOpen,
  onToggle,
  hasUnread = false,
}: ChatbotLauncherProps) {
  return (
    <Box
      sx={{
        position: "fixed",
        bottom: { xs: 18, md: 28 },
        right: { xs: 18, md: 28 },
        zIndex: 1200,
      }}
    >
      <Tooltip
        title={isOpen ? "Close Assistant" : "Ask Warsia Help Assistant"}
        placement="left"
        arrow
      >
        <motion.button
          onClick={onToggle}
          aria-label={isOpen ? "Close Warsia Help Assistant" : "Open Warsia Help Assistant"}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: "spring", stiffness: 350, damping: 25 }}
          style={{
            width: "58px",
            height: "58px",
            borderRadius: "50%",
            backgroundColor: isOpen ? "#001B5C" : "#002887",
            color: "#FFFFFF",
            border: "2px solid #F27501",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 8px 30px rgba(0, 40, 135, 0.45)",
            outline: "none",
            position: "relative",
          }}
        >
          {/* Subtle pulsating aura when closed */}
          {!isOpen && (
            <Box
              sx={{
                position: "absolute",
                top: -4,
                left: -4,
                right: -4,
                bottom: -4,
                borderRadius: "50%",
                border: "2px solid #F27501",
                opacity: 0.5,
                animation: "ping 2.5s cubic-bezier(0, 0, 0.2, 1) infinite",
                pointerEvents: "none",
              }}
            />
          )}

          {/* Unread badge dot */}
          {!isOpen && hasUnread && (
            <Box
              sx={{
                position: "absolute",
                top: 2,
                right: 2,
                width: 13,
                height: 13,
                borderRadius: "50%",
                bgcolor: "#F27501",
                border: "2px solid #FFFFFF",
                boxShadow: "0 0 6px rgba(242, 117, 1, 0.8)",
              }}
            />
          )}

          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
              >
                <CloseIcon sx={{ fontSize: 26, color: "#FFFFFF" }} />
              </motion.div>
            ) : (
              <motion.div
                key="chat"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
                transition={{ duration: 0.2 }}
                style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
              >
                <ChatIcon sx={{ fontSize: 28, color: "#FFFFFF" }} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </Tooltip>
    </Box>
  );
}
