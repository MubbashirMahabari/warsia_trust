"use client";

import React from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import Reveal from "@/components/animations/Reveal";
import TextReveal from "@/components/animations/TextReveal";
import { presidentProfile, TimelineEvent } from "@/config/president";
import { motion } from "framer-motion";
import {
  SchoolIcon,
  GavelIcon,
  VolunteerActivismIcon,
  VerifiedIcon,
} from "@/components/common/Icons";

const categoryColors: Record<TimelineEvent["category"], { bg: string; text: string; border: string }> = {
  education: { bg: "#006000", text: "#FFFFFF", border: "#81C784" },
  "human-rights": { bg: "#F27501", text: "#FFFFFF", border: "#FFB74D" },
  "social-welfare": { bg: "#002887", text: "#FFFFFF", border: "#90CAF9" },
  leadership: { bg: "#001B5C", text: "#FFFFFF", border: "#FFD54F" },
};

const getCategoryIcon = (category: TimelineEvent["category"]) => {
  switch (category) {
    case "education":
      return <SchoolIcon sx={{ fontSize: 18 }} />;
    case "human-rights":
      return <GavelIcon sx={{ fontSize: 18 }} />;
    case "social-welfare":
      return <VolunteerActivismIcon sx={{ fontSize: 18 }} />;
    case "leadership":
      return <VerifiedIcon sx={{ fontSize: 18 }} />;
  }
};

