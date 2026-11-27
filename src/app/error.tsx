"use client";

import React, { useEffect } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Link from "next/link";
import { RestartAltIcon, HomeIcon } from "@/components/common/Icons";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorBoundary({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log unexpected errors for production tracking
    console.error("Application error captured:", error);
  }, [error]);

  return (
    <Box
      sx={{
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        py: { xs: 8, md: 12 },
        bgcolor: "#F7F8FC",
      }}
    >
      <Container maxWidth="sm">
        <Box
          sx={{
            textAlign: "center",
            p: { xs: 4, sm: 6 },
            bgcolor: "#FFFFFF",
            borderRadius: 5,
            border: "1.5px solid #E2E8F0",
            boxShadow: "0 20px 60px rgba(0, 40, 135, 0.08)",
          }}
        >
          <Box
            sx={{
              width: 64,
              height: 64,
              borderRadius: "50%",
              bgcolor: "rgba(198, 40, 40, 0.1)",
              color: "#C62828",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mx: "auto",
              mb: 3,
            }}
          >
            <RestartAltIcon sx={{ fontSize: 32 }} />
          </Box>

          <Typography
            variant="h4"
            sx={{
              fontWeight: 900,
              color: "#001B5C",
              fontSize: { xs: "1.4rem", sm: "1.8rem" },
              mb: 1.5,
            }}
          >
            Something went wrong
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: "#52607A",
              mb: 4,
              lineHeight: 1.6,
              fontSize: "0.98rem",
            }}
          >
            We encountered an unexpected error while loading this page. You can
            try reloading or return to the Warsia Trust homepage.
          </Typography>

          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 2,
              justifyContent: "center",
            }}
          >
            <Button
              variant="contained"
              onClick={() => reset()}
              startIcon={<RestartAltIcon />}
              sx={{
                bgcolor: "#002887",
                color: "#FFFFFF",
                borderRadius: 9999,
                px: 3.5,
                py: 1.2,
                fontWeight: 700,
                textTransform: "none",
                "&:hover": { bgcolor: "#001B5C" },
              }}
            >
              Try Again
            </Button>

            <Button
              component={Link}
              href="/"
              variant="outlined"
              startIcon={<HomeIcon />}
              sx={{
                borderColor: "#002887",
                color: "#002887",
                borderRadius: 9999,
                px: 3.5,
                py: 1.2,
                fontWeight: 700,
                textTransform: "none",
                "&:hover": {
                  borderColor: "#001B5C",
                  bgcolor: "rgba(0, 40, 135, 0.04)",
                },
              }}
            >
              Back to Home
            </Button>
          </Box>

          <Box sx={{ mt: 4, pt: 3, borderTop: "1px solid #E2E8F0" }}>
            <Typography variant="caption" sx={{ color: "#94A3B8" }}>
              Need immediate assistance? Call our trust office at{" "}
              <Link
                href="tel:+919449779786"
                style={{ color: "#002887", fontWeight: 700, textDecoration: "none" }}
              >
                +91 94497 79786
              </Link>
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
