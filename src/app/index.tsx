import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { useAuth } from "@/providers/AuthProvider";
import { useRouter, useSegments } from "expo-router";
import { useEffect } from "react";

export default function Index() {
  const { session, loading } = useAuth();
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    if (loading) return;

    const inAuthGroup = segments[0] === "auth";

    if (!session && !inAuthGroup) {
      router.replace("/auth");
    } else if (session && inAuthGroup) {
      router.replace("/home");
    }
  }, [session, loading, segments, router]);

  return <LoadingSpinner fullScreen />;
}