export default function PresidentTimeline() {
  const { timeline } = presidentProfile;

  return (
    <Box
      id="journey-timeline"
      sx={{
        py: { xs: 9, md: 14 },
        bgcolor: "#001B5C",
        color: "#FFFFFF",
        position: "relative",
        overflow: "hidden",
        backgroundImage: `
          radial-gradient(circle at 10% 20%, rgba(0, 96, 0, 0.35) 0%, transparent 45%),
          radial-gradient(circle at 90% 80%, rgba(242, 117, 1, 0.25) 0%, transparent 50%),
          linear-gradient(180deg, #001B5C 0%, #00226E 100%)
        `,
      }}
    >
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <Reveal>
          <Box sx={{ maxWidth: 840, mx: "auto", textAlign: "center", mb: { xs: 7, md: 10 } }}>
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 1.2,
                py: 0.6,
                px: 2.2,
                borderRadius: 9999,
                bgcolor: "rgba(255, 255, 255, 0.12)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                mb: 2.5,
              }}
            >
              <Typography
                variant="overline"
                sx={{
                  color: "#FFB74D",
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  fontSize: "0.78rem",
                  lineHeight: 1,
                }}
              >
                MILESTONES OF SERVICE
              </Typography>
            </Box>

            <TextReveal
              text="An Inspiring Journey of Education, Courage & Equality"
              as="h2"
              delay={0.1}
              stagger={0.035}
              highlightWord="Equality"
              highlightColor="#FFB74D"
              style={{
                fontSize: "clamp(2rem, 3.8vw, 3.2rem)",
                fontWeight: 900,
                color: "#FFFFFF",
                letterSpacing: "-0.025em",
                lineHeight: 1.15,
                marginBottom: "16px",
              }}
            />

            <Typography
              variant="subtitle1"
              sx={{
                color: "rgba(255, 255, 255, 0.85)",
                fontSize: { xs: "1.05rem", sm: "1.18rem" },
                lineHeight: 1.7,
              }}
            >
              Chronological milestones reflecting a lifetime committed to uplifting humanity without distinction.
            </Typography>
          </Box>
        </Reveal>

        {/* Timeline Container */}
        <Box sx={{ position: "relative", py: 2 }}>
          {/* Vertical Center Spine Line (Desktop) / Left Line (Mobile) */}
          <Box
            sx={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: { xs: 24, md: "50%" },
              transform: { xs: "none", md: "translateX(-50%)" },
              width: 3,
              bgcolor: "rgba(255, 255, 255, 0.2)",
              borderRadius: 2,
            }}
          />

          <Box sx={{ display: "flex", flexDirection: "column", gap: { xs: 4.5, md: 6 } }}>
            {timeline.map((event, index) => {
              const isEven = index % 2 === 0;
              const cat = event.category as TimelineEvent["category"];
              const col = categoryColors[cat] || categoryColors.leadership;

              return (
                <Box
                  key={event.title}
                  sx={{
                    position: "relative",
                    display: "flex",
                    flexDirection: { xs: "row", md: isEven ? "row" : "row-reverse" },
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  {/* Timeline Glowing Node */}
                  <Box
                    sx={{
                      position: "absolute",
                      left: { xs: 24, md: "50%" },
                      transform: "translateX(-50%)",
                      width: { xs: 36, md: 44 },
                      height: { xs: 36, md: 44 },
                      borderRadius: "50%",
                      bgcolor: col.bg,
                      border: `3px solid ${col.border}`,
                      boxShadow: `0 0 20px ${col.border}88`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#FFFFFF",
                      zIndex: 3,
                    }}
                  >
                    {getCategoryIcon(cat)}
                  </Box>

                  {/* Content Card (Desktop: takes 45% width, Mobile: takes rest of space) */}
                  <Box
                    sx={{
                      width: { xs: "calc(100% - 64px)", md: "44%" },
                      ml: { xs: 8, md: 0 },
                    }}
                  >
                    <Reveal delay={index * 0.08} direction={isEven ? "right" : "left"}>
                      <Card
                        sx={{
                          p: { xs: 3, sm: 4 },
                          borderRadius: 4.5,
                          bgcolor: "rgba(255, 255, 255, 0.08)",
                          backdropFilter: "blur(14px)",
                          border: "1px solid rgba(255, 255, 255, 0.16)",
                          boxShadow: "0 14px 40px rgba(0, 0, 0, 0.25)",
                          transition: "all 0.35s ease",
                          "&:hover": {
                            transform: { xs: "translateX(4px)", md: isEven ? "translateX(-6px)" : "translateX(6px)" },
                            bgcolor: "rgba(255, 255, 255, 0.13)",
                            borderColor: col.border,
                            boxShadow: `0 20px 45px rgba(0, 0, 0, 0.35)`,
                          },
                        }}
                      >
                        {/* Header: Year/Era + Badge */}
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            flexWrap: "wrap",
                            gap: 1,
                            mb: 1.5,
                          }}
                        >
                          <Typography
                            variant="overline"
                            sx={{
                              color: "#FFB74D",
                              fontWeight: 900,
                              fontSize: "0.88rem",
                              letterSpacing: "0.06em",
                            }}
                          >
                            {event.yearOrEra}
                          </Typography>
                          <Chip
                            label={event.badge}
                            size="small"
                            sx={{
                              bgcolor: col.bg,
                              color: col.text,
                              fontWeight: 800,
                              fontSize: "0.72rem",
                              border: `1px solid ${col.border}`,
                            }}
                          />
                        </Box>

                        <Typography
                          variant="h6"
                          sx={{
                            color: "#FFFFFF",
                            fontWeight: 800,
                            fontSize: { xs: "1.1rem", sm: "1.25rem" },
                            lineHeight: 1.35,
                            mb: 1.5,
                          }}
                        >
                          {event.title}
                        </Typography>

                        <Typography
                          variant="body2"
                          sx={{
                            color: "rgba(255, 255, 255, 0.84)",
                            lineHeight: 1.7,
                            fontSize: "0.95rem",
                          }}
                        >
                          {event.description}
                        </Typography>
                      </Card>
                    </Reveal>
                  </Box>

                  {/* Spacer for Desktop opposite column */}
                  <Box sx={{ display: { xs: "none", md: "block" }, width: "44%" }} />
                </Box>
              );
            })}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

