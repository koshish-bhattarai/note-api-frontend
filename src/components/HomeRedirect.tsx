// src/components/HomeRedirect.tsx
import { Navigate } from "react-router";
import { useAuth } from "../context/AuthContext";

export default function HomeRedirect() {
  const { token } = useAuth();
  return <Navigate to={token ? "/notes" : "/login"} replace />;
}
