import React from "react";
import { Outlet } from "react-router";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function AppLayout() {
  return (
    <div>
      <Header />
      <Outlet />
      {/* 'process.env.__APP_VERSION__' will be replaced at build time, see vite.config.ts for details. */}
      <Footer fullVersion={process.env.__APP_VERSION__ || "0.0.0"} />
    </div>
  );
}
