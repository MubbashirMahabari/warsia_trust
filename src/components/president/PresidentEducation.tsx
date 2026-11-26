"use client";

import React from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Chip from "@mui/material/Chip";
import Reveal from "@/components/animations/Reveal";
import TextReveal from "@/components/animations/TextReveal";
import { presidentProfile } from "@/config/president";
import {
  SchoolIcon,
  MenuBookIcon,
  CheckCircleIcon,
  VerifiedIcon,
  StarIcon,
} from "@/components/common/Icons";

export default function PresidentEducation() {
  const { educationSection } = presidentProfile;

  return (
    <Box
      sx={{
        py: { xs: 9, md: 13 },
        bgcolor: "#FFFFFF",
        position: "relative",
      }}
    >
      <Container maxWidth="xl">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "minmax(0, 1fr)", lg: "1fr 1.15fr" },
            gap: { xs: 5, lg: 8 },
            alignItems: "center",
          }}
        >
          {/* Left Column: Academic Credentials Spotlight Cards */}
          <Box>
            <Reveal direction="right">
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 1,
                  py: 0.6,
                  px: 1.8,
                  borderRadius: 9999,
                  bgcolor: "rgba(0, 40, 135, 0.08)",
                  border: "1px solid rgba(0, 40, 135, 0.16)",
                  mb: 2.5,
                }}
              >
                <SchoolIcon sx={{ color: "primary.main", fontSize: 18 }} />
                <Typography
                  variant="overline"
                  sx={{
                    color: "primary.main",
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    fontSize: "0.78rem",
                    lineHeight: 1,
                  }}
                >
                  ACADEMIC FOUNDATION
                </Typography>
              </Box>

              <TextReveal
                text="Educational Background & Teaching Legacy"
                as="h2"
                delay={0.1}
                stagger={0.04}
                highlightWord="Teaching"
                highlightColor="#002887"
                style={{
                  fontSize: "clamp(2rem, 3.8vw, 3rem)",
                  fontWeight: 900,
                  color: "#001B5C",
                  lineHeight: 1.18,
                  letterSpacing: "-0.025em",
                  marginBottom: "18px",
                }}
              />

              <Typography
                variant="subtitle1"
                sx={{
                  color: "text.secondary",
                  fontSize: { xs: "1.05rem", sm: "1.15rem" },
                  lineHeight: 1.7,
                  mb: 4,
                }}
              >
                {educationSection.subtitle}
              </Typography>
            </Reveal>

            {/* Two Degree Cards: M.A. & B.Ed. */}
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 3 }}>
              {/* M.A. Card */}
              <Reveal delay={0.2} direction="up">
                <Card
                  sx={{
                    p: 3.5,
                    borderRadius: 4,
                    border: "2px solid #E2E8F0",
                    bgcolor: "#F7F8FC",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    position: "relative",
                    overflow: "hidden",
                    transition: "all 0.35s ease",
                    "&:hover": {
                      transform: "translateY(-6px)",
                      borderColor: "primary.main",
                      boxShadow: "0 18px 40px rgba(0, 40, 135, 0.1)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      height: 5,
                      bgcolor: "primary.main",
                    }}
                  />
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
                    <Box
                      sx={{
                        width: 52,
                        height: 52,
                        borderRadius: 3,
                        bgcolor: "rgba(0, 40, 135, 0.1)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <MenuBookIcon sx={{ color: "primary.main", fontSize: 28 }} />
                    </Box>
                    <Chip
                      label="Post-Graduate"
                      size="small"
                      sx={{
                        fontWeight: 800,
                        bgcolor: "primary.main",
                        color: "#FFFFFF",
                        fontSize: "0.72rem",
                      }}
                    />
                  </Box>

                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 900, color: "primary.dark", mb: 1, fontSize: "1.35rem" }}
                  >
                    Master of Arts
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{ color: "text.secondary", fontWeight: 700, letterSpacing: "0.04em", mb: 1.5, display: "block" }}
                  >
                    M.A. DEGREE
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.65 }}>
                    Advanced post-graduate qualification reflecting deep commitment to literature, humanities, and scholarly intellect.
                  </Typography>
                </Card>
              </Reveal>

              {/* B.Ed. Card */}
              <Reveal delay={0.3} direction="up">
                <Card
                  sx={{
                    p: 3.5,
                    borderRadius: 4,
                    border: "2px solid #E2E8F0",
                    bgcolor: "#F7F8FC",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    position: "relative",
                    overflow: "hidden",
                    transition: "all 0.35s ease",
                    "&:hover": {
                      transform: "translateY(-6px)",
                      borderColor: "secondary.main",
                      boxShadow: "0 18px 40px rgba(0, 96, 0, 0.1)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      height: 5,
                      bgcolor: "secondary.main",
                    }}
                  />
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
                    <Box
                      sx={{
                        width: 52,
                        height: 52,
                        borderRadius: 3,
                        bgcolor: "rgba(0, 96, 0, 0.1)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <SchoolIcon sx={{ color: "secondary.main", fontSize: 28 }} />
                    </Box>
                    <Chip
                      label="Education Degree"
                      size="small"
                      sx={{
                        fontWeight: 800,
                        bgcolor: "secondary.main",
                        color: "#FFFFFF",
                        fontSize: "0.72rem",
                      }}
                    />
                  </Box>

                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 900, color: "secondary.dark", mb: 1, fontSize: "1.35rem" }}
                  >
                    Bachelor of Education
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{ color: "text.secondary", fontWeight: 700, letterSpacing: "0.04em", mb: 1.5, display: "block" }}
                  >
                    B.ED. PROFESSIONAL DEGREE
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.65 }}>
                    Formal pedagogical training equipping him with professional expertise to guide students and shape progressive teaching methodologies.
                  </Typography>
                </Card>
              </Reveal>
            </Box>
          </Box>

          {/* Right Column: Free B.Ed. Lectures & Educational Philosophy */}
          <Box>
            <Reveal delay={0.2} direction="left">
              <Card
                sx={{
                  p: { xs: 4, sm: 5 },
                  borderRadius: 5,
                  bgcolor: "#001B5C",
                  color: "#FFFFFF",
                  boxShadow: "0 22px 55px rgba(0, 27, 92, 0.22)",
                  position: "relative",
                  overflow: "hidden",
                  border: "1px solid rgba(255, 255, 255, 0.14)",
                }}
              >
                {/* Background watermark icon */}
                <SchoolIcon
                  sx={{
                    position: "absolute",
                    right: -25,
                    bottom: -30,
                    fontSize: 220,
                    color: "rgba(255, 255, 255, 0.04)",
                    pointerEvents: "none",
                  }}
                />

                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
                  <Box
                    sx={{
                      py: 0.6,
                      px: 2,
                      borderRadius: 9999,
                      bgcolor: "rgba(242, 117, 1, 0.22)",
                      border: "1px solid rgba(242, 117, 1, 0.45)",
                      color: "#FFB74D",
                      fontWeight: 800,
                      fontSize: "0.78rem",
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                    }}
                  >
                    Voluntary Knowledge Sharing
                  </Box>
                  <Chip
                    icon={<StarIcon sx={{ color: "#FFB74D !important", fontSize: "16px !important" }} />}
                    label="Free of Cost"
                    sx={{
                      bgcolor: "rgba(255, 255, 255, 0.12)",
                      color: "#FFFFFF",
                      fontWeight: 800,
                      fontSize: "0.75rem",
                    }}
                  />
                </Box>

                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 900,
                    fontSize: { xs: "1.6rem", sm: "2rem" },
                    lineHeight: 1.25,
                    mb: 2.5,
                    color: "#FFFFFF",
                  }}
                >
                  Voluntary Lectures at B.Ed. Colleges Without Remuneration
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    color: "rgba(255, 255, 255, 0.9)",
                    lineHeight: 1.85,
                    fontSize: "1.05rem",
                    mb: 3,
                  }}
                >
                  {educationSection.narrative[1]}
                </Typography>

                <Box
                  sx={{
                    p: 3,
                    borderRadius: 3.5,
                    bgcolor: "rgba(255, 255, 255, 0.07)",
                    borderLeft: "4px solid #FFB74D",
                    mb: 3.5,
                  }}
                >
                  <Typography
                    variant="body1"
                    sx={{
                      color: "#FFFFFF",
                      fontStyle: "italic",
                      fontSize: "1.02rem",
                      lineHeight: 1.7,
                    }}
                  >
                    &ldquo;{educationSection.narrative[2]}&rdquo;
                  </Typography>
                </Box>

                {/* Key Points */}
                <Box sx={{ display: "flex", flexDirection: "column", gap: 1.6 }}>
                  {educationSection.highlights.map((item) => (
                    <Box key={item} sx={{ display: "flex", alignItems: "flex-start", gap: 1.5 }}>
                      <CheckCircleIcon sx={{ color: "#81C784", fontSize: 20, mt: 0.3, flexShrink: 0 }} />
                      <Typography
                        variant="body2"
                        sx={{ color: "rgba(255, 255, 255, 0.92)", fontSize: "0.95rem", lineHeight: 1.6 }}
                      >
                        {item}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Card>
            </Reveal>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

