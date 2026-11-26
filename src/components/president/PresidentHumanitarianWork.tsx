"use client";

import React from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Reveal from "@/components/animations/Reveal";
import TextReveal from "@/components/animations/TextReveal";
import { presidentProfile } from "@/config/president";
import {
  VolunteerActivismIcon,
  Diversity3Icon,
  CheckCircleIcon,
  VerifiedIcon,
  StarIcon,
} from "@/components/common/Icons";

export default function PresidentHumanitarianWork() {
  const { humanitarianHighlights } = presidentProfile;

  return (
    <Box
      sx={{
        py: { xs: 9, md: 14 },
        bgcolor: "#FFFFFF",
        position: "relative",
      }}
    >
      <Container maxWidth="xl">
        <Reveal>
          <Box sx={{ maxWidth: 860, mx: "auto", textAlign: "center", mb: { xs: 6, md: 9 } }}>
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 1.2,
                py: 0.6,
                px: 2.2,
                borderRadius: 9999,
                bgcolor: "rgba(0, 96, 0, 0.08)",
                border: "1px solid rgba(0, 96, 0, 0.2)",
                mb: 2.5,
              }}
            >
              <VolunteerActivismIcon sx={{ color: "secondary.main", fontSize: 20 }} />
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
                COMPASSION IN ACTION
              </Typography>
            </Box>

            <TextReveal
              text="Humanitarian Work & Community Initiatives"
              as="h2"
              delay={0.1}
              stagger={0.04}
              highlightWord="Humanitarian"
              highlightColor="#006000"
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
              Transforming compassion into tangible, life-affirming grassroots programs for families in Vijayapura.
            </Typography>
          </Box>
        </Reveal>

        {/* 3 Prominent Cards */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
            gap: 4,
          }}
        >
          {humanitarianHighlights.map((item, idx) => {
            const isFeatured = item.id === "annual-food-distribution";

            return (
              <Reveal delay={idx * 0.15} direction="up" key={item.id} style={{ height: "100%" }}>
                <Card
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    borderRadius: 4.5,
                    border: isFeatured ? "2px solid #F27501" : "2px solid #E2E8F0",
                    bgcolor: isFeatured ? "#FFFDF9" : "#FFFFFF",
                    boxShadow: isFeatured
                      ? "0 20px 50px rgba(242, 117, 1, 0.14)"
                      : "0 10px 30px rgba(0, 40, 135, 0.06)",
                    p: { xs: 3.5, sm: 4.5 },
                    position: "relative",
                    overflow: "hidden",
                    transition: "all 0.35s ease",
                    "&:hover": {
                      transform: "translateY(-8px)",
                      boxShadow: "0 22px 55px rgba(0, 40, 135, 0.14)",
                      borderColor: item.accentColor,
                    },
                  }}
                >
                  {/* Top Color Accent Line */}
                  <Box
                    sx={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      height: 6,
                      bgcolor: item.accentColor,
                    }}
                  />

                  {/* Header Badge */}
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
                    <Chip
                      label={item.badge}
                      size="small"
                      sx={{
                        fontWeight: 800,
                        bgcolor: item.accentColor,
                        color: "#FFFFFF",
                        fontSize: "0.75rem",
                        px: 1,
                        py: 1.8,
                      }}
                    />
                    {isFeatured && (
                      <Chip
                        icon={<StarIcon sx={{ color: "#F27501 !important", fontSize: "16px !important" }} />}
                        label="~500 Kits / Year"
                        sx={{
                          bgcolor: "rgba(242, 117, 1, 0.12)",
                          color: "warning.dark",
                          fontWeight: 800,
                          fontSize: "0.75rem",
                          border: "1px solid rgba(242, 117, 1, 0.3)",
                        }}
                      />
                    )}
                  </Box>

                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 900,
                      color: "#001B5C",
                      fontSize: { xs: "1.3rem", sm: "1.45rem" },
                      lineHeight: 1.3,
                      mb: 1,
                    }}
                  >
                    {item.title}
                  </Typography>

                  <Typography
                    variant="caption"
                    sx={{
                      color: item.accentColor,
                      fontWeight: 800,
                      letterSpacing: "0.04em",
                      textTransform: "uppercase",
                      display: "block",
                      mb: 2.5,
                      fontSize: "0.78rem",
                    }}
                  >
                    {item.subtitle}
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{ color: "text.secondary", lineHeight: 1.75, mb: 3.5, fontSize: "0.98rem" }}
                  >
                    {item.description}
                  </Typography>

                  {/* Bullet points */}
                  <Box sx={{ mt: "auto", display: "flex", flexDirection: "column", gap: 1.6 }}>
                    {item.points.map((pt) => (
                      <Box key={pt} sx={{ display: "flex", alignItems: "flex-start", gap: 1.2 }}>
                        <CheckCircleIcon
                          sx={{
                            color: item.accentColor,
                            fontSize: 18,
                            mt: 0.3,
                            flexShrink: 0,
                          }}
                        />
                        <Typography
                          variant="body2"
                          sx={{ color: "text.primary", fontSize: "0.9rem", lineHeight: 1.55, fontWeight: 500 }}
                        >
                          {pt}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Card>
              </Reveal>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}

