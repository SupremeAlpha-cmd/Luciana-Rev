"use client";

import type { SubmitState } from "@/hooks/useFormSubmit";

type FormStatusProps = {
  status: SubmitState;
  success: string;
  error: string;
};

export function FormStatus({ status, success, error }: FormStatusProps) {
  if (status === "success") {
    return (
      <p
        role="status"
        className="mt-4 rounded-xl bg-green-50 px-4 py-3 text-sm font-medium text-green-800"
      >
        {success}
      </p>
    );
  }
  if (status === "error") {
    return (
      <p
        role="alert"
        className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
      >
        {error}
      </p>
    );
  }
  return null;
}