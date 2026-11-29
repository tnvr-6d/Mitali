import React from "react";
import { AppShell } from "@/components/AppShell";

export default function FarmerAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell>{children}</AppShell>;
}
