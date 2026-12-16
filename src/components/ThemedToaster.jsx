"use client";

import React from "react";
import { Toaster } from "sonner";
import { useTheme } from "../context/ThemeContext";

export default function ThemedToaster() {
  const { resolvedTheme } = useTheme();

  return (
    <Toaster
      position="bottom-right"
      theme={resolvedTheme === "light" ? "light" : "dark"}
      toastOptions={{
        style:
          resolvedTheme === "light"
            ? {
                background: "#FAF9F6",
                border: "1px solid #DCDAD3",
                color: "#111214",
                borderRadius: "0px",
              }
            : {
                background: "#101114",
                border: "1px solid #24262B",
                color: "#F2F1EC",
                borderRadius: "0px",
              },
      }}
    />
  );
}
