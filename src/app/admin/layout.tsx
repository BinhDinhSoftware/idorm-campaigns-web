import AdminLayoutView from "@/view/layout";
import React from "react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminLayoutView>{children}</AdminLayoutView>;
}
