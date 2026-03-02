import type { Route } from "./+types/home";
import Main from "./components/Main";
import { Navigate } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Index" },
    { name: "description", content: "Main dashboard" },
  ];
}

export default function Home() {
  if (typeof window !== "undefined") {
    const username = localStorage.getItem("username");
    if (!username) return <Navigate to="/login" replace />;
  }
  return <Main />;
}
