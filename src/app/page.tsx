"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthContext } from "@/context/AuthContext";
import { Spin } from "antd";

export default function Home() {
  const { user, loading } = useAuthContext();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (user) {
        // Already logged in → go to admin
        router.push("/admin");
      } else {
        // Not logged in → go to sign in
        router.push("/signin");
      }
    }
  }, [user, loading, router]);

  return (
    <div className="loading-screen">
      <Spin size="large" />
    </div>
  );
}
