"use client";
import { useAuthContext } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, ReactNode } from "react";
import { Spin } from "antd";

interface AuthGuardProps {
  children: ReactNode;
}

export default function AuthGuard({ children }: AuthGuardProps) {
  const { user, loading } = useAuthContext();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user == null) {
      router.push("/signin");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="loading-screen">
        <Spin size="large" />
        <span style={{ color: "rgba(0,0,0,0.45)" }}>Đang tải...</span>
      </div>
    );
  }

  if (user == null) {
    return null;
  }

  return <>{children}</>;
}
