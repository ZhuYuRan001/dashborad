import type { Route } from "./+types/login";
import { useNavigate } from "react-router";
import Login from "../pages/components/Login";

export function meta({}: Route.MetaArgs) {
  return [{ title: "登录" }];
}

export default function LoginRoute() {
  const navigate = useNavigate();

  const handleLogin = (username: string) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("username", username);
    }
    navigate("/", { replace: true });
  };

  return (
    <main className="pt-16 p-4 min-h-screen flex items-center justify-center">
      <Login onLogin={handleLogin} />
    </main>
  );
}
