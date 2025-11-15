import "../globals.css";
import Link from "next/link";
import Menu from "../components/Menu";
import Navbar from "../components/Navbar";

import { School } from "lucide-react";
export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex h-screen overflow-hidden">
      {/* left Side */}
      <div className="p-4 w-[14%] md:w-[8%] lg:w-[16%] xl:w-[14%] overflow-y-auto">
        <Link
          href="/"
          className="flex gap-2 items-center justify-center lg:justify-start"
        >
          <School width={32} height={32} />
          <span className="hidden lg:block font-bold text-indigo-900">OLA School</span>
        </Link>
        <Menu />
      </div>
      {/* Right Side */}
      <div className="w-[86%] md:w-[92%] lg:w-[84%] xl:w-[86%] flex flex-col bg-[#F7F8FA] overflow-y-auto">
        <Navbar />
        <div className="flex-1">
          {children}
        </div>
      </div>
    </div>
  );
}
