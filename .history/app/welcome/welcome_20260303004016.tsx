import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import { useState } from "react";
import { initialWorkOrders } from "./data/mock";

export function Welcome() {
  const [user, setUser] = useState<null | {
    username: string;
    isAdmin: boolean;
  }>(null);

  const handleLogin = (username: string) => {
    setUser({ username, isAdmin: username === "admin" });
  };

  const handleLogout = () => setUser(null);

  return (
    <main className="pt-16 p-4 min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto">
        {!user && (
          <div className="flex justify-center items-center h-[60vh]">
            <Login onLogin={handleLogin} />
          </div>
        )}

        {user && (
          <Dashboard
            initialData={initialWorkOrders}
            onLogout={handleLogout}
            isAdmin={user.isAdmin}
          />
        )}
      </div>
    </main>
  );
}
