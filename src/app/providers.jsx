import { QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router";
import { MotionConfig } from "motion/react";
import { Toaster } from "react-hot-toast";
import { queryClient } from "./queryClient";
import ThemeProvider from "@/context/ThemeContext";
import AuthProvider from "@/auth/AuthProvider";
export default function Providers({ children }) {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider >
        <AuthProvider>
          <MotionConfig reducedMotion="user">
            <BrowserRouter>{children}</BrowserRouter>
            <Toaster
              position="top-right"
              toastOptions={{
                style: {
                  background: "var(--bg)",
                  color: "var(--ink)",
                  border: "1px solid var(--line)",
                  borderRadius: 16,
                },
              }}
            />
          </MotionConfig>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
