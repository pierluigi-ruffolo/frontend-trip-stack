import { Outlet } from "react-router-dom";
import Header from "../components/Header";
export default function DefaultLayouts() {
  return (
    <div className="main-wrapper">
      <Header />
      <main className="container py-5">
        <Outlet />
      </main>
      <footer className="py-4 text-center">
        <p>&copy; 2024 Trip Stack Project</p>
      </footer>
    </div>
  );
}
