import type { ReactNode } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-ink text-body">
      <Nav />
      <main id="main" className="flex-1 relative z-[2]">
        {children}
      </main>
      <Footer />
    </div>
  );
}
