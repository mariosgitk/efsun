import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";
import olympiakos from "../assets/olympiakos.webp";

export default function MainLayout() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${olympiakos})` }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* ALL CONTENT ON TOP */}
      <div className="relative z-10 min-h-screen grid grid-rows-[auto_1fr_auto]">
        <Navbar />

        <main className="grid">
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  );
}
