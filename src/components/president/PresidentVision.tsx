"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import Button from "@mui/material/Button";
import Reveal from "@/components/animations/Reveal";
import TextReveal from "@/components/animations/TextReveal";
import { presidentProfile } from "@/config/president";
import {
  BalanceIcon,
  MosqueIcon,
  TempleHinduIcon,
  BloodtypeIcon,
  SchoolIcon,
  VolunteerActivismIcon,
  ArrowForwardIcon,
  CheckCircleIcon,
} from "@/components/common/Icons";

export default function PresidentVision() {
  const { visionInHumanity } = presidentProfile;

  return (
    <Box
      sx={{
        py: { xs: 9, md: 14 },
        bgcolor: "#FFFFFF",
        position: "relative",
      }}
    >
      <Container maxWidth="xl">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "minmax(0, 1fr)", lg: "1.2fr 0.8fr" },
            gap: { xs: 6, lg: 8 },
            alignItems: "center",
          }}
        >
          {/* Left Column: Vision Narrative & Pillars */}
          <Box>
            <Reveal direction="down">
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 1.2,
                  py: 0.6,
                  px: 2,
                  borderRadius: 9999,
                  bgcolor: "rgba(0, 96, 0, 0.08)",
                  border: "1px solid rgba(0, 96, 0, 0.2)",
                  mb: 2.5,
                }}
              >
                <BalanceIcon sx={{ color: "secondary.main", fontSize: 18 }} />
                <Typography
                  variant="overline"
                  sx={{
                    color: "secondary.main",
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    fontSize: "0.78rem",
                    lineHeight: 1,
                  }}
                >
                  SECULAR BROTHERHOOD &amp; UNITY
                </Typography>
              </Box>
            </Reveal>

            <TextReveal
              text="A Vision Rooted in Humanity"
              as="h2"
              delay={0.1}
              stagger={0.04}
              highlightWord="Humanity"
              highlightColor="#006000"
              style={{
                fontSize: "clamp(2.2rem, 4vw, 3.2rem)",
                fontWeight: 900,
                color: "#001B5C",
                letterSpacing: "-0.025em",
                lineHeight: 1.15,
                marginBottom: "20px",
              }}
            />

            <Reveal delay={0.25} direction="up">
              <Typography
                variant="body1"
                sx={{
                  color: "text.primary",
                  fontSize: { xs: "1.05rem", sm: "1.15rem" },
                  lineHeight: 1.85,
                  mb: 2.5,
                  fontWeight: 500,
                }}
              >
                {visionInHumanity.narrative[0]} {visionInHumanity.narrative[1]}
              </Typography>
            </Reveal>

            <Reveal delay={0.35} direction="up">
              <Typography
                variant="body1"
                sx={{
                  color: "text.secondary",
                  fontSize: "1rem",
                  lineHeight: 1.8,
                  mb: 4,
                }}
              >
                {visionInHumanity.narrative[2]} {visionInHumanity.narrative[3]}
              </Typography>
            </Reveal>

            {/* Core Pillars Checkmarks */}
            <Reveal delay={0.45} direction="up">
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.8, mb: 4.5 }}>
                {visionInHumanity.pillars.map((pillar) => (
                  <Box key={pillar} sx={{ display: "flex", alignItems: "flex-start", gap: 1.6 }}>
                    <Box
                      sx={{
                        width: 26,
                        height: 26,
                        borderRadius: "50%",
                        bgcolor: "rgba(0, 96, 0, 0.12)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        mt: 0.2,
                      }}
                    >
                      <CheckCircleIcon sx={{ color: "secondary.main", fontSize: 18 }} />
                    </Box>
                    <Typography
                      variant="body2"
                      sx={{ color: "text.primary", fontSize: "0.98rem", lineHeight: 1.65, fontWeight: 600 }}
                    >
                      {pillar}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Reveal>

            <Reveal delay={0.55} direction="up">
              <Button
                component={Link}
                href="/initiatives"
                variant="contained"
                color="primary"
                size="large"
                endIcon={<ArrowForwardIcon />}
                sx={{ px: 3.8, py: 1.5, fontWeight: 800 }}
              >
                Explore All Trust Initiatives
              </Button>
            </Reveal>
          </Box>

          {/* Right Column: Visual Religious Equality Card (Jama Masjid & Shivagiri Monument) */}
          <Box>
            <Reveal delay={0.3} direction="left" scale>
              <Card
                sx={{
                  p: { xs: 3.5, sm: 4.5 },
                  borderRadius: 5,
                  bgcolor: "#F7F8FC",
                  border: "2px solid #E2E8F0",
                  boxShadow: "0 18px 45px rgba(0, 40, 135, 0.08)",
                }}
              >
                <Typography
                  variant="overline"
                  sx={{ color: "primary.main", fontWeight: 800, letterSpacing: "0.08em", display: "block", mb: 0.5 }}
                >
                  FOUNDATIONAL TRUST PARITY
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 900, color: "#001B5C", mb: 3 }}>
                  Secular Harmony in Practice
                </Typography>

                {/* 2 Equal Cards: Masjid Imams & Temple Pandits */}
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
                  {/* Masjid Imam Support Pill */}
                  <Box
                    sx={{
                      p: 2.5,
                      borderRadius: 3.5,
                      bgcolor: "#FFFFFF",
                      border: "1px solid #E2E8F0",
                      borderLeft: "5px solid #006000",
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    <Box
                      sx={{
                        width: 50,
                        height: 50,
                        borderRadius: 3,
                        bgcolor: "rgba(0, 96, 0, 0.1)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <MosqueIcon sx={{ color: "#006000", fontSize: 28 }} />
                    </Box>
                    <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 800, color: "#006000", lineHeight: 1.2 }}>
                        Masjid Imam Support
                      </Typography>
                      <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "0.85rem", mt: 0.3 }}>
                        Regular dignified monthly financial assistance recognizing spiritual guidance &amp; community service.
                      </Typography>
                    </Box>
                  </Box>

                  {/* Temple Pandit Support Pill */}
                  <Box
                    sx={{
                      p: 2.5,
                      borderRadius: 3.5,
                      bgcolor: "#FFFFFF",
                      border: "1px solid #E2E8F0",
                      borderLeft: "5px solid #F27501",
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    <Box
                      sx={{
                        width: 50,
                        height: 50,
                        borderRadius: 3,
                        bgcolor: "rgba(242, 117, 1, 0.12)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <TempleHinduIcon sx={{ color: "#F27501", fontSize: 28 }} />
                    </Box>
                    <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 800, color: "#C75F00", lineHeight: 1.2 }}>
                        Temple Pandit Support
                      </Typography>
                      <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "0.85rem", mt: 0.3 }}>
                        Identical monthly assistance honoring sacred rites, devotion, and cultural guardianship.
                      </Typography>
                    </Box>
                  </Box>
                </Box>

                <Box
                  sx={{
                    mt: 3.5,
                    p: 2.5,
                    borderRadius: 3,
                    bgcolor: "rgba(0, 40, 135, 0.05)",
                    border: "1px dashed rgba(0, 40, 135, 0.2)",
                    textAlign: "center",
                  }}
                >
                  <Typography variant="caption" sx={{ color: "primary.main", fontWeight: 800, letterSpacing: "0.06em" }}>
                    &ldquo;{presidentProfile.philosophy.slogan}&rdquo;
                  </Typography>
                </Box>
              </Card>
            </Reveal>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

