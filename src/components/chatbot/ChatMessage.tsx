"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import { ChatMessage as ChatMessageType, FAQItem } from "./types";
import { getFAQById } from "./faq.data";
import {
  PhoneIcon,
  WhatsAppIcon,
  ArrowForwardIcon,
  LocationOnIcon,
  OpenInNewIcon,
} from "@/components/common/Icons";
import { motion } from "framer-motion";

interface ChatMessageProps {
  message: ChatMessageType;
  onSelectFaq?: (faq: FAQItem) => void;
}

export function TypingIndicator() {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "flex-end",
        gap: 1.2,
        mb: 2,
        maxWidth: "85%",
      }}
    >
      {/* Bot Avatar */}
      <Box
        sx={{
          width: 32,
          height: 32,
          borderRadius: "50%",
          bgcolor: "#FFFFFF",
          border: "1.5px solid #002887",
          overflow: "hidden",
          p: 0.3,
          flexShrink: 0,
          position: "relative",
          boxShadow: "0 2px 8px rgba(0, 40, 135, 0.15)",
        }}
      >
        <Image
          src="/logo/warsia-logo.png"
          alt="Warsia Help Assistant"
          fill
          sizes="32px"
          style={{ objectFit: "contain" }}
        />
      </Box>

      {/* Bubble */}
      <Box
        sx={{
          bgcolor: "#F1F5F9",
          p: 1.6,
          px: 2,
          borderRadius: "18px 18px 18px 4px",
          display: "flex",
          alignItems: "center",
          gap: 0.8,
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.04)",
        }}
      >
        <Typography
          variant="caption"
          sx={{ color: "#52607A", fontWeight: 600, fontSize: "0.75rem", mr: 0.5 }}
        >
          Warsia Assistant is typing
        </Typography>
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -5, 0],
              opacity: [0.4, 1, 0.4],
            }}
            transition={{
              duration: 0.8,
              repeat: Infinity,
              delay: i * 0.18,
              ease: "easeInOut",
            }}
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              backgroundColor: "#002887",
            }}
          />
        ))}
      </Box>
    </Box>
  );
}

