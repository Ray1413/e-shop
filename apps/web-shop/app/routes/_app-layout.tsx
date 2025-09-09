import React from "react";
import { Outlet } from "react-router";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function AppLayout() {
  return (
    <div>
      <Header />
      <Outlet />
      <Footer fullVersion={process.env.APP_VERSION} />
    </div>
  );
}
