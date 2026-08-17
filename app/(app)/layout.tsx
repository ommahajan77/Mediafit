"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useClerk, useUser } from "@clerk/nextjs";
import {
  LogOutIcon,
  MenuIcon,
  LayoutDashboardIcon,
  Share2Icon,
  UploadIcon,
  ImageIcon,
} from "lucide-react";
import { Space_Grotesk, Inter } from "next/font/google";

const displayFont = Space_Grotesk({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-display" });
const bodyFont = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body" });

const sidebarItems = [
  { href: "/home", icon: LayoutDashboardIcon, label: "Home page" },
  { href: "/social-share", icon: Share2Icon, label: "Social share" },
  { href: "/video-upload", icon: UploadIcon, label: "Video upload" },
];

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { signOut } = useClerk();
  const { user } = useUser();

  const handleLogoClick = () => {
    router.push("/");
  };

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <div
      className={`${displayFont.variable} ${bodyFont.variable} drawer lg:drawer-open`}
      style={{ fontFamily: "var(--font-body)" }}
    >
      <input
        id="sidebar-drawer"
        type="checkbox"
        className="drawer-toggle"
        checked={sidebarOpen}
        onChange={() => setSidebarOpen(!sidebarOpen)}
      />

      <div className="drawer-content flex flex-col bg-[#111013] min-h-screen">
        {/* Navbar */}
        <header className="w-full border-b border-white/10 bg-[#111013]">
          <div className="navbar max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex-none lg:hidden">
              <label
                htmlFor="sidebar-drawer"
                className="btn btn-square btn-ghost text-[#EDEAE3] hover:bg-white/5 drawer-button"
              >
                <MenuIcon />
              </label>
            </div>
            <div className="flex-1">
              <Link href="/" onClick={handleLogoClick}>
                <div className="btn btn-ghost normal-case px-2 hover:bg-white/5 cursor-pointer">
                  <span
                    className="h-2 w-2 rounded-full bg-[#C4F042]"
                    aria-hidden="true"
                  />
                  <span
                    className="text-xl font-bold tracking-tight text-[#EDEAE3]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Cloudinary Showcase
                  </span>
                </div>
              </Link>
            </div>
            <div className="flex-none flex items-center gap-3">
              {user && (
                <>
                  <div className="avatar">
                    <div className="w-8 h-8 rounded-full ring-1 ring-[#C4F042]/40 ring-offset-2 ring-offset-[#111013]">
                      <img
                        src={user.imageUrl}
                        alt={
                          user.username || user.emailAddresses[0].emailAddress
                        }
                      />
                    </div>
                  </div>
                  <span className="hidden sm:inline text-sm truncate max-w-xs lg:max-w-md text-[#C9C6BE]">
                    {user.username || user.emailAddresses[0].emailAddress}
                  </span>
                  <button
                    onClick={handleSignOut}
                    className="btn btn-ghost btn-circle text-[#9A968C] hover:text-[#EDEAE3] hover:bg-white/5"
                    aria-label="Sign out"
                  >
                    <LogOutIcon className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-grow">
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 my-8">
            {children}
          </div>
        </main>
      </div>

      <div className="drawer-side z-20">
        <label htmlFor="sidebar-drawer" className="drawer-overlay"></label>
        <aside className="bg-[#17161A] border-r border-white/10 w-64 h-full flex flex-col">
          <div className="flex items-center gap-2 py-6 px-6">
            <ImageIcon className="w-6 h-6 text-[#C4F042]" />
            <span
              className="text-sm font-semibold uppercase tracking-[0.15em] text-[#9A968C]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Toolkit
            </span>
          </div>

          <ul className="menu px-3 w-full flex-grow gap-1">
            {sidebarItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium border-l-2 transition-colors ${
                      isActive
                        ? "border-[#C4F042] bg-[#C4F042]/10 text-[#EDEAE3]"
                        : "border-transparent text-[#C9C6BE] hover:bg-white/5 hover:text-[#EDEAE3]"
                    }`}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <item.icon
                      className={`w-5 h-5 ${isActive ? "text-[#C4F042]" : "text-[#9A968C]"}`}
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {user && (
            <div className="p-4 border-t border-white/10">
              <button
                onClick={handleSignOut}
                className="btn btn-sm w-full border border-white/10 bg-transparent text-[#C9C6BE] hover:bg-white/5 hover:border-white/20 hover:text-[#EDEAE3] normal-case"
              >
                <LogOutIcon className="mr-2 h-4 w-4" />
                Sign out
              </button>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}