export default function ChatMessage({ message, onSelectFaq }: ChatMessageProps) {
  const isUser = message.sender === "user";

  const renderActionButton = (action: NonNullable<ChatMessageType["action"]>) => {
    let icon = <ArrowForwardIcon sx={{ fontSize: 16 }} />;
    if (action.type === "tel") icon = <PhoneIcon sx={{ fontSize: 16 }} />;
    if (action.type === "whatsapp") icon = <WhatsAppIcon sx={{ fontSize: 16 }} />;
    if (action.url.includes("maps")) icon = <LocationOnIcon sx={{ fontSize: 16 }} />;
    if (action.isExternal) icon = <OpenInNewIcon sx={{ fontSize: 16 }} />;

    const isLink = action.type === "link" && !action.isExternal;

    return (
      <Button
        component={isLink ? Link : "a"}
        href={action.url}
        target={action.isExternal || action.type === "whatsapp" ? "_blank" : undefined}
        rel={action.isExternal || action.type === "whatsapp" ? "noopener noreferrer" : undefined}
        size="small"
        variant="contained"
        endIcon={icon}
        sx={{
          mt: 1.5,
          py: 0.8,
          px: 2,
          fontSize: "0.82rem",
          fontWeight: 700,
          borderRadius: 9999,
          bgcolor: action.type === "whatsapp" ? "#006000" : "#002887",
          color: "#FFFFFF",
          boxShadow: "0 2px 8px rgba(0, 40, 135, 0.2)",
          "&:hover": {
            bgcolor: action.type === "whatsapp" ? "#004500" : "#001B5C",
          },
        }}
      >
        {action.label}
      </Button>
    );
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: isUser ? "flex-end" : "flex-start",
        mb: 2.2,
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "flex-end",
          gap: 1.2,
          maxWidth: { xs: "92%", sm: "84%" },
          flexDirection: isUser ? "row-reverse" : "row",
        }}
      >
        {/* Assistant Avatar */}
        {!isUser && (
          <Box
            sx={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              bgcolor: "#FFFFFF",
              border: "1.5px solid #002887",
              overflow: "hidden",
              p: 0.3,
              flexShrink: 0,
              position: "relative",
              boxShadow: "0 2px 8px rgba(0, 40, 135, 0.15)",
            }}
          >
            <Image
              src="/logo/warsia-logo.png"
              alt="Warsia Help Assistant"
              fill
              sizes="32px"
              style={{ objectFit: "contain" }}
            />
          </Box>
        )}

        {/* Bubble */}
        <Box
          sx={{
            p: { xs: 1.8, sm: 2 },
            px: { xs: 2, sm: 2.2 },
            borderRadius: isUser
              ? "18px 18px 4px 18px"
              : "18px 18px 18px 4px",
            bgcolor: isUser ? "#002887" : "#FFFFFF",
            color: isUser ? "#FFFFFF" : "#172033",
            boxShadow: isUser
              ? "0 4px 14px rgba(0, 40, 135, 0.22)"
              : "0 3px 14px rgba(23, 32, 51, 0.08)",
            border: isUser ? "none" : "1px solid #E2E8F0",
          }}
        >
          {!isUser && (
            <Typography
              variant="caption"
              sx={{
                color: "#F27501",
                fontWeight: 800,
                fontSize: "0.72rem",
                letterSpacing: "0.04em",
                display: "block",
                mb: 0.6,
                textTransform: "uppercase",
              }}
            >
              Warsia Help Assistant
            </Typography>
          )}

          <Typography
            variant="body2"
            sx={{
              fontSize: "0.92rem",
              lineHeight: 1.65,
              whiteSpace: "pre-line",
              wordBreak: "break-word",
            }}
          >
            {message.text}
          </Typography>

          {/* Action button if defined */}
          {message.action && renderActionButton(message.action)}

          {/* Fallback actions if question was not matched */}
          {message.isFallback && (
            <Box sx={{ mt: 2, pt: 1.5, borderTop: "1px dashed #CBD5E1", display: "flex", flexDirection: "column", gap: 1 }}>
              <Button
                component={Link}
                href="/contact"
                size="small"
                variant="contained"
                endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
                sx={{
                  bgcolor: "#002887",
                  color: "#FFFFFF",
                  fontWeight: 800,
                  fontSize: "0.8rem",
                  borderRadius: 9999,
                  py: 0.8,
                  "&:hover": { bgcolor: "#001B5C" },
                }}
              >
                Contact Warsia Trust
              </Button>

              <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mt: 0.5 }}>
                <Button
                  component="a"
                  href="https://wa.me/919449779786?text=Hello%20Warsia%20Trust%2C%20I%20have%20an%20inquiry."
                  target="_blank"
                  rel="noopener noreferrer"
                  size="small"
                  variant="outlined"
                  startIcon={<WhatsAppIcon sx={{ fontSize: 16 }} />}
                  sx={{
                    borderColor: "#006000",
                    color: "#006000",
                    fontWeight: 700,
                    fontSize: "0.75rem",
                    borderRadius: 9999,
                    py: 0.4,
                    px: 1.4,
                    "&:hover": {
                      borderColor: "#006000",
                      bgcolor: "rgba(0, 96, 0, 0.06)",
                    },
                  }}
                >
                  WhatsApp
                </Button>

                <Button
                  component="a"
                  href="tel:+919449779786"
                  size="small"
                  variant="outlined"
                  startIcon={<PhoneIcon sx={{ fontSize: 16 }} />}
                  sx={{
                    borderColor: "#F27501",
                    color: "#C75F00",
                    fontWeight: 700,
                    fontSize: "0.75rem",
                    borderRadius: 9999,
                    py: 0.4,
                    px: 1.4,
                    "&:hover": {
                      borderColor: "#F27501",
                      bgcolor: "rgba(242, 117, 1, 0.06)",
                    },
                  }}
                >
                  Call +91 9449779786
                </Button>
              </Box>
            </Box>
          )}
        </Box>
      </Box>

      {/* Timestamp */}
      <Typography
        variant="caption"
        sx={{
          color: "#94A3B8",
          fontSize: "0.68rem",
          mt: 0.4,
          px: 1,
          alignSelf: isUser ? "flex-end" : "flex-start",
        }}
      >
        {message.timestamp}
      </Typography>

      {/* Related Follow-Up suggestions */}
      {!isUser && message.relatedFaqIds && message.relatedFaqIds.length > 0 && onSelectFaq && (
        <Box sx={{ mt: 1, pl: 5, display: "flex", flexWrap: "wrap", gap: 0.8 }}>
          {message.relatedFaqIds.map((faqId) => {
            const faq = getFAQById(faqId);
            if (!faq) return null;
            return (
              <Chip
                key={faq.id}
                label={faq.question}
                size="small"
                onClick={() => onSelectFaq(faq)}
                sx={{
                  bgcolor: "#FFFFFF",
                  color: "#002887",
                  fontSize: "0.74rem",
                  fontWeight: 600,
                  border: "1px solid rgba(0, 40, 135, 0.2)",
                  cursor: "pointer",
                  "&:hover": {
                    bgcolor: "rgba(0, 40, 135, 0.06)",
                    borderColor: "#002887",
                  },
                }}
              />
            );
          })}
        </Box>
      )}
    </Box>
  );
}
