"use client";

import React, { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { AuthUser, getCurrentUser } from "@/lib/auth";

export const ProfileAuthContext = React.createContext<AuthUser | null>(null);

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let active = true;
    setChecking(true);

    getCurrentUser()
      .then((current) => {
        if (!active) return;
        if (!current) {
          router.replace(
            `/login?next=${encodeURIComponent(pathname || "/profile")}`
          );
          return;
        }
        setUser(current);
      })
      .finally(() => {
        if (active) setChecking(false);
      });

    return () => {
      active = false;
    };
  }, [router, pathname]);

  if (!checking && !user) {
    return null;
  }

  return (
    <ProfileAuthContext.Provider value={user}>
      {children}
    </ProfileAuthContext.Provider>
  );
}