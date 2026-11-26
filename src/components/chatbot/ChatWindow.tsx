"use client";

import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import Tooltip from "@mui/material/Tooltip";
import Button from "@mui/material/Button";
import { ChatMessage as ChatMessageType, FAQItem } from "./types";
import ChatMessage, { TypingIndicator } from "./ChatMessage";
import QuickQuestions from "./QuickQuestions";
import { getQuickQuestions } from "./faq.data";
import {
  CloseIcon,
  MinimizeIcon,
  RestartAltIcon,
  SendIcon,
  PhoneIcon,
  WhatsAppIcon,
  LocationOnIcon,
} from "@/components/common/Icons";
import { motion, AnimatePresence } from "framer-motion";

interface ChatWindowProps {
  isOpen: boolean;
  onClose: () => void;
  onMinimize?: () => void;
  messages: ChatMessageType[];
  onSendMessage: (text: string) => void;
  onSelectFaq: (faq: FAQItem) => void;
  onResetChat: () => void;
  isTyping: boolean;
}

export default function ChatWindow({
  isOpen,
  onClose,
  messages,
  onSendMessage,
  onSelectFaq,
  onResetChat,
  isTyping,
}: ChatWindowProps) {
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const quickQuestions = getQuickQuestions();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isTyping, isOpen]);

  const handleSend = () => {
    if (!inputText.trim() || isTyping) return;
    onSendMessage(inputText.trim());
    setInputText("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.95 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          sx={{
            position: "fixed",
            zIndex: 1400,
            top: { xs: 0, sm: "auto" },
            left: { xs: 0, sm: "auto" },
            bottom: { xs: 0, sm: 24 },
            right: { xs: 0, sm: 24 },
            width: { xs: "100vw", sm: "385px" },
            maxWidth: { xs: "100vw", sm: "385px" },
            height: { xs: "100dvh", sm: "580px" },
            maxHeight: { xs: "100dvh", sm: "600px" },
            bgcolor: "#F7F8FC",
            borderRadius: { xs: 0, sm: 4 },
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            border: { xs: "none", sm: "1.5px solid rgba(0, 40, 135, 0.2)" },
            boxShadow: { xs: "none", sm: "0 24px 64px rgba(0, 27, 92, 0.35)" },
          }}
        >
          {/* Header */}
          <Box
            sx={{
              bgcolor: "#001B5C",
              color: "#FFFFFF",
              p: { xs: 1.8, sm: 2 },
              px: { xs: 2, sm: 2.2 },
              pt: { xs: "calc(env(safe-area-inset-top, 0px) + 12px)", sm: 2 },
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: "1px solid rgba(255, 255, 255, 0.12)",
              position: "relative",
              flexShrink: 0,
              backgroundImage: `
                radial-gradient(circle at 90% 10%, rgba(242, 117, 1, 0.25) 0%, transparent 40%),
                linear-gradient(180deg, #001B5C 0%, #002887 100%)
              `,
            }}
          >
            {/* Top saffron accent stripe */}
            <Box
              sx={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 3,
                bgcolor: "#F27501",
              }}
            />

            {/* Left: Avatar & Title */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.4, minWidth: 0, flex: 1, mr: 1 }}>
              <Box
                sx={{
                  width: 38,
                  height: 38,
                  borderRadius: "50%",
                  bgcolor: "#FFFFFF",
                  border: "2px solid #F27501",
                  overflow: "hidden",
                  p: 0.3,
                  flexShrink: 0,
                  position: "relative",
                  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.2)",
                }}
              >
                <Image
                  src="/logo/warsia-logo.png"
                  alt="Warsia Help Assistant"
                  fill
                  sizes="38px"
                  style={{ objectFit: "contain" }}
                  priority
                />
              </Box>

              <Box sx={{ minWidth: 0, flex: 1 }}>
                <Typography
                  variant="subtitle2"
                  noWrap
                  sx={{
                    fontWeight: 900,
                    color: "#FFFFFF",
                    lineHeight: 1.2,
                    fontSize: "0.95rem",
                    letterSpacing: "-0.01em",
                  }}
                >
                  Warsia Help Assistant
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.8, mt: 0.3 }}>
                  <Box
                    sx={{
                      width: 7,
                      height: 7,
                      borderRadius: "50%",
                      bgcolor: "#22C55E",
                      boxShadow: "0 0 6px #22C55E",
                      flexShrink: 0,
                    }}
                  />
                  <Typography
                    variant="caption"
                    noWrap
                    sx={{
                      color: "rgba(255, 255, 255, 0.75)",
                      fontSize: "0.72rem",
                      fontWeight: 600,
                    }}
                  >
                    Your Guide to Our Trust
                  </Typography>
                </Box>
              </Box>
            </Box>

            {/* Right: Controls */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, flexShrink: 0 }}>
              <Tooltip title="Reset conversation" arrow>
                <IconButton
                  onClick={onResetChat}
                  size="small"
                  aria-label="Reset chat history"
                  sx={{
                    color: "rgba(255, 255, 255, 0.85)",
                    p: 0.8,
                    "&:hover": {
                      color: "#FFFFFF",
                      bgcolor: "rgba(255, 255, 255, 0.12)",
                    },
                  }}
                >
                  <RestartAltIcon sx={{ fontSize: 20 }} />
                </IconButton>
              </Tooltip>

              <Tooltip title="Close assistant" arrow>
                <IconButton
                  onClick={onClose}
                  size="small"
                  aria-label="Close chat window"
                  sx={{
                    color: "rgba(255, 255, 255, 0.85)",
                    p: 0.8,
                    "&:hover": {
                      color: "#FFFFFF",
                      bgcolor: "rgba(255, 255, 255, 0.12)",
                    },
                  }}
                >
                  <CloseIcon sx={{ fontSize: 22 }} />
                </IconButton>
              </Tooltip>
            </Box>
          </Box>


          {/* Scrollable Message History */}
          <Box
            sx={{
              flex: 1,
              overflowY: "auto",
              p: 2,
              display: "flex",
              flexDirection: "column",
              bgcolor: "#F7F8FC",
              minHeight: 0,
            }}
          >
            {messages.map((msg) => (
              <ChatMessage
                key={msg.id}
                message={msg}
                onSelectFaq={onSelectFaq}
              />
            ))}

            {isTyping && <TypingIndicator />}

            {/* If user hasn't asked questions or at start, show quick suggestions */}
            {messages.length <= 2 && !isTyping && (
              <QuickQuestions
                questions={quickQuestions}
                onSelect={onSelectFaq}
                disabled={isTyping}
              />
            )}

            <div ref={messagesEndRef} />
          </Box>

          {/* Footer Input Area */}
          <Box
            sx={{
              p: 1.5,
              pb: {
                xs: "calc(env(safe-area-inset-bottom, 0px) + 12px)",
                sm: 1.5,
              },
              bgcolor: "#FFFFFF",
              borderTop: "1px solid #E2E8F0",
              flexShrink: 0,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <TextField
                fullWidth
                size="small"
                variant="outlined"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about blood, imams, president..."
                disabled={isTyping}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 9999,
                    bgcolor: "#F8FAFC",
                    fontSize: "0.88rem",
                    height: 44,
                    "& .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#CBD5E1",
                      borderWidth: "1.5px",
                    },
                    "&:hover .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#002887",
                    },
                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#002887",
                    },
                  },
                  "& .MuiOutlinedInput-input": {
                    px: 2,
                    py: 0,
                    "&::placeholder": {
                      color: "#94A3B8",
                      opacity: 1,
                    },
                  },
                }}
              />

              <IconButton
                onClick={handleSend}
                disabled={!inputText.trim() || isTyping}
                aria-label="Send message"
                sx={{
                  bgcolor: inputText.trim() && !isTyping ? "#002887" : "#E2E8F0",
                  color: inputText.trim() && !isTyping ? "#FFFFFF" : "#94A3B8",
                  width: 44,
                  height: 44,
                  flexShrink: 0,
                  transition: "all 0.2s ease",
                  "&:hover": {
                    bgcolor: inputText.trim() && !isTyping ? "#001B5C" : "#E2E8F0",
                    transform: inputText.trim() && !isTyping ? "scale(1.05)" : "none",
                  },
                }}
              >
                <SendIcon sx={{ fontSize: 18 }} />
              </IconButton>
            </Box>

            <Typography
              variant="caption"
              sx={{
                display: "block",
                textAlign: "center",
                color: "#94A3B8",
                fontSize: "0.68rem",
                mt: 0.8,
              }}
            >
              Predefined verified FAQ assistant &bull; Warsia Trust
            </Typography>
          </Box>
        </Box>
      )}
    </AnimatePresence>
  );
}
