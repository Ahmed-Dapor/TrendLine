"use client";

import { useContext, useEffect } from "react";
import { UserContext } from "../Context/UserContext.jsx";
import { useRouter } from "next/navigation";

export default function ProtectedRoute({ children }) {
  const { userToken } = useContext(UserContext);
  const router = useRouter();

  useEffect(() => {
    if (!userToken) {
      router.replace("/login");
    }
  }, [userToken]);

  if (!userToken) return null;

  return children;
}
