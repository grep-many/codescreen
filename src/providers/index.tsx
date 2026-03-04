"use client";
import React from "react";
import { ThemeProvider } from "./theme";
import { AuthProvider } from "./auth";
export * from "./stream-client";

export function AppProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <AuthProvider>{children}</AuthProvider>
    </ThemeProvider>
  );
}
