"use client";

import React from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Link from "next/link";
import ThemeRegistry from "@/theme/ThemeRegistry";
import "@/app/globals.css";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <head>
        <title>Application Error | Warsia Trust</title>
      </head>
      <body>
        <ThemeRegistry>
          <Box
            sx={{
              minHeight: "100vh",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "#F7F8FC",
              p: 3,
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
                  boxShadow: "0 24px 64px rgba(0, 27, 92, 0.12)",
                }}
              >
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 900,
                    color: "#001B5C",
                    fontSize: { xs: "1.5rem", sm: "2rem" },
                    mb: 2,
                  }}
                >
                  Warsia Trust
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    color: "#52607A",
                    mb: 4,
                    lineHeight: 1.6,
                  }}
                >
                  An unexpected system error occurred. Please refresh the page or return to the homepage.
                </Typography>
                <Box sx={{ display: "flex", gap: 2, justifyContent: "center" }}>
                  <Button
                    variant="contained"
                    onClick={() => reset()}
                    sx={{
                      bgcolor: "#002887",
                      borderRadius: 9999,
                      px: 3.5,
                      py: 1.2,
                      fontWeight: 700,
                      textTransform: "none",
                    }}
                  >
                    Reload
                  </Button>
                  <Button
                    component={Link}
                    href="/"
                    variant="outlined"
                    sx={{
                      borderColor: "#002887",
                      color: "#002887",
                      borderRadius: 9999,
                      px: 3.5,
                      py: 1.2,
                      fontWeight: 700,
                      textTransform: "none",
                    }}
                  >
                    Home
                  </Button>
                </Box>
              </Box>
            </Container>
          </Box>
        </ThemeRegistry>
      </body>
    </html>
  );
}
