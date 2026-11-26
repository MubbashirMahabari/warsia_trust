"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Reveal from "@/components/animations/Reveal";
import TextReveal from "@/components/animations/TextReveal";
import MagneticButton from "@/components/animations/MagneticButton";
import {
  ArrowForwardIcon,
  VerifiedIcon,
  VolunteerActivismIcon,
} from "@/components/common/Icons";

const fieldworkItems = [
  {
    id: "ration-distribution",
    title: "Ration Distribution to the Needy",
    image: "/work/ration_disturbuting.jpeg",
    description:
      "Personally distributing essential food grains and ration to underprivileged families in Vijayapura.",
    highlight: true,
  },
  {
    id: "swachh-bharat",
    title: "Swachh Bharat – Leading by Example",
    image: "/work/swach_bharat.jpeg",
    description:
      "Sweeping the streets of Vijayapura as part of the Clean India mission — true leadership starts with selfless service.",
    highlight: true,
  },
  {
    id: "road-infrastructure-rally",
    title: "Public Rally for Better Roads",
    image: "/work/protest_for_road.jpeg",
    description:
      "Leading a peaceful community march demanding better road infrastructure for citizens of Vijayapura.",
  },
  {
    id: "administrative-advocacy",
    title: "Administrative Advocacy",
    image: "/work/critical_decision.jpeg",
    description:
      "Meeting with government officials, reviewing vital documents and advocating for community welfare projects.",
  },
  {
    id: "dc-office-petition",
    title: "Petition at DC Office, Vijayapura",
    image: "/work/social_work_1.jpeg",
    description:
      "Submitting petitions at the Deputy Commissioner's office for public welfare and citizens' rights.",
  },
  {
    id: "community-advocacy",
    title: "Grassroots Community Engagement",
    image: "/work/social_work.jpeg",
    description:
      "Engaging with officials and citizens, ensuring the community's voice is heard through dialogue.",
  },
];

