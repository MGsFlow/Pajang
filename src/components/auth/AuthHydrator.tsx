"use client";

import { useEffect } from "react";
import { useAuthStore } from "@/stores/useAuthStore";

/** 쿠키 세션과 Zustand 사용자 상태를 동기화 */
export function AuthHydrator() {
  const user = useAuthStore((s) => s.user);
  const setUser = useAuthStore((s) => s.setUser);

  useEffect(() => {
    if (user) return;

    fetch("/api/auth/me")
      .then(async (res) => {
        if (!res.ok) return;
        const data = await res.json();
        setUser(data.user);
      })
      .catch(() => {
        // ignore
      });
  }, [user, setUser]);

  return null;
}
