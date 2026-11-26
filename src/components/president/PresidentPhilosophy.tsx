"use client";

import React from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import Button from "@mui/material/Button";
import Reveal from "@/components/animations/Reveal";
import TextReveal from "@/components/animations/TextReveal";
import { presidentProfile } from "@/config/president";
import { getWhatsAppLink } from "@/lib/utils";
import {
  WhatsAppIcon,
  PhoneIcon,
  VolunteerActivismIcon,
  VerifiedIcon,
} from "@/components/common/Icons";

export default function PresidentPhilosophy() {
  const { philosophy } = presidentProfile;
  const whatsAppLink = getWhatsAppLink(
    `Hello President Mohammed Shafi H Mahabari, I am inspired by your leadership and vision at Warsia Trust and would like to support your humanitarian mission.`
  );

  return (
    <Box
      sx={{
        py: { xs: 10, md: 15 },
        bgcolor: "#001B5C",
        color: "#FFFFFF",
        position: "relative",
        overflow: "hidden",
        backgroundImage: `
          radial-gradient(circle at 50% 30%, rgba(242, 117, 1, 0.22) 0%, transparent 60%),
          radial-gradient(circle at 10% 90%, rgba(0, 96, 0, 0.35) 0%, transparent 55%),
          linear-gradient(180deg, #001B5C 0%, #001138 100%)
        `,
      }}
    >
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1, textAlign: "center" }}>
        <Reveal>
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1.2,
              py: 0.6,
              px: 2.2,
              borderRadius: 9999,
              bgcolor: "rgba(255, 255, 255, 0.12)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255, 255, 255, 0.25)",
              mb: 3.5,
            }}
          >
            <VolunteerActivismIcon sx={{ color: "#FFB74D", fontSize: 20 }} />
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
              HIS GUIDING PHILOSOPHY
            </Typography>
          </Box>
        </Reveal>

        {/* Large Cinematic Quote Card */}
        <Reveal delay={0.15} direction="up" scale>
          <Card
            sx={{
              p: { xs: 4, sm: 6, md: 7 },
              borderRadius: 6,
              bgcolor: "rgba(255, 255, 255, 0.08)",
              backdropFilter: "blur(16px)",
              border: "2px solid rgba(255, 255, 255, 0.2)",
              boxShadow: "0 28px 75px rgba(0, 0, 0, 0.45)",
              mb: 6,
              position: "relative",
            }}
          >
            <Typography
              sx={{
                fontSize: { xs: "3.5rem", sm: "5rem" },
                color: "#FFB74D",
                lineHeight: 0.8,
                fontFamily: "Georgia, serif",
                opacity: 0.6,
                mb: 1,
              }}
            >
              &ldquo;
            </Typography>

            <Typography
              variant="h3"
              sx={{
                fontWeight: 900,
                fontSize: { xs: "1.5rem", sm: "2.1rem", md: "2.6rem" },
                lineHeight: 1.35,
                color: "#FFFFFF",
                letterSpacing: "-0.02em",
                maxWidth: 960,
                mx: "auto",
                mb: 3,
              }}
            >
              {philosophy.quote}
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{
                color: "#FFB74D",
                fontWeight: 800,
                fontSize: { xs: "1.05rem", sm: "1.2rem" },
                letterSpacing: "0.04em",
                textTransform: "uppercase",
              }}
            >
              &mdash; {presidentProfile.name}
            </Typography>
            <Typography
              variant="caption"
              sx={{
                color: "rgba(255, 255, 255, 0.75)",
                display: "block",
                mt: 0.5,
                fontSize: "0.85rem",
              }}
            >
              President, Warsia Educational &amp; Social Development Trust
            </Typography>

            <Box
              sx={{
                my: 4,
                width: 80,
                height: 3,
                bgcolor: "#FFB74D",
                mx: "auto",
                borderRadius: 2,
              }}
            />

            <Typography
              variant="body1"
              sx={{
                color: "rgba(255, 255, 255, 0.88)",
                maxWidth: 820,
                mx: "auto",
                lineHeight: 1.85,
                fontSize: { xs: "1rem", sm: "1.1rem" },
              }}
            >
              {philosophy.reflection}
            </Typography>
          </Card>
        </Reveal>

        {/* Slogan Banner */}
        <Reveal delay={0.3} direction="up">
          <Box
            sx={{
              p: { xs: 3.5, sm: 4.5 },
              borderRadius: 4.5,
              bgcolor: "rgba(0, 96, 0, 0.28)",
              border: "2px solid rgba(129, 199, 132, 0.4)",
              maxWidth: 880,
              mx: "auto",
              mb: 5,
            }}
          >
            <Typography
              variant="overline"
              sx={{ color: "#A5D6A7", fontWeight: 800, letterSpacing: "0.1em", display: "block" }}
            >
              OFFICIAL GUIDING SLOGAN
            </Typography>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 900,
                color: "#FFFFFF",
                fontSize: { xs: "1.5rem", sm: "2.1rem" },
                letterSpacing: "-0.01em",
                mt: 0.5,
              }}
            >
              &ldquo;{philosophy.slogan}&rdquo;
            </Typography>
          </Box>
        </Reveal>

        {/* Action Button */}
        <Reveal delay={0.4} direction="up">
          <Box sx={{ display: "flex", justifyContent: "center", gap: 2, flexWrap: "wrap" }}>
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
                px: 4.5,
                py: 1.8,
                fontWeight: 800,
                fontSize: "1.05rem",
                boxShadow: "0 12px 32px rgba(242, 117, 1, 0.4)",
              }}
            >
              Connect with Trust President
            </Button>
          </Box>
        </Reveal>
      </Container>
    </Box>
  );
}