export default function PresidentFieldwork() {
  return (
    <Box
      sx={{
        py: { xs: 9, md: 14 },
        bgcolor: "#001B5C",
        position: "relative",
        overflow: "hidden",
        backgroundImage: `
          radial-gradient(circle at 10% 20%, rgba(0, 96, 0, 0.25) 0%, transparent 50%),
          radial-gradient(circle at 90% 80%, rgba(242, 117, 1, 0.2) 0%, transparent 50%),
          linear-gradient(180deg, #001B5C 0%, #00226E 50%, #001B5C 100%)
        `,
      }}
    >
      {/* Subtle decorative accent */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          background: "linear-gradient(90deg, #006000, #F27501, #002887)",
        }}
      />

      <Container maxWidth="xl">
        {/* Section Header */}
        <Reveal>
          <Box sx={{ textAlign: "center", maxWidth: 860, mx: "auto", mb: { xs: 5, md: 7 } }}>
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 1,
                py: 0.8,
                px: 2.2,
                borderRadius: 9999,
                bgcolor: "rgba(242, 117, 1, 0.15)",
                border: "1px solid rgba(242, 117, 1, 0.3)",
                mb: 2.5,
              }}
            >
              <VolunteerActivismIcon sx={{ fontSize: 18, color: "#FFB74D" }} />
              <Typography
                variant="overline"
                sx={{
                  color: "#FFB74D",
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  lineHeight: 1,
                }}
              >
                PRESIDENT&apos;S FIELDWORK
              </Typography>
            </Box>

            <TextReveal
              text="Leadership Through Action, Not Words."
              as="h2"
              delay={0.1}
              stagger={0.05}
              highlightWord="Action,"
              highlightColor="#FFB74D"
              style={{
                fontSize: "clamp(2.2rem, 4vw, 3.2rem)",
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
                color: "rgba(255, 255, 255, 0.8)",
                fontSize: { xs: "1.05rem", sm: "1.18rem" },
                lineHeight: 1.7,
                maxWidth: 720,
                mx: "auto",
              }}
            >
              President Mohammed Shafi Mahabari leads from the front — from distributing
              ration to sweeping streets, from rallying for roads to petitioning at government offices.
              Every image below is a testament to hands-on humanitarian leadership.
            </Typography>
          </Box>
        </Reveal>

        {/* Featured Two-Up Row */}
        <Grid container spacing={3.5} sx={{ mb: 3.5 }}>
          {fieldworkItems
            .filter((item) => item.highlight)
            .map((item, idx) => (
              <Grid item xs={12} md={6} key={item.id}>
                <Reveal delay={idx * 0.15} direction="up" style={{ height: "100%" }}>
                  <Box
                    sx={{
                      height: "100%",
                      borderRadius: 5,
                      overflow: "hidden",
                      position: "relative",
                      border: "1px solid rgba(255, 255, 255, 0.12)",
                      boxShadow: "0 16px 48px rgba(0, 0, 0, 0.35)",
                      display: "flex",
                      flexDirection: "column",
                      bgcolor: "rgba(255, 255, 255, 0.06)",
                      backdropFilter: "blur(6px)",
                      transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                      "&:hover": {
                        transform: "translateY(-6px)",
                        boxShadow: "0 24px 64px rgba(0, 0, 0, 0.5)",
                        borderColor: "rgba(242, 117, 1, 0.4)",
                        "& .fieldwork-img": {
                          transform: "scale(1.05)",
                        },
                      },
                    }}
                  >
                    {/* Image Container - Cleanly visible, never covered by text */}
                    <Box
                      sx={{
                        position: "relative",
                        width: "100%",
                        height: { xs: 260, sm: 320, md: 360 },
                        overflow: "hidden",
                        bgcolor: "#000",
                      }}
                    >
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 900px) 100vw, 50vw"
                        style={{
                          objectFit: "cover",
                          objectPosition: "center 20%",
                          transition: "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
                        }}
                        className="fieldwork-img"
                      />

                      {/* Badge */}
                      <Box
                        sx={{
                          position: "absolute",
                          top: 14,
                          left: 14,
                          display: "flex",
                          alignItems: "center",
                          gap: 0.8,
                          bgcolor: "rgba(242, 117, 1, 0.92)",
                          backdropFilter: "blur(8px)",
                          color: "#FFFFFF",
                          px: 1.6,
                          py: 0.5,
                          borderRadius: 9999,
                          fontWeight: 800,
                          fontSize: "0.72rem",
                          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)",
                        }}
                      >
                        <VerifiedIcon sx={{ fontSize: 14 }} />
                        President&apos;s Fieldwork
                      </Box>
                    </Box>

                    {/* Content Section - Placed cleanly BELOW the image */}
                    <Box
                      sx={{
                        p: { xs: 2.5, sm: 3.5 },
                        flexGrow: 1,
                        display: "flex",
                        flexDirection: "column",
                      }}
                    >
                      <Typography
                        variant="h5"
                        sx={{
                          fontWeight: 900,
                          color: "#FFB74D",
                          fontSize: { xs: "1.2rem", sm: "1.38rem" },
                          mb: 1,
                          lineHeight: 1.3,
                        }}
                      >
                        {item.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: "rgba(255, 255, 255, 0.85)",
                          fontSize: { xs: "0.9rem", sm: "0.95rem" },
                          lineHeight: 1.65,
                        }}
                      >
                        {item.description}
                      </Typography>
                    </Box>
                  </Box>
                </Reveal>
              </Grid>
            ))}
        </Grid>

        {/* Remaining 4 items grid */}
        <Grid container spacing={3}>
          {fieldworkItems
            .filter((item) => !item.highlight)
            .map((item, idx) => (
              <Grid item xs={12} sm={6} md={3} key={item.id}>
                <Reveal delay={0.1 + idx * 0.1} direction="up" style={{ height: "100%" }}>
                  <Box
                    sx={{
                      height: "100%",
                      borderRadius: 4,
                      overflow: "hidden",
                      bgcolor: "rgba(255, 255, 255, 0.06)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      backdropFilter: "blur(6px)",
                      display: "flex",
                      flexDirection: "column",
                      transition: "all 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
                      "&:hover": {
                        transform: "translateY(-5px)",
                        bgcolor: "rgba(255, 255, 255, 0.1)",
                        borderColor: "rgba(242, 117, 1, 0.4)",
                        boxShadow: "0 16px 40px rgba(0, 0, 0, 0.3)",
                        "& .small-img": {
                          transform: "scale(1.06)",
                        },
                      },
                    }}
                  >
                    {/* Image */}
                    <Box
                      sx={{
                        position: "relative",
                        width: "100%",
                        height: { xs: 200, sm: 180 },
                        overflow: "hidden",
                        bgcolor: "#000",
                      }}
                    >
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 25vw"
                        style={{
                          objectFit: "cover",
                          transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
                        }}
                        className="small-img"
                      />
                    </Box>

                    {/* Text */}
                    <Box sx={{ p: 2.5, flexGrow: 1, display: "flex", flexDirection: "column" }}>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          fontWeight: 800,
                          color: "#FFB74D",
                          fontSize: "0.95rem",
                          mb: 0.8,
                          lineHeight: 1.3,
                        }}
                      >
                        {item.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: "rgba(255, 255, 255, 0.72)",
                          lineHeight: 1.6,
                          fontSize: "0.85rem",
                        }}
                      >
                        {item.description}
                      </Typography>
                    </Box>
                  </Box>
                </Reveal>
              </Grid>
            ))}
        </Grid>

        {/* CTA Button */}
        <Reveal delay={0.3}>
          <Box sx={{ textAlign: "center", mt: { xs: 5, md: 7 } }}>
            <MagneticButton strength={0.25}>
              <Button
                component={Link}
                href="/gallery"
                variant="contained"
                color="warning"
                size="large"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  width: { xs: "100%", sm: "auto" },
                  px: 4,
                  py: 1.6,
                  fontWeight: 800,
                  fontSize: "0.95rem",
                  boxShadow: "0 8px 24px rgba(242, 117, 1, 0.3)",
                }}
              >
                View All in Gallery
              </Button>
            </MagneticButton>
          </Box>
        </Reveal>
      </Container>

      {/* Bottom accent */}
      <Box
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 4,
          background: "linear-gradient(90deg, #002887, #F27501, #006000)",
        }}
      />
    </Box>
  );
}
