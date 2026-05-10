import { Link, Outlet } from "@tanstack/react-router";
import { Toasts } from "../shared/ui/Toasts";

export function RootLayout() {
  return (
    <div>
      <nav style={{ display: "flex", gap: 16, padding: 16 }}>
        <Link to="/">Tickets</Link>
        <Link to="/tickets/new">New Ticket</Link>
      </nav>

      <main style={{ padding: 16 }}>
        <Outlet />
      </main>

      <Toasts />
    </div>
  );
}