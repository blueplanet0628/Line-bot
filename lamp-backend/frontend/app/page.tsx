'use client';
import { useAuth } from "@/contexts/AuthProvider";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function HomePage() {
  const authContext = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!authContext?.user) {
        router.push("/sign-in");
      }
    }, [authContext?.user, router]);
  
    if (!authContext?.user) {
      router.push("/sign-in");
      // return <p>Loading...</p>;
      return;
    }
    return <p>Welcome, {authContext.user.role}!</p>;
}
