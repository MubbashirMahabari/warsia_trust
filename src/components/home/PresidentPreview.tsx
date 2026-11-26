"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Reveal from "@/components/animations/Reveal";
import { presidentProfile } from "@/config/president";
import {
  VerifiedIcon,
  SchoolIcon,
  GavelIcon,
  VolunteerActivismIcon,
  ArrowForwardIcon,
} from "@/components/common/Icons";

export default function PresidentPreview() {
  return (
    <Box sx={{ mt: { xs: 8, md: 12 }, width: "100%" }}>
      <Reveal direction="up">
        <Card
          sx={{
            borderRadius: { xs: 4, md: 6 },
            p: { xs: 2.5, sm: 4, md: 5.5 },
            bgcolor: "#001B5C",
            color: "#FFFFFF",
            border: "1px solid rgba(255, 255, 255, 0.16)",
            boxShadow: "0 24px 60px rgba(0, 27, 92, 0.22)",
            position: "relative",
            overflow: "hidden",
            backgroundImage: `
              radial-gradient(circle at 85% 15%, rgba(242, 117, 1, 0.28) 0%, transparent 45%),
              radial-gradient(circle at 15% 85%, rgba(0, 96, 0, 0.35) 0%, transparent 45%),
              linear-gradient(180deg, #001B5C 0%, #00226E 100%)
            `,
          }}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "260px 1fr", lg: "300px 1fr" },
              gap: { xs: 4, sm: 5, lg: 6 },
              alignItems: "center",
            }}
          >
            {/* Portrait Column */}
            <Box sx={{ display: "flex", justifyContent: "center" }}>
              <Box
                sx={{
                  position: "relative",
                  width: { xs: 220, sm: 260, lg: 280 },
                  height: { xs: 260, sm: 310, lg: 330 },
                  borderRadius: 5,
                  overflow: "hidden",
                  p: 0.8,
                  background: "linear-gradient(135deg, rgba(255, 255, 255, 0.3) 0%, rgba(242, 117, 1, 0.4) 100%)",
                  boxShadow: "0 18px 45px rgba(0, 0, 0, 0.35)",
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    width: "100%",
                    height: "100%",
                    borderRadius: 4.2,
                    overflow: "hidden",
                    bgcolor: "#001B5C",
                  }}
                >
                  <Image
                    src={presidentProfile.portrait}
                    alt={`${presidentProfile.name} - President`}
                    fill
                    sizes="(max-width: 768px) 240px, 300px"
                    style={{ objectFit: "cover", objectPosition: "center 18%" }}
                  />
                  <Box
                    sx={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(180deg, transparent 60%, rgba(0, 27, 92, 0.85) 100%)",
                    }}
                  />
                  <Box sx={{ position: "absolute", bottom: 12, left: 14, right: 14 }}>
                    <Typography
                      variant="caption"
                      sx={{
                        color: "#FFB74D",
                        fontWeight: 800,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        display: "block",
                        fontSize: "0.72rem",
                      }}
                    >
                      Trust Leadership
                    </Typography>
                    <Typography
                      variant="subtitle2"
                      sx={{ color: "#FFFFFF", fontWeight: 800, fontSize: "0.95rem", lineHeight: 1.2 }}
                    >
                      {presidentProfile.name}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Box>

            {/* Content Column */}
            <Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 1.5, flexWrap: "wrap" }}>
                <Chip
                  icon={<VerifiedIcon sx={{ color: "#FFB74D !important", fontSize: "16px !important" }} />}
                  label="President's Profile"
                  sx={{
                    bgcolor: "rgba(255, 255, 255, 0.12)",
                    color: "#FFFFFF",
                    fontWeight: 800,
                    fontSize: "0.76rem",
                  }}
                />
                <Chip
                  label="M.A. &bull; B.Ed."
                  sx={{
                    bgcolor: "rgba(0, 96, 0, 0.3)",
                    color: "#A5D6A7",
                    fontWeight: 800,
                    fontSize: "0.76rem",
                    border: "1px solid rgba(129, 199, 132, 0.4)",
                  }}
                />
                <Chip
                  label="Gen. Secretary, All India Human Rights"
                  sx={{
                    bgcolor: "rgba(242, 117, 1, 0.2)",
                    color: "#FFB74D",
                    fontWeight: 700,
                    fontSize: "0.76rem",
                    border: "1px solid rgba(242, 117, 1, 0.35)",
                  }}
                />
              </Box>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: 900,
                  fontSize: { xs: "1.6rem", sm: "2rem", md: "2.3rem" },
                  color: "#FFFFFF",
                  letterSpacing: "-0.02em",
                  lineHeight: 1.2,
                  mb: 1.5,
                }}
              >
                {presidentProfile.name}
              </Typography>

              <Typography
                variant="subtitle1"
                sx={{
                  color: "#FFB74D",
                  fontWeight: 700,
                  fontSize: { xs: "0.98rem", sm: "1.08rem" },
                  mb: 2.5,
                  lineHeight: 1.4,
                }}
              >
                {presidentProfile.tagline}
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: "rgba(255, 255, 255, 0.88)",
                  fontSize: { xs: "0.94rem", sm: "1.02rem" },
                  lineHeight: 1.75,
                  mb: 3,
                }}
              >
                Recognized in Vijayapura for lifelong dedication to education, human rights advocacy, mass marriages, and annual ~500 food kits during Ramadan &amp; Diwali. Founder of our secular equality model supporting both Masjid Imams and Temple Pandits.
              </Typography>

              {/* Quote Snippet */}
              <Box
                sx={{
                  p: 2.2,
                  borderRadius: 3,
                  bgcolor: "rgba(255, 255, 255, 0.08)",
                  borderLeft: "4px solid #FFB74D",
                  mb: 3.5,
                }}
              >
                <Typography
                  variant="body2"
                  sx={{ color: "#FFFFFF", fontStyle: "italic", lineHeight: 1.6, fontSize: "0.92rem" }}
                >
                  &ldquo;{presidentProfile.philosophy.quote}&rdquo;
                </Typography>
              </Box>

              {/* Action Link */}
              <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", alignItems: "center" }}>
                <Button
                  component={Link}
                  href="/about/president"
                  variant="contained"
                  color="warning"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    width: { xs: "100%", sm: "auto" },
                    px: { xs: 2.5, sm: 3.5 },
                    py: 1.4,
                    fontWeight: 800,
                    fontSize: { xs: "0.85rem", sm: "0.95rem" },
                    boxShadow: "0 8px 24px rgba(242, 117, 1, 0.3)",
                  }}
                >
                  Read Full President Biography &amp; Timeline
                </Button>
              </Box>
            </Box>
          </Box>
        </Card>
      </Reveal>
    </Box>
  );
}

