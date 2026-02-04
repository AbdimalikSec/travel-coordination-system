import React, { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function GoogleCallback() {
  const [params] = useSearchParams();
  const token = params.get("token");
  const { loginWithToken } = useAuth();
  const nav = useNavigate();

  useEffect(() => {
    if (token) {
      loginWithToken(token);
      nav("/");
    } else {
      nav("/login");
    }
    // eslint-disable-next-line
  }, []);

  return <div style={{ padding: 20 }}>Signing you in with Google...</div>;
}
