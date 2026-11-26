"use client";

import React from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import Reveal from "@/components/animations/Reveal";
import TextReveal from "@/components/animations/TextReveal";
import { presidentProfile } from "@/config/president";
import {
  GavelIcon,
  BalanceIcon,
  SecurityIcon,
  CheckCircleIcon,
  VerifiedIcon,
  Diversity3Icon,
} from "@/components/common/Icons";

export default function PresidentHumanRights() {
  const { humanRightsSection } = presidentProfile;

  return (
    <Box
      sx={{
        py: { xs: 9, md: 13 },
        bgcolor: "#F7F8FC",
        position: "relative",
      }}
    >
      <Container maxWidth="xl">
        <Reveal>
          <Box sx={{ maxWidth: 880, mx: "auto", textAlign: "center", mb: { xs: 6, md: 8 } }}>
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 1.2,
                py: 0.6,
                px: 2,
                borderRadius: 9999,
                bgcolor: "rgba(242, 117, 1, 0.12)",
                border: "1px solid rgba(242, 117, 1, 0.28)",
                mb: 2.5,
              }}
            >
              <GavelIcon sx={{ color: "warning.main", fontSize: 20 }} />
              <Typography
                variant="overline"
                sx={{
                  color: "warning.dark",
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  fontSize: "0.78rem",
                  lineHeight: 1,
                }}
              >
                JUSTICE, DIGNITY &amp; CIVIC COURAGE
              </Typography>
            </Box>

            <TextReveal
              text={humanRightsSection.title}
              as="h2"
              delay={0.1}
              stagger={0.04}
              highlightWord="Human Rights"
              highlightColor="#F27501"
              style={{
                fontSize: "clamp(2rem, 3.8vw, 3rem)",
                fontWeight: 900,
                color: "#001B5C",
                letterSpacing: "-0.025em",
                lineHeight: 1.18,
                marginBottom: "16px",
              }}
            />

            <Typography
              variant="subtitle1"
              sx={{
                color: "text.secondary",
                fontSize: { xs: "1.05rem", sm: "1.2rem" },
                lineHeight: 1.7,
              }}
            >
              {humanRightsSection.subtitle}
            </Typography>
          </Box>
        </Reveal>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "minmax(0, 1fr)", lg: "1.1fr 0.9fr" },
            gap: { xs: 4, lg: 6 },
            alignItems: "stretch",
          }}
        >
          {/* Left Column: General Secretary All India Human Rights Card */}
          <Reveal delay={0.2} direction="up" style={{ height: "100%" }}>
            <Card
              sx={{
                p: { xs: 4, sm: 5 },
                borderRadius: 5,
                bgcolor: "#FFFFFF",
                border: "2px solid #E2E8F0",
                boxShadow: "0 18px 45px rgba(0, 40, 135, 0.08)",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                position: "relative",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
                <Box
                  sx={{
                    width: 60,
                    height: 60,
                    borderRadius: 3.5,
                    bgcolor: "rgba(242, 117, 1, 0.12)",
                    border: "1px solid rgba(242, 117, 1, 0.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <GavelIcon sx={{ fontSize: 32, color: "#F27501" }} />
                </Box>
                <Box>
                  <Typography
                    variant="overline"
                    sx={{ color: "warning.dark", fontWeight: 800, letterSpacing: "0.08em", display: "block" }}
                  >
                    CIVIL RIGHTS APPOINTMENT
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 900, color: "#001B5C", fontSize: { xs: "1.25rem", sm: "1.45rem" } }}
                  >
                    General Secretary, All India Human Rights
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary", fontWeight: 700 }}>
                    Vijayapura Chapter &bull; Karnataka
                  </Typography>
                </Box>
              </Box>

              <Typography variant="body1" sx={{ color: "text.primary", lineHeight: 1.85, mb: 3, fontSize: "1.05rem" }}>
                {humanRightsSection.narrative[1]}
              </Typography>

              <Box sx={{ mt: "auto" }}>
                <Box
                  sx={{
                    p: 3,
                    borderRadius: 3.5,
                    bgcolor: "#F7F8FC",
                    borderLeft: "4px solid #F27501",
                    mb: 3,
                  }}
                >
                  <Typography variant="body2" sx={{ color: "text.primary", fontStyle: "italic", lineHeight: 1.7 }}>
                    &ldquo;{humanRightsSection.narrative[3]}&rdquo;
                  </Typography>
                </Box>

                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.2 }}>
                  <Chip
                    icon={<BalanceIcon sx={{ fontSize: "16px !important" }} />}
                    label="Constitutional Equality"
                    sx={{ fontWeight: 700, bgcolor: "rgba(0, 40, 135, 0.08)", color: "primary.main" }}
                  />
                  <Chip
                    icon={<SecurityIcon sx={{ fontSize: "16px !important" }} />}
                    label="Protection of Individual Rights"
                    sx={{ fontWeight: 700, bgcolor: "rgba(0, 96, 0, 0.08)", color: "secondary.main" }}
                  />
                </Box>
              </Box>
            </Card>
          </Reveal>

          {/* Right Column: Public Struggle on Bus Stand Road */}
          <Reveal delay={0.3} direction="up" style={{ height: "100%" }}>
            <Card
              sx={{
                p: { xs: 4, sm: 5 },
                borderRadius: 5,
                bgcolor: "#001B5C",
                color: "#FFFFFF",
                boxShadow: "0 20px 50px rgba(0, 27, 92, 0.2)",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                position: "relative",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                backgroundImage: `
                  radial-gradient(circle at 90% 10%, rgba(242, 117, 1, 0.25) 0%, transparent 50%),
                  radial-gradient(circle at 10% 90%, rgba(0, 96, 0, 0.3) 0%, transparent 50%)
                `,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
                <Box
                  sx={{
                    width: 52,
                    height: 52,
                    borderRadius: 3,
                    bgcolor: "rgba(255, 255, 255, 0.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Diversity3Icon sx={{ fontSize: 30, color: "#FFB74D" }} />
                </Box>
                <Box>
                  <Typography
                    variant="overline"
                    sx={{ color: "#FFB74D", fontWeight: 800, letterSpacing: "0.08em", display: "block" }}
                  >
                    CIVIC ACTION IN VIJAYAPURA
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 900, color: "#FFFFFF", fontSize: "1.3rem" }}>
                    Bus Stand Road Movement &amp; Strike
                  </Typography>
                </Box>
              </Box>

              <Typography
                variant="body1"
                sx={{
                  color: "rgba(255, 255, 255, 0.92)",
                  lineHeight: 1.85,
                  fontSize: "1.05rem",
                  mb: 3,
                }}
              >
                {humanRightsSection.narrative[2]}
              </Typography>

              <Box sx={{ mt: "auto", display: "flex", flexDirection: "column", gap: 1.8 }}>
                {humanRightsSection.highlights.map((point) => (
                  <Box key={point} sx={{ display: "flex", alignItems: "flex-start", gap: 1.5 }}>
                    <CheckCircleIcon sx={{ color: "#FFB74D", fontSize: 20, mt: 0.3, flexShrink: 0 }} />
                    <Typography
                      variant="body2"
                      sx={{ color: "rgba(255, 255, 255, 0.9)", fontSize: "0.95rem", lineHeight: 1.6 }}
                    >
                      {point}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Card>
          </Reveal>
        </Box>
      </Container>
    </Box>
  );
}

