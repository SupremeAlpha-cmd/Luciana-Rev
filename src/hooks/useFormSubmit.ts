"use client";

import { useState } from "react";
import { isPlaceholder } from "@/data/site";

export type SubmitState = "idle" | "submitting" | "success" | "error";

export function useFormSubmit(endpoint: string) {
  const [status, setStatus] = useState<SubmitState>("idle");
  const notConnected = isPlaceholder(endpoint);

  const submit = async (data: Record<string, unknown>) => {
    if (notConnected) return;
    setStatus("submitting");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });
      if (response.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return { status, notConnected, submit, reset: () => setStatus("idle") };
}