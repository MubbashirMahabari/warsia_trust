"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import Reveal from "@/components/animations/Reveal";
import TextReveal from "@/components/animations/TextReveal";
import { presidentProfile } from "@/config/president";
import { getWhatsAppLink } from "@/lib/utils";
import {
  VerifiedIcon,
  SchoolIcon,
  GavelIcon,
  WhatsAppIcon,
  ArrowForwardIcon,
  LocationOnIcon,
  VolunteerActivismIcon,
} from "@/components/common/Icons";

export default function PresidentHero() {
  const whatsAppLink = getWhatsAppLink(
    `Hello President Mohammed Shafi H Mahabari, I am visiting the Warsia Trust portal and would like to connect regarding community service.`
  );

  return (
    <Box
      sx={{
        bgcolor: "#001B5C",
        color: "#FFFFFF",
        pt: { xs: 5, md: 8 },
        pb: { xs: 8, md: 12 },
        position: "relative",
        overflow: "hidden",
        backgroundImage: `
          radial-gradient(circle at 18% 25%, rgba(0, 96, 0, 0.42) 0%, transparent 45%),
          radial-gradient(circle at 82% 75%, rgba(242, 117, 1, 0.28) 0%, transparent 50%),
          linear-gradient(180deg, #001B5C 0%, #002887 100%)
        `,
      }}
    >
      {/* Decorative ambient background accents */}
      <Box
        sx={{
          position: "absolute",
          top: -120,
          right: -100,
          width: 480,
          height: 480,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(242, 117, 1, 0.15) 0%, transparent 70%)",
          filter: "blur(50px)",
          pointerEvents: "none",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: -100,
          left: -80,
          width: 420,
          height: 420,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0, 96, 0, 0.25) 0%, transparent 70%)",
          filter: "blur(50px)",
          pointerEvents: "none",
        }}
      />

      <Container maxWidth="xl" sx={{ position: "relative", zIndex: 1 }}>
        <Breadcrumbs
          items={[
            { label: "About Us", href: "/about" },
            { label: "President Biography" },
          ]}
        />

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "minmax(0, 1fr)", lg: "1.25fr 0.95fr" },
            gap: { xs: 6, lg: 8 },
            alignItems: "center",
            mt: { xs: 4, md: 6 },
          }}
        >
          {/* Left Column: Title, Credentials, Introductory Statement */}
          <Box>
            <Reveal direction="down">
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 1.2,
                  py: 0.7,
                  px: 2.2,
                  borderRadius: 9999,
                  bgcolor: "rgba(255, 255, 255, 0.12)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.22)",
                  mb: 2.5,
                }}
              >
                <VerifiedIcon sx={{ color: "#FFB74D", fontSize: 20 }} />
                <Typography
                  variant="overline"
                  sx={{
                    color: "#FFFFFF",
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    fontSize: "0.8rem",
                    lineHeight: 1,
                  }}
                >
                  PRESIDENT &bull; WARSIA EDUCATIONAL &amp; SOCIAL DEVELOPMENT TRUST
                </Typography>
              </Box>
            </Reveal>

            <TextReveal
              text={presidentProfile.name}
              as="h1"
              delay={0.1}
              stagger={0.035}
              highlightWord="Mahabari"
              highlightColor="#FFB74D"
              style={{
                fontSize: "clamp(2.5rem, 5vw, 4.2rem)",
                fontWeight: 900,
                color: "#FFFFFF",
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                marginBottom: "12px",
              }}
            />

            <Reveal delay={0.25} direction="up">
              <Typography
                variant="h5"
                sx={{
                  color: "#FFB74D",
                  fontWeight: 800,
                  fontSize: { xs: "1.15rem", sm: "1.35rem" },
                  lineHeight: 1.4,
                  mb: 3,
                  letterSpacing: "-0.01em",
                }}
              >
                {presidentProfile.tagline}
              </Typography>
            </Reveal>

            {/* Quick Credentials Pills */}
            <Reveal delay={0.35} direction="up">
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.4, mb: 4 }}>
                <Chip
                  icon={<SchoolIcon sx={{ color: "#FFFFFF !important", fontSize: "18px !important" }} />}
                  label="M.A. &bull; B.Ed. Qualifications"
                  sx={{
                    bgcolor: "rgba(255, 255, 255, 0.14)",
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "0.85rem",
                    py: 2.2,
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                  }}
                />
                <Chip
                  icon={<GavelIcon sx={{ color: "#FFB74D !important", fontSize: "18px !important" }} />}
                  label="General Secretary, All India Human Rights (Vijayapura)"
                  sx={{
                    bgcolor: "rgba(242, 117, 1, 0.18)",
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "0.85rem",
                    py: 2.2,
                    border: "1px solid rgba(242, 117, 1, 0.4)",
                  }}
                />
                <Chip
                  icon={<LocationOnIcon sx={{ color: "#81C784 !important", fontSize: "18px !important" }} />}
                  label="Vijayapura (Bijapur), Karnataka"
                  sx={{
                    bgcolor: "rgba(0, 96, 0, 0.25)",
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "0.85rem",
                    py: 2.2,
                    border: "1px solid rgba(0, 96, 0, 0.45)",
                  }}
                />
              </Box>
            </Reveal>

            {/* Introductory Narrative */}
            <Reveal delay={0.45} direction="up">
              <Box sx={{ mb: 4.5 }}>
                <Typography
                  variant="body1"
                  sx={{
                    color: "rgba(255, 255, 255, 0.92)",
                    fontSize: { xs: "1.05rem", sm: "1.15rem" },
                    lineHeight: 1.85,
                    mb: 2,
                    fontWeight: 400,
                  }}
                >
                  {presidentProfile.introductoryBio[0]}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    color: "rgba(255, 255, 255, 0.82)",
                    fontSize: { xs: "0.98rem", sm: "1.05rem" },
                    lineHeight: 1.8,
                  }}
                >
                  {presidentProfile.introductoryBio[1]}
                </Typography>
              </Box>
            </Reveal>

            {/* Action Buttons */}
            <Reveal delay={0.55} direction="up">
              <Box
                sx={{
                  display: "flex",
                  gap: 2.2,
                  flexWrap: "wrap",
                  alignItems: { xs: "stretch", sm: "center" },
                  flexDirection: { xs: "column", sm: "row" },
                }}
              >
                <Button
                  component="a"
                  href={whatsAppLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="contained"
                  color="warning"
                  size="large"
                  startIcon={<WhatsAppIcon sx={{ fontSize: 22 }} />}
                  sx={{
                    width: { xs: "100%", sm: "auto" },
                    px: 3.8,
                    py: 1.6,
                    fontWeight: 800,
                    fontSize: "1rem",
                    boxShadow: "0 10px 28px rgba(242, 117, 1, 0.35)",
                  }}
                >
                  Connect with President
                </Button>

                <Button
                  component={Link}
                  href="#journey-timeline"
                  variant="outlined"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    width: { xs: "100%", sm: "auto" },
                    px: 3.2,
                    py: 1.6,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    borderColor: "rgba(255, 255, 255, 0.4)",
                    "&:hover": {
                      borderColor: "#FFFFFF",
                      bgcolor: "rgba(255, 255, 255, 0.08)",
                    },
                  }}
                >
                  Explore Social Journey
                </Button>
              </Box>
            </Reveal>
          </Box>

          {/* Right Column: Large Professional Portrait */}
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <Reveal delay={0.3} direction="left" scale>
              <Box
                sx={{
                  position: "relative",
                  width: "100%",
                  maxWidth: { xs: 360, sm: 440, md: 480 },
                  borderRadius: 6,
                  p: { xs: 1.2, sm: 1.8 },
                  background: `
                    linear-gradient(135deg, rgba(255, 255, 255, 0.28) 0%, rgba(242, 117, 1, 0.4) 50%, rgba(0, 96, 0, 0.3) 100%)
                  `,
                  boxShadow: "0 28px 70px rgba(0, 0, 0, 0.45)",
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    width: "100%",
                    height: { xs: 440, sm: 520, md: 560 },
                    borderRadius: 5,
                    overflow: "hidden",
                    bgcolor: "#001B5C",
                  }}
                >
                  <Image
                    src={presidentProfile.portrait}
                    alt={`${presidentProfile.name} – President of Warsia Educational & Social Development Trust`}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 500px"
                    style={{
                      objectFit: "cover",
                      objectPosition: "center 18%",
                    }}
                  />

                  {/* Gradient Bottom Overlay */}
                  <Box
                    sx={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(180deg, transparent 55%, rgba(0, 27, 92, 0.95) 100%)",
                      pointerEvents: "none",
                    }}
                  />

                  {/* Docked Card Footer Over Image */}
                  <Box
                    sx={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      p: { xs: 2.5, sm: 3 },
                      background: "rgba(0, 27, 92, 0.88)",
                      backdropFilter: "blur(12px)",
                      borderTop: "1px solid rgba(255, 255, 255, 0.15)",
                    }}
                  >
                    <Typography
                      variant="overline"
                      sx={{
                        color: "#FFB74D",
                        fontWeight: 800,
                        letterSpacing: "0.1em",
                        fontSize: "0.74rem",
                        display: "block",
                      }}
                    >
                      OFFICIAL PORTRAIT
                    </Typography>
                    <Typography
                      variant="h6"
                      sx={{
                        color: "#FFFFFF",
                        fontWeight: 900,
                        fontSize: { xs: "1.1rem", sm: "1.25rem" },
                        lineHeight: 1.25,
                      }}
                    >
                      {presidentProfile.name}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        color: "rgba(255, 255, 255, 0.8)",
                        fontSize: "0.82rem",
                        fontWeight: 600,
                        display: "block",
                        mt: 0.5,
                      }}
                    >
                      Born 26 November 1967 &bull; Vijayapura (Bijapur), Karnataka
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Reveal>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

