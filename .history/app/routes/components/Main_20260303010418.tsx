import Dashboard from "../../pages/components/Dashboard";
import { useEffect, useState } from "react";
import { initialWorkOrders } from "../../pages/data/mock";
import { useNavigate } from "react-router";

export default function Main() {
  const navigate = useNavigate();
  const [user, setUser] = useState<null | {
    username: string;
    isAdmin: boolean;
  }>(null);

  useEffect(() => {
    const username =
      typeof window !== "undefined" ? localStorage.getItem("username") : null;
    if (!username) {
      navigate("/login", { replace: true });
      return;
    }
    setUser({ username, isAdmin: username === "admin" });
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("username");
    navigate("/login", { replace: true });
  };

  if (!user) {
    return null;
  }

  return (
    <main className="pt-16 p-4 min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto">
        <Dashboard
          initialData={initialWorkOrders}
          onLogout={handleLogout}
          isAdmin={user.isAdmin}
        />
      </div>
    </main>
  );
}
