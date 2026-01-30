import { SidebarMenu } from "@/components/Sidebar";
import React from "react";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className=" w-full h-full flex">
      <SidebarMenu />
      {children}
    </div>
  );
}
