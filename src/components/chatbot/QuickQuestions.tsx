"use client";

import React from "react";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import { FAQItem } from "./types";

interface QuickQuestionsProps {
  questions: FAQItem[];
  onSelect: (faq: FAQItem) => void;
  disabled?: boolean;
}

export default function QuickQuestions({
  questions,
  onSelect,
  disabled = false,
}: QuickQuestionsProps) {
  if (!questions || questions.length === 0) return null;

  return (
    <Box sx={{ mb: 2, px: 0.5 }}>
      <Typography
        variant="caption"
        sx={{
          color: "#52607A",
          fontWeight: 700,
          fontSize: "0.72rem",
          letterSpacing: "0.05em",
          textTransform: "uppercase",
          display: "block",
          mb: 1,
        }}
      >
        Suggested Inquiries:
      </Typography>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 1,
        }}
      >
        {questions.map((faq) => (
          <Chip
            key={faq.id}
            label={faq.question}
            onClick={() => !disabled && onSelect(faq)}
            clickable={!disabled}
            size="small"
            sx={{
              width: "100%",
              maxWidth: "100%",
              height: "auto",
              py: 1,
              px: 0.8,
              justifyContent: "flex-start",
              bgcolor: "#FFFFFF",
              color: "#002887",
              fontWeight: 600,
              fontSize: "0.82rem",
              borderRadius: "12px",
              border: "1.5px solid rgba(0, 40, 135, 0.16)",
              boxShadow: "0 2px 6px rgba(0, 40, 135, 0.04)",
              transition: "all 0.2s ease",
              "&:hover": {
                bgcolor: "#002887",
                color: "#FFFFFF",
                borderColor: "#002887",
                transform: "translateY(-1px)",
                boxShadow: "0 4px 12px rgba(0, 40, 135, 0.15)",
              },
              "& .MuiChip-label": {
                px: 1,
                py: 0.2,
                whiteSpace: "normal",
                textAlign: "left",
                lineHeight: 1.35,
                display: "block",
                width: "100%",
              },
            }}
          />
        ))}
      </Box>
    </Box>
  );
}
