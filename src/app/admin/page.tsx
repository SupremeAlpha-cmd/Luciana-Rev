import type { Metadata } from "next";
import { sessionActor } from "@/lib/cms/auth";
import { AdminApp } from "./AdminApp";
import { LoginForm } from "./LoginForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "CMS Admin",
  robots: { index: false, follow: false },
};

/**
 * Login-first, always: unauthenticated visitors get only the sign-in
 * form — no editor markup is ever rendered before auth.
 */
export default async function AdminPage() {
  const actor = await sessionActor();
  if (!actor) return <LoginForm />;
  return <AdminApp email={actor.email || ""} />;
}